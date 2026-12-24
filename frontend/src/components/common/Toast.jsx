import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast = () => {
  const { toast } = useAuth();
  if (!toast) return null;

  const styles = {
    success: {
      icon: <CheckCircle2 className="w-5 h-5 text-[#D6B46A] shrink-0" />,
      border: 'border-[#D6B46A]/45',
      bg: 'bg-[#031F1A]/95 text-[#F5F0E6]',
    },
    error: {
      icon: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
      border: 'border-rose-400/45',
      bg: 'bg-[#2A1014]/95 text-rose-50',
    },
    info: {
      icon: <Info className="w-5 h-5 text-emerald-300 shrink-0" />,
      border: 'border-emerald-400/40',
      bg: 'bg-[#052922]/95 text-[#F5F0E6]',
    },
  };

  const current = styles[toast.type] || styles.info;

  return (
    <div
      className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-auto z-50 sm:max-w-sm pointer-events-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div
        className={`pointer-events-auto p-3.5 sm:p-4 rounded-2xl border backdrop-blur-xl shadow-[0_24px_50px_-12px_rgba(3,31,26,0.65)] flex items-center gap-3 ${current.bg} ${current.border}`}
      >
        {current.icon}
        <p className="text-xs sm:text-sm font-semibold leading-snug wrap-anywhere min-w-0">{toast.message}</p>
      </div>
    </div>
  );
};
