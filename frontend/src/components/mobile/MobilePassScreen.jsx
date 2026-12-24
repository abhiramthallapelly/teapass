import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import {
  Coffee,
  QrCode,
  Calendar,
  Sparkles,
  Maximize2,
  Copy,
  Check,
  ChevronRight,
  X,
} from 'lucide-react';

export const MobilePassScreen = ({ card, onSelectTab }) => {
  const [copied, setCopied] = useState(false);
  const [showFullQr, setShowFullQr] = useState(false);

  const copyPassCode = () => {
    if (card?.passCode) {
      navigator.clipboard.writeText(card.passCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!card) {
    return (
      <div className="p-4 space-y-6">
        <div className="bg-white rounded-3xl p-7 border border-[#063C32]/12 shadow-sm text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#063C32]/8 text-[#063C32] flex items-center justify-center mx-auto">
            <Coffee className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#031F1A]">No Active TeaPass</h3>
            <p className="text-xs text-[#141917]/60 max-w-xs mx-auto">
              Subscribe to your favourite local stall and enjoy discounted daily chai.
            </p>
          </div>
          <button
            onClick={() => onSelectTab('discover')}
            className="w-full py-3.5 px-4 rounded-2xl bg-[#063C32] text-[#F5F0E6] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore Nearby Stalls</span>
            <ChevronRight className="w-4 h-4 text-[#D6B46A]" />
          </button>
        </div>
      </div>
    );
  }

  const percentage = Math.max(0, Math.min(100, Math.round((card.remainingCredits / Math.max(card.totalCredits, 1)) * 100)));

  return (
    <div className="p-4 space-y-4 pb-6">
      {/* Metallic TeaPass Card */}
      <div className="relative rounded-[28px] teapass-card-gradient text-[#F5F0E6] p-5 border border-[#D6B46A]/45">
        <div className="relative z-10 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
                Official TeaPass
              </span>
              <h3 className="text-lg font-extrabold text-[#F5F0E6] leading-tight mt-0.5">{card.stallName}</h3>
              <p className="text-[11px] text-[#F5F0E6]/65">{card.stallCity} • {card.planName}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-400/18 text-emerald-300 border border-emerald-400/35">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Active
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-2">
            <div
              onClick={() => setShowFullQr(true)}
              className="bg-[#FAF7F0] p-2.5 sm:p-3 rounded-2xl border-2 border-[#D6B46A]/65 shadow-xl cursor-pointer relative group active:scale-95 transition-transform w-full max-w-[164px]"
            >
              <QRCode
                value={card.qrToken}
                size={136}
                bgColor="#FAF7F0"
                fgColor="#063C32"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
              <div className="absolute inset-0 bg-[#031F1A]/85 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-[#F5F0E6] p-2">
                <Maximize2 className="w-5 h-5 mb-1 text-[#D6B46A]" />
                <span className="text-[10px] font-bold">Fullscreen</span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="font-mono text-xs font-bold tracking-wider text-[#F0DFB0]">{card.passCode}</span>
              <button
                onClick={copyPassCode}
                className="p-1 rounded bg-white/10 hover:bg-white/20 text-[#F0DFB0] transition cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
              </button>
            </div>
          </div>

          <div className="bg-black/28 rounded-2xl p-3.5 border border-[#D6B46A]/20 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#F5F0E6]/75 font-medium">Credits Balance</span>
              <span className="font-mono-num font-bold text-[#F0DFB0]">
                {card.remainingCredits}/{card.totalCredits} cups
              </span>
            </div>
            <div className="w-full h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percentage}%`,
                  background: 'linear-gradient(90deg, #169B7F 0%, #D6B46A 100%)',
                }}
              />
            </div>
            <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[11px] text-[#F5F0E6]/70">
              <span>Daily: <strong className="text-white">{card.dailyLimit}/day</strong></span>
              <span>Today: <strong className="text-[#D6B46A]">{card.dailyLimitRemainingToday} left</strong></span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setShowFullQr(true)}
        className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs uppercase tracking-[0.14em] text-[#031F1A] shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition"
        style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
      >
        <QrCode className="w-4 h-4" />
        <span>Flash QR at Stall Counter</span>
      </button>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-[#063C32]/10 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-[#063C32]/50 uppercase tracking-wider block">Validity</span>
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#031F1A]">
            <Calendar className="w-3.5 h-3.5 text-[#A9863D]" />
            <span>{card.daysRemaining} Days Left</span>
          </div>
          <span className="text-[10px] text-[#141917]/50 block">Exp {card.expiryDate}</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-[#063C32]/10 shadow-xs space-y-1">
          <span className="text-[10px] font-bold text-[#063C32]/50 uppercase tracking-wider block">Monthly Savings</span>
          <div className="flex items-center gap-1 text-xs font-extrabold text-[#0F6A59]">
            <Sparkles className="w-3.5 h-3.5 text-[#A9863D]" />
            <span>₹90 / Month</span>
          </div>
          <span className="text-[10px] text-[#141917]/50 block">Zero UPI fees</span>
        </div>
      </div>

      {/* Fullscreen QR */}
      {showFullQr && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#021511]/95 backdrop-blur-md">
          <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] max-w-xs w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-6 text-center space-y-4 shadow-2xl border border-[#D6B46A]/55 relative">
            <button
              onClick={() => setShowFullQr(false)}
              className="absolute top-3.5 right-3.5 p-1.5 text-[#063C32]/60 hover:text-[#031F1A] rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[10px] font-bold text-[#A9863D] uppercase tracking-[0.2em]">Instant Scan</span>
              <h4 className="font-extrabold text-[#031F1A] text-base mt-0.5 break-words">{card.stallName}</h4>
            </div>
            <div className="relative p-3 sm:p-4 bg-white rounded-2xl border-2 border-[#D6B46A]/70 mx-auto w-full max-w-[228px] shadow-inner overflow-hidden">
              <QRCode
                value={card.qrToken}
                size={196}
                fgColor="#031F1A"
                style={{ width: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
              />
              <div className="absolute left-2 right-2 h-0.5 bg-[#D6B46A] shadow-[0_0_12px_2px_rgba(214,180,106,0.9)] animate-qr-scan" />
            </div>
            <div className="bg-[#063C32] p-2.5 rounded-xl text-xs font-mono font-bold text-[#F0DFB0]">
              {card.passCode}
            </div>
            <p className="text-[10px] text-[#141917]/55">
              {card.remainingCredits} cups remaining • Max {card.dailyLimit}/day
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
