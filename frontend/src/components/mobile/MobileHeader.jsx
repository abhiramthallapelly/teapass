import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { TeaPassBrandMark } from '../ui/TeaPassBrandMark';
import { MapPin, Sparkles } from 'lucide-react';

export const MobileHeader = ({ onOpenSwitcher, activeSubBalance, inFrame = false }) => {
  const { user } = useAuth();

  return (
    <header
      className="shrink-0 z-30 bg-[#031F1A] text-[#F5F0E6] border-b border-[#D6B46A]/20 px-4 flex items-center"
      style={{
        minHeight: '72px',
        paddingTop: inFrame ? '0.875rem' : 'max(0.875rem, env(safe-area-inset-top, 0px))',
        paddingBottom: '0.875rem',
        paddingLeft: inFrame ? '1rem' : 'max(1rem, env(safe-area-inset-left, 0px))',
        paddingRight: inFrame ? '1rem' : 'max(1rem, env(safe-area-inset-right, 0px))',
      }}
    >
      <div className="flex items-center justify-between gap-2.5 min-w-0 w-full">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <TeaPassBrandMark size={34} variant="gold" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-[9px] font-bold text-[#D6B46A] uppercase tracking-[0.18em] truncate">
              <MapPin className="w-2.5 h-2.5 shrink-0" />
              <span className="truncate">Bandra, Mumbai</span>
            </div>
            <h2 className="text-sm font-extrabold text-[#F5F0E6] leading-tight truncate">
              {user?.fullName || 'Tea Member'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {activeSubBalance !== undefined && activeSubBalance !== null && (
            <div className="px-2.5 py-1 rounded-full bg-[#D6B46A]/18 border border-[#D6B46A]/40 text-[#F0DFB0] text-[11px] font-mono-num font-bold flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span>{activeSubBalance} Cups</span>
            </div>
          )}

          <button
            onClick={onOpenSwitcher}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/10 text-[#D6B46A] border border-[#D6B46A]/35 hover:bg-white/18 transition cursor-pointer shrink-0"
            title="Switch Demo Persona"
            aria-label="Switch Demo Persona"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
