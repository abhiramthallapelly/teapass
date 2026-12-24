import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Mail, Phone, Shield, Sparkles, LogOut, Smartphone } from 'lucide-react';

export const MobileProfileScreen = ({ onOpenSwitcher }) => {
  const { user, logout } = useAuth();

  return (
    <div className="p-4 space-y-4 pb-6">
      <div className="bg-[#031F1A] text-[#F5F0E6] rounded-[28px] p-6 border border-[#D6B46A]/35 text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-[#D6B46A] text-[#031F1A] flex items-center justify-center mx-auto text-2xl font-extrabold shadow-lg">
          {user?.fullName?.charAt(0) || 'T'}
        </div>
        <div>
          <h3 className="font-extrabold text-[#F5F0E6] text-base">{user?.fullName}</h3>
          <p className="text-xs text-[#F5F0E6]/60 font-mono">{user?.email}</p>
          <span className="inline-block mt-2 text-[9px] font-bold px-2.5 py-0.5 rounded-full bg-[#D6B46A]/20 border border-[#D6B46A]/45 text-[#F0DFB0] uppercase tracking-[0.2em]">
            TeaPass Member
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 border border-[#063C32]/10 space-y-3 text-xs">
        <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#063C32]/8 min-w-0">
          <span className="text-[#141917]/55 flex items-center gap-2 shrink-0"><Mail className="w-4 h-4 text-[#A9863D]" /> Email</span>
          <span className="font-semibold text-[#031F1A] text-right wrap-anywhere min-w-0">{user?.email}</span>
        </div>
        <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[#063C32]/8 min-w-0">
          <span className="text-[#141917]/55 flex items-center gap-2 shrink-0"><Phone className="w-4 h-4 text-[#A9863D]" /> Phone</span>
          <span className="font-semibold text-[#031F1A] text-right truncate">{user?.phone || '+91 98201 99881'}</span>
        </div>
        <div className="flex items-center justify-between gap-3 py-1.5 min-w-0">
          <span className="text-[#141917]/55 flex items-center gap-2 shrink-0"><Shield className="w-4 h-4 text-[#A9863D]" /> Auth</span>
          <span className="font-semibold text-[#063C32] text-right">JWT Stateless</span>
        </div>
      </div>

      <div className="p-4 bg-[#D6B46A]/15 rounded-3xl border border-[#D6B46A]/40 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-extrabold text-[#031F1A]">
          <Smartphone className="w-4 h-4 text-[#9D7B36]" />
          <span>Install as Native App</span>
        </div>
        <p className="text-[11px] text-[#141917]/70 leading-relaxed">
          iOS Safari: <strong>Share → Add to Home Screen</strong>.<br />
          Android Chrome: <strong>Menu → Install App</strong>.
        </p>
      </div>

      <button
        onClick={onOpenSwitcher}
        className="w-full py-3.5 px-4 rounded-2xl bg-[#063C32] text-[#F0DFB0] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#D6B46A]" />
        <span>Switch Demo Persona</span>
      </button>

      <button
        onClick={logout}
        className="w-full py-3 px-4 rounded-2xl border border-rose-200 bg-white text-rose-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-rose-50 transition cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>
    </div>
  );
};
