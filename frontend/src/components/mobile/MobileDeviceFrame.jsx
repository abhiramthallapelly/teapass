import React, { useState, useEffect } from 'react';
import { CustomerMobileApp } from '../../pages/customer/CustomerMobileApp';
import { Wifi, Battery, X, ExternalLink } from 'lucide-react';

export const MobileDeviceFrame = ({ onClose }) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-[#021511]/90 backdrop-blur-md">
      <div className="hidden sm:flex absolute top-4 right-4 items-center gap-3 text-[#F5F0E6]">
        <a
          href="/mobile"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-[#D6B46A]/35 text-xs font-semibold transition"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#D6B46A]" />
          <span>Open Fullscreen</span>
        </a>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Emerald-Gold Titanium Frame (full-bleed on phones, framed on sm+) */}
      <div className="relative w-full h-[100dvh] sm:max-w-[395px] sm:h-[844px] sm:max-h-[92dvh] bg-[#0E1715] sm:rounded-[52px] sm:p-3 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] sm:ring-8 sm:ring-[#1A2622] sm:border-2 sm:border-[#D6B46A]/45 flex flex-col overflow-hidden">
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close Mobile Preview"
            className="sm:hidden fixed top-3 right-3 z-50 p-2 rounded-full bg-black/55 text-white border border-white/20"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <div className="hidden sm:flex absolute top-5 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-40 items-center justify-end px-3 shadow-md">
          <div className="w-2.5 h-2.5 rounded-full bg-[#111] ring-1 ring-[#D6B46A]/25" />
        </div>

        <div className="hidden sm:flex relative z-30 items-center justify-between px-6 pt-2 pb-1 text-[#F5F0E6] text-[11px] font-bold select-none bg-[#031F1A] rounded-t-[38px]">
          <span>{time || '09:41'}</span>
          <div className="flex items-center gap-1.5 text-[#F0DFB0]">
            <span className="text-[9px] font-mono">5G</span>
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 fill-current" />
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#F5F0E6] sm:rounded-b-[40px] overflow-hidden flex flex-col relative shadow-inner">
          <CustomerMobileApp inFrame />
        </div>

        <div className="hidden sm:block w-32 h-1 bg-[#D6B46A]/55 rounded-full mx-auto my-1.5 z-40" />
      </div>
    </div>
  );
};
