import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import confetti from 'canvas-confetti';
import {
  QrCode,
  Camera,
  Keyboard,
  X,
  CheckCircle2,
  AlertCircle,
  Coffee,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export const QrScannerModal = ({ isOpen, onClose, onRedemptionSuccess }) => {
  const { showToast } = useAuth();
  const [tab, setTab] = useState('SCAN');
  const [manualCode, setManualCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [cupsToRedeem, setCupsToRedeem] = useState(1);
  const [redemptionSuccess, setRedemptionSuccess] = useState(null);
  const [cameraError, setCameraError] = useState(null);

  const html5QrCodeRef = useRef(null);
  const scannerContainerId = 'teapass-qr-reader';

  const stopScanner = () => {
    if (html5QrCodeRef.current) {
      try {
        if (html5QrCodeRef.current.isScanning) {
          html5QrCodeRef.current.stop().then(() => {
            html5QrCodeRef.current.clear();
          });
        }
      } catch (e) {
        console.warn('Error stopping scanner:', e);
      }
    }
  };

  const handleVerify = useCallback(async (qrToken, passCode) => {
    setLoading(true);
    setVerificationResult(null);
    try {
      const res = await api.post('/owner/redeem/verify', {
        qrToken: qrToken || null,
        passCode: passCode || null,
      });
      setVerificationResult(res.data);
      if (!res.data.valid) showToast(res.data.message, 'error');
      else showToast('TeaPass verified! Customer has active balance.', 'success');
    } catch (err) {
      const msg = err.response?.data?.message || 'Verification request failed.';
      showToast(msg, 'error');
      setVerificationResult({ valid: false, message: msg });
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    let isMounted = true;

    if (isOpen && tab === 'SCAN' && !verificationResult && !redemptionSuccess) {
      const timer = setTimeout(() => {
        if (isMounted) setCameraError(null);
        try {
          const scanner = new Html5Qrcode(scannerContainerId);
          html5QrCodeRef.current = scanner;

          scanner
            .start(
              { facingMode: 'environment' },
              { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 },
              (decodedText) => {
                if (isMounted) {
                  stopScanner();
                  handleVerify(decodedText, null);
                }
              },
              () => {}
            )
            .catch(() => {
              if (isMounted) {
                setCameraError('Unable to access camera or permission denied. Please use Manual Pass Code entry.');
              }
            });
        } catch {
          if (isMounted) {
            setCameraError('Camera component error. Please use manual entry.');
          }
        }
      }, 300);

      return () => {
        isMounted = false;
        clearTimeout(timer);
        stopScanner();
      };
    } else {
      stopScanner();
    }
  }, [isOpen, tab, verificationResult, redemptionSuccess, handleVerify]);

  const handleConfirmRedeem = async () => {
    if (!verificationResult || !verificationResult.subscriptionId) return;
    setLoading(true);
    try {
      const payload = {
        subscriptionId: verificationResult.subscriptionId,
        cups: cupsToRedeem,
        method: tab === 'SCAN' ? 'QR_SCAN' : 'MANUAL_ENTRY',
        notes: 'Chai Redemption at Stall',
      };
      const res = await api.post('/owner/redeem/confirm', payload);
      setRedemptionSuccess(res.data);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#063C32', '#D6B46A', '#F5F0E6'],
      });
      showToast(`Redeemed ${cupsToRedeem} cup(s) successfully!`, 'success');
      if (onRedemptionSuccess) onRedemptionSuccess(res.data);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to complete redemption.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setVerificationResult(null);
    setRedemptionSuccess(null);
    setManualCode('');
    setCupsToRedeem(1);
    setCameraError(null);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/85 backdrop-blur-md">
      <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] max-w-lg w-full max-h-[92dvh] flex flex-col shadow-2xl border border-[#D6B46A]/40 overflow-hidden">
        <div className="p-5 bg-[#031F1A] text-[#F5F0E6] flex items-center justify-between border-b border-[#D6B46A]/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#D6B46A]/18 border border-[#D6B46A]/35 rounded-xl text-[#D6B46A]">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">TeaPass QR Terminal</h3>
              <p className="text-xs text-[#F5F0E6]/60">Scan member pass or verify Pass ID</p>
            </div>
          </div>
          <button
            onClick={() => {
              stopScanner();
              onClose();
            }}
            className="p-1.5 text-[#F5F0E6]/65 hover:text-white hover:bg-white/10 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!verificationResult && !redemptionSuccess && (
          <div className="flex border-b border-[#063C32]/12 bg-white">
            <button
              onClick={() => setTab('SCAN')}
              className={`flex-1 py-3.5 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                tab === 'SCAN'
                  ? 'text-[#063C32] border-b-2 border-[#063C32] bg-[#FAF7F0]'
                  : 'text-[#141917]/50 hover:text-[#031F1A]'
              }`}
            >
              <Camera className="w-4 h-4" />
              Camera QR Scanner
            </button>
            <button
              onClick={() => {
                stopScanner();
                setTab('MANUAL');
              }}
              className={`flex-1 py-3.5 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer ${
                tab === 'MANUAL'
                  ? 'text-[#063C32] border-b-2 border-[#063C32] bg-[#FAF7F0]'
                  : 'text-[#141917]/50 hover:text-[#031F1A]'
              }`}
            >
              <Keyboard className="w-4 h-4" />
              Enter Pass ID
            </button>
          </div>
        )}

        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {redemptionSuccess ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#063C32]/10 text-[#063C32] border border-[#D6B46A]/50 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold text-[#031F1A]">Tea Dispensed!</h4>
              <div className="bg-white p-4 rounded-2xl border border-[#063C32]/12 text-xs text-left space-y-2 max-w-sm mx-auto font-mono">
                <div className="flex justify-between">
                  <span className="text-[#141917]/50">Txn Ref</span>
                  <span className="font-bold text-[#031F1A]">{redemptionSuccess.transactionRef}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#141917]/50">Customer</span>
                  <span className="font-sans font-bold text-[#031F1A]">{redemptionSuccess.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#141917]/50">Pass ID</span>
                  <span className="font-bold text-[#063C32]">{redemptionSuccess.passCode}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#063C32]/10 font-sans">
                  <span className="font-semibold text-[#141917]/65">Remaining Balance</span>
                  <span className="font-mono-num font-extrabold text-[#063C32]">{redemptionSuccess.creditsAfter} cups</span>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <button
                  onClick={resetAll}
                  className="flex-1 py-3 px-4 rounded-xl bg-[#063C32] text-[#F5F0E6] font-bold text-xs hover:bg-[#0A4E41] transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#D6B46A]" />
                  Scan Next
                </button>
                <button
                  onClick={onClose}
                  className="py-3 px-5 rounded-xl border border-[#063C32]/20 text-[#063C32] font-bold text-xs hover:bg-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : verificationResult ? (
            <div className="space-y-5">
              {verificationResult.valid ? (
                <>
                  <div className="p-4 rounded-2xl bg-[#063C32]/8 border border-[#063C32]/20 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F6A59] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-[#031F1A] text-sm">Pass Valid & Authorized</h4>
                      <p className="text-xs text-[#063C32]/80 mt-0.5">{verificationResult.message}</p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-[#063C32]/12 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-[#063C32]/10">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#141917]/45 block font-bold">Customer</span>
                        <span className="font-extrabold text-[#031F1A] text-base">{verificationResult.customerName}</span>
                      </div>
                      <span className="font-mono font-bold text-[#063C32] text-sm">{verificationResult.passCode}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-[#FAF7F0] rounded-xl">
                        <span className="text-[#141917]/50 block text-[10px] uppercase font-bold">Credits Left</span>
                        <span className="font-mono-num text-lg font-extrabold text-[#063C32]">
                          {verificationResult.remainingCredits}
                        </span>
                      </div>
                      <div className="p-3 bg-[#FAF7F0] rounded-xl">
                        <span className="text-[#141917]/50 block text-[10px] uppercase font-bold">Daily Available</span>
                        <span className="font-mono-num text-lg font-extrabold text-[#A9863D]">
                          {verificationResult.dailyLimitRemainingToday}/{verificationResult.dailyLimit}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#063C32] uppercase tracking-wider block mb-2">
                      Cups to Dispense
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[1, 2].map((num) => (
                        <button
                          key={num}
                          type="button"
                          disabled={num > verificationResult.dailyLimitRemainingToday || num > verificationResult.remainingCredits}
                          onClick={() => setCupsToRedeem(num)}
                          className={`py-3 rounded-xl border font-extrabold text-sm transition cursor-pointer disabled:opacity-30 ${
                            cupsToRedeem === num
                              ? 'bg-[#063C32] text-[#F0DFB0] border-[#063C32]'
                              : 'bg-white border-[#063C32]/15 text-[#031F1A]'
                          }`}
                        >
                          {num} Cup{num > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      disabled={loading}
                      onClick={handleConfirmRedeem}
                      className="flex-1 py-3.5 px-4 rounded-xl font-extrabold text-sm text-[#031F1A] shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                      style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
                    >
                      <Coffee className="w-4 h-4" />
                      <span>{loading ? 'Deducting...' : `Confirm ${cupsToRedeem} Cup(s)`}</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetAll}
                      className="py-3 px-4 rounded-xl border border-[#063C32]/20 text-[#063C32] font-bold text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-4 text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-[#031F1A] text-base">Redemption Rejected</h4>
                  <p className="text-xs text-rose-700 max-w-xs mx-auto font-medium">{verificationResult.message}</p>
                  <button
                    onClick={resetAll}
                    className="w-full py-3 rounded-xl bg-[#031F1A] text-[#F5F0E6] font-bold text-xs cursor-pointer"
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          ) : tab === 'SCAN' ? (
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl bg-[#021511] aspect-square w-full max-w-[260px] mx-auto border-2 border-[#D6B46A]/45">
                <div id={scannerContainerId} className="w-full h-full" />
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-44 h-44 border-2 border-[#D6B46A]/80 rounded-2xl relative animate-pulse" />
                </div>
              </div>
              {cameraError ? (
                <div className="p-3.5 bg-[#D6B46A]/18 rounded-xl border border-[#D6B46A]/45 text-xs text-[#5E4511] text-center space-y-2">
                  <p>{cameraError}</p>
                  <button onClick={() => setTab('MANUAL')} className="font-extrabold text-[#063C32] underline cursor-pointer">
                    Switch to Manual ID Entry
                  </button>
                </div>
              ) : (
                <p className="text-xs text-[#141917]/60 text-center">Point camera at customer’s TeaPass QR code.</p>
              )}
              <div className="pt-2 border-t border-[#063C32]/10 flex items-center justify-between text-[11px] text-[#141917]/55">
                <span>No camera?</span>
                <button
                  onClick={() => {
                    setTab('MANUAL');
                    setManualCode('TP-MUMB-4892');
                  }}
                  className="font-bold text-[#063C32] hover:underline cursor-pointer"
                >
                  Fill Demo Pass (TP-MUMB-4892)
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-[#063C32] uppercase tracking-wider block mb-1.5">
                  Customer TeaPass Code
                </label>
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                  placeholder="e.g. TP-MUMB-4892"
                  className="w-full text-base font-mono uppercase px-4 py-3 rounded-xl border border-[#063C32]/20 bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setManualCode('TP-MUMB-4892')}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#063C32]/15 text-[#063C32] font-mono text-[11px] font-bold cursor-pointer"
                >
                  TP-MUMB-4892 (Rahul)
                </button>
                <button
                  type="button"
                  onClick={() => setManualCode('TP-BLR-1277')}
                  className="px-3 py-1.5 rounded-full bg-white border border-[#063C32]/15 text-[#063C32] font-mono text-[11px] font-bold cursor-pointer"
                >
                  TP-BLR-1277 (Priya)
                </button>
              </div>
              <button
                type="button"
                disabled={loading || !manualCode.trim()}
                onClick={() => handleVerify(null, manualCode.trim())}
                className="w-full py-3.5 rounded-xl bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                <span>{loading ? 'Verifying...' : 'Verify Customer Pass'}</span>
                <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
