import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserCheck, Coffee, Shield, Sparkles, X, ArrowUpRight } from 'lucide-react';

export const DemoSwitcherModal = ({ isOpen, onClose }) => {
  const { quickLogin } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const demoAccounts = [
    {
      title: 'Rahul Sharma',
      roleLabel: 'Customer • Active Pass',
      email: 'rahul@gmail.com',
      pass: 'Customer@123',
      desc: 'Active 2-cups/day Pass at Sharma Chai Point (Bandra). Live QR token & remaining balance ready.',
      icon: <UserCheck className="w-5 h-5 text-[#0F6A59]" />,
      accent: 'hover:border-[#0F6A59] hover:bg-[#063C32]/[0.03]',
      redirect: '/customer/dashboard',
    },
    {
      title: 'Arjun Mehta',
      roleLabel: 'Customer • Explorer',
      email: 'arjun@gmail.com',
      pass: 'Customer@123',
      desc: 'Fresh customer account ready to discover tea stalls, compare plans, and test checkout.',
      icon: <Sparkles className="w-5 h-5 text-[#A9863D]" />,
      accent: 'hover:border-[#D6B46A] hover:bg-[#D6B46A]/[0.06]',
      redirect: '/customer/explore',
    },
    {
      title: 'Ramesh Sharma',
      roleLabel: 'Stall Owner • Mumbai',
      email: 'sharma@teapass.com',
      pass: 'Owner@123',
      desc: 'Sharma Chai Point POS terminal with live camera QR scanner, plan builder, and revenue metrics.',
      icon: <Coffee className="w-5 h-5 text-[#063C32]" />,
      accent: 'hover:border-[#063C32] hover:bg-[#063C32]/[0.04]',
      redirect: '/owner/dashboard',
    },
    {
      title: 'Kavita Nair',
      roleLabel: 'Super Admin • Governance',
      email: 'admin@teapass.com',
      pass: 'Admin@123',
      desc: 'Enterprise control plane: stall approvals, user governance, analytics & payment ledger.',
      icon: <Shield className="w-5 h-5 text-[#141917]" />,
      accent: 'hover:border-[#141917] hover:bg-[#141917]/[0.03]',
      redirect: '/admin/dashboard',
    },
  ];

  const handleSelect = async (account) => {
    try {
      await quickLogin(account.email, account.pass);
      onClose();
      navigate(account.redirect);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/80 backdrop-blur-md">
      <div className="bg-[#FAF7F0] rounded-3xl max-w-xl w-full max-h-[90dvh] flex flex-col shadow-[0_40px_100px_-20px_rgba(0,0,0,0.65)] border border-[#D6B46A]/35 overflow-hidden">
        <div className="p-6 bg-[#031F1A] text-[#F5F0E6] flex items-center justify-between border-b border-[#D6B46A]/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#D6B46A]/15 border border-[#D6B46A]/35 text-[#D6B46A] rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg tracking-tight">Instant Persona Switcher</h3>
              <p className="text-xs text-[#F5F0E6]/65">Authenticate any role via Spring Security JWT</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#F5F0E6]/60 hover:text-[#F5F0E6] hover:bg-white/10 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-3 max-h-[72vh] overflow-y-auto">
          {demoAccounts.map((acc) => (
            <button
              key={acc.email}
              onClick={() => handleSelect(acc)}
              className={`w-full text-left p-4 rounded-2xl border border-[#063C32]/12 bg-white transition-all cursor-pointer group ${acc.accent} hover:shadow-md flex items-start gap-4`}
            >
              <div className="p-2.5 bg-[#F5F0E6] rounded-xl border border-[#063C32]/10 shrink-0 mt-0.5">
                {acc.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-[#141917] text-sm">{acc.title}</h4>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#063C32]/6 border border-[#063C32]/12 text-[#063C32] shrink-0">
                    {acc.roleLabel}
                  </span>
                </div>
                <p className="text-xs text-[#141917]/65 mt-1 leading-relaxed">{acc.desc}</p>
                <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] font-mono text-[#141917]/45 min-w-0">
                  <span className="wrap-anywhere min-w-0">{acc.email} • {acc.pass}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#063C32] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="px-5 py-3.5 bg-[#F5F0E6] border-t border-[#063C32]/10 text-center">
          <p className="text-[11px] font-medium text-[#063C32]/65">
            Real BCrypt-hashed credentials • Stateless JWT • MySQL Backend
          </p>
        </div>
      </div>
    </div>
  );
};
