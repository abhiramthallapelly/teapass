import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { TiltCard } from '../ui/TiltCard';
import { TeaPassBrandMark } from '../ui/TeaPassBrandMark';
import {
  Coffee,
  QrCode,
  Calendar,
  Copy,
  Check,
  Maximize2,
  X,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

export const DigitalTeaPassCard = ({ card }) => {
  const [copied, setCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  if (!card) {
    return (
      <div className="rounded-3xl p-8 sm:p-10 bg-white border border-dashed border-[#063C32]/25 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-[#063C32]/8 text-[#063C32] flex items-center justify-center mx-auto mb-4">
          <Coffee className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-extrabold text-[#031F1A]">No Active TeaPass</h3>
        <p className="text-sm text-[#141917]/65 max-w-md mx-auto mt-1.5 mb-6">
          You don’t have an active tea subscription pass yet. Pick your neighbourhood stall and unlock discounted daily chai.
        </p>
        <Link
          to="/customer/explore"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#063C32] text-[#F5F0E6] font-extrabold text-xs uppercase tracking-wider hover:bg-[#0A4E41] transition shadow-lg"
        >
          <span>Explore Tea Stalls & Plans</span>
          <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
        </Link>
      </div>
    );
  }

  const copyPassCode = () => {
    navigator.clipboard.writeText(card.passCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const percentageRemaining = Math.max(
    0,
    Math.min(100, Math.round((card.remainingCredits / Math.max(card.totalCredits, 1)) * 100))
  );

  return (
    <>
      <TiltCard maxTilt={5} className="rounded-[32px]">
        <div className="relative rounded-[32px] teapass-card-gradient text-[#F5F0E6] p-6 sm:p-9 border border-[#D6B46A]/45">
          {/* Header */}
          <div className="relative z-10 flex flex-wrap items-start justify-between gap-4 border-b border-[#D6B46A]/20 pb-6">
            <div className="flex items-start gap-3 sm:gap-3.5 min-w-0 flex-1">
              <TeaPassBrandMark size={44} variant="light" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
                    Signature Digital Pass
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 border border-emerald-400/35">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>
                </div>
                <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#F5F0E6] mt-0.5 break-words">
                  {card.stallName}
                </h2>
                <p className="text-xs text-[#F5F0E6]/65 break-words">{card.stallAddress}, {card.stallCity}</p>
              </div>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <span className="text-[10px] text-[#F5F0E6]/55 uppercase tracking-[0.2em] block font-bold">
                Pass ID
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="font-mono text-base sm:text-lg font-bold text-[#F0DFB0] tracking-wider">
                  {card.passCode}
                </span>
                <button
                  onClick={copyPassCode}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#F0DFB0] transition cursor-pointer"
                  title="Copy Pass Code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-7 items-center pt-7">
            <div className="md:col-span-8 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F0E6]/55 block">
                    Member
                  </span>
                  <span className="text-sm font-bold text-[#F5F0E6] mt-0.5 block">{card.customerName}</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F0E6]/55 block">
                    Plan Tier
                  </span>
                  <span className="text-sm font-bold text-[#F0DFB0] mt-0.5 block">{card.planName}</span>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F0E6]/55 block">
                    Valid Until
                  </span>
                  <span className="text-sm font-bold text-[#F5F0E6] mt-0.5 inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#D6B46A]" />
                    {card.expiryDate} ({card.daysRemaining}d)
                  </span>
                </div>
              </div>

              {/* Credit Balance Progress */}
              <div className="bg-black/28 rounded-2xl p-4 sm:p-5 border border-[#D6B46A]/20 backdrop-blur-xs">
                <div className="flex items-center justify-between mb-2.5 gap-2">
                  <span className="text-xs font-semibold text-[#F5F0E6]/80">Remaining Tea Credits</span>
                  <span className="font-mono-num text-xs font-bold text-[#F0DFB0]">
                    {card.remainingCredits} / {card.totalCredits} cups ({percentageRemaining}%)
                  </span>
                </div>

                <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${percentageRemaining}%`,
                      background: 'linear-gradient(90deg, #169B7F 0%, #D6B46A 75%, #F5E6BE 100%)',
                    }}
                  />
                </div>

                <div className="mt-3.5 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F0E6]/75">
                  <span>
                    Daily Quota: <strong className="text-[#F5F0E6]">{card.dailyLimit} cup(s)/day</strong>
                  </span>
                  <span>
                    Today: <strong className="text-[#F5F0E6]">{card.cupsRedeemedToday} used</strong> •{' '}
                    <strong className="text-[#D6B46A]">{card.dailyLimitRemainingToday} left</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Live QR Tile */}
            <div className="md:col-span-4 flex flex-col items-center justify-center gap-3">
              <div
                onClick={() => setShowQrModal(true)}
                className="group cursor-pointer bg-[#FAF7F0] p-3.5 rounded-2xl border-2 border-[#D6B46A]/70 shadow-2xl transition-transform duration-300 hover:scale-105 relative overflow-hidden"
              >
                <QRCode
                  value={card.qrToken}
                  size={136}
                  bgColor="#FAF7F0"
                  fgColor="#063C32"
                  style={{ height: 'auto', maxWidth: '100%', width: '100%' }}
                />
                <div className="absolute inset-0 bg-[#031F1A]/90 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[#F5F0E6] p-2 text-center">
                  <Maximize2 className="w-6 h-6 mb-1 text-[#D6B46A]" />
                  <span className="text-[11px] font-bold">Flash QR Code</span>
                </div>
              </div>

              <button
                onClick={() => setShowQrModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-extrabold text-[#031F1A] shadow-lg hover:scale-105 transition cursor-pointer"
                style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Flash QR at Stall</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#F5F0E6]/55">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D6B46A]" />
              Cryptographically signed dynamic QR token
            </span>
            <span>Redeemable exclusively at {card.stallName}</span>
          </div>
        </div>
      </TiltCard>

      {/* High-Contrast Fullscreen QR Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/90 backdrop-blur-md">
          <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] max-w-sm w-full max-h-[92dvh] overflow-y-auto p-5 sm:p-7 text-center shadow-2xl border border-[#D6B46A]/50 relative space-y-4">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-3.5 right-3.5 p-2 text-[#141917]/50 hover:text-[#031F1A] rounded-full hover:bg-[#063C32]/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center">
              <TeaPassBrandMark size={44} variant="gold" />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#A9863D]">Instant Stall Scan</p>
              <h3 className="font-extrabold text-[#031F1A] text-lg sm:text-xl mt-0.5 break-words">{card.stallName}</h3>
              <p className="text-xs text-[#141917]/60 mt-1">Present this screen to the chaiwala scanner</p>
            </div>

            <div className="relative bg-white p-3 sm:p-4 rounded-2xl border-2 border-[#D6B46A]/70 mx-auto w-full max-w-[236px] shadow-inner overflow-hidden">
              <QRCode
                value={card.qrToken}
                size={220}
                fgColor="#031F1A"
                style={{ width: '100%', height: 'auto', maxWidth: 220, display: 'block', margin: '0 auto' }}
              />
              <div className="absolute left-2 right-2 h-0.5 bg-[#D6B46A] shadow-[0_0_12px_2px_rgba(214,180,106,0.9)] animate-qr-scan" />
            </div>

            <div className="bg-white rounded-2xl p-3.5 border border-[#063C32]/12 text-xs space-y-1.5">
              <div className="flex justify-between text-[#141917]/65">
                <span>Pass ID</span>
                <span className="font-mono font-bold text-[#031F1A]">{card.passCode}</span>
              </div>
              <div className="flex justify-between text-[#141917]/65">
                <span>Remaining</span>
                <span className="font-bold text-[#063C32]">{card.remainingCredits} cups</span>
              </div>
              <div className="flex justify-between text-[#141917]/65">
                <span>Available Today</span>
                <span className="font-bold text-[#A9863D]">{card.dailyLimitRemainingToday} cup(s)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
