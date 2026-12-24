import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { TeaPassBrandMark } from '../../components/ui/TeaPassBrandMark';
import { Lock, Mail, ArrowRight, Sparkles, Shield, UserCheck, Coffee } from 'lucide-react';

export const LoginPage = () => {
  const { login, quickLogin, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(email, password);
      if (user.role === 'ROLE_ADMIN') navigate('/admin/dashboard');
      else if (user.role === 'ROLE_OWNER') navigate('/owner/dashboard');
      else navigate('/customer/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  const handleQuick = async (eUser, ePass, path) => {
    try {
      await quickLogin(eUser, ePass);
      navigate(path);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div
      className="min-h-[calc(100dvh-76px)] sm:min-h-[calc(100dvh-80px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12 relative overflow-hidden"
      style={{ background: 'radial-gradient(85% 70% at 50% 0%, #09493D 0%, #04241E 50%, #021612 100%)' }}
    >
      <div className="grain-overlay absolute inset-0" />
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#D6B46A]/15 volumetric-orb" />

      <div className="relative z-10 max-w-md w-full bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border border-[#D6B46A]/35 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.65)] space-y-6">
        <div className="text-center space-y-2.5">
          <div className="flex justify-center">
            <TeaPassBrandMark size={48} variant="gold" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#031F1A] tracking-tight">Sign In to TeaPass</h2>
          <p className="text-xs text-[#141917]/60">Access your metallic pass, owner POS, or control plane</p>
        </div>

        {/* 1-Click Demo Login */}
        <div className="bg-[#063C32]/[0.05] p-3.5 rounded-2xl border border-[#063C32]/12 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#063C32] uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#A9863D]" />
            <span>1-Click Demo Access</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => handleQuick('rahul@gmail.com', 'Customer@123', '/customer/dashboard')}
              className="py-2.5 px-2 bg-white rounded-xl border border-[#063C32]/12 hover:border-[#0F6A59] text-[#031F1A] transition flex flex-col items-center gap-1 shadow-xs cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-[#0F6A59]" />
              <span>Customer</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('sharma@teapass.com', 'Owner@123', '/owner/dashboard')}
              className="py-2.5 px-2 bg-white rounded-xl border border-[#063C32]/12 hover:border-[#D6B46A] text-[#031F1A] transition flex flex-col items-center gap-1 shadow-xs cursor-pointer"
            >
              <Coffee className="w-4 h-4 text-[#A9863D]" />
              <span>Owner</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuick('admin@teapass.com', 'Admin@123', '/admin/dashboard')}
              className="py-2.5 px-2 bg-white rounded-xl border border-[#063C32]/12 hover:border-[#031F1A] text-[#031F1A] transition flex flex-col items-center gap-1 shadow-xs cursor-pointer"
            >
              <Shield className="w-4 h-4 text-[#031F1A]" />
              <span>Admin</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-[#063C32] block mb-1.5 uppercase tracking-wider text-[10px]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="font-bold text-[#063C32] uppercase tracking-wider text-[10px]">Password</label>
              <Link to="/forgot-password" className="text-[11px] text-[#0F6A59] hover:underline font-bold">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg shadow-[#063C32]/25 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-[#D6B46A] rounded-full animate-spin" />
                Signing In...
              </span>
            ) : (
              <>
                <span>Sign In to TeaPass</span>
                <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-[#141917]/60">
          Don’t have an account?{' '}
          <Link to="/register" className="font-bold text-[#063C32] hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
};
