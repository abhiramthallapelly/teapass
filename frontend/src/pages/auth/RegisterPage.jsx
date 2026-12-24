import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { TeaPassBrandMark } from '../../components/ui/TeaPassBrandMark';
import { Lock, Mail, User, Phone, ArrowRight, Store, UserCheck } from 'lucide-react';

export const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState('ROLE_CUSTOMER');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await register({ ...formData, role });
      if (user.role === 'ROLE_OWNER') navigate('/owner/dashboard');
      else navigate('/customer/dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="min-h-[calc(100dvh-76px)] sm:min-h-[calc(100dvh-80px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12 relative overflow-hidden"
      style={{ background: 'radial-gradient(85% 70% at 50% 0%, #09493D 0%, #04241E 50%, #021612 100%)' }}
    >
      <div className="grain-overlay absolute inset-0" />
      <div className="relative z-10 max-w-md w-full bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border border-[#D6B46A]/35 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.65)] space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <TeaPassBrandMark size={48} variant="gold" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#031F1A] tracking-tight">Join TeaPass</h2>
          <p className="text-xs text-[#141917]/60">Your Daily Chai. One Monthly Pass.</p>
        </div>

        <div>
          <label className="text-[10px] font-bold text-[#063C32] uppercase tracking-[0.2em] block mb-2">
            Select Account Type
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole('ROLE_CUSTOMER')}
              className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-1.5 cursor-pointer ${
                role === 'ROLE_CUSTOMER'
                  ? 'border-[#063C32] bg-[#063C32] text-[#F0DFB0] shadow-md font-bold'
                  : 'border-[#063C32]/15 bg-white text-[#141917]/70 hover:border-[#063C32]/40 text-xs font-semibold'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span className="text-xs">Tea Customer</span>
            </button>

            <button
              type="button"
              onClick={() => setRole('ROLE_OWNER')}
              className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-1.5 cursor-pointer ${
                role === 'ROLE_OWNER'
                  ? 'border-[#063C32] bg-[#063C32] text-[#F0DFB0] shadow-md font-bold'
                  : 'border-[#063C32]/15 bg-white text-[#141917]/70 hover:border-[#063C32]/40 text-xs font-semibold'
              }`}
            >
              <Store className="w-4 h-4" />
              <span className="text-xs">Stall Partner</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Ramesh Sharma"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Mobile Number</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Min 6 characters"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-[#063C32]/18 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-[#031F1A] transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer mt-2"
            style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-[#031F1A]/30 border-t-[#031F1A] rounded-full animate-spin" />
                Registering...
              </span>
            ) : (
              <>
                <span>Create {role === 'ROLE_OWNER' ? 'Partner' : 'Member'} Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-[#141917]/60">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#063C32] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
