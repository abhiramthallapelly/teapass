import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { TeaPassBrandMark } from '../../components/ui/TeaPassBrandMark';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const ForgotPasswordPage = () => {
  const { showToast } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSubmitted(true);
      showToast('Password reset link sent to your email!', 'success');
    } catch {
      showToast('Error processing request.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[calc(100dvh-76px)] sm:min-h-[calc(100dvh-80px)] flex items-center justify-center px-3 sm:px-4 py-8 sm:py-12 relative overflow-hidden"
      style={{ background: 'radial-gradient(85% 70% at 50% 0%, #09493D 0%, #04241E 50%, #021612 100%)' }}
    >
      <div className="grain-overlay absolute inset-0" />
      <div className="relative z-10 max-w-md w-full bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border border-[#D6B46A]/35 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <TeaPassBrandMark size={46} variant="gold" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#031F1A] tracking-tight">Reset Your Password</h2>
          <p className="text-xs text-[#141917]/60">Enter your email to receive recovery instructions.</p>
        </div>

        {submitted ? (
          <div className="bg-[#063C32]/[0.06] border border-[#063C32]/15 rounded-2xl p-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#0F6A59] mx-auto" />
            <h4 className="font-bold text-[#031F1A] text-sm">Check Your Inbox</h4>
            <p className="text-xs text-[#141917]/70">
              We’ve dispatched password reset instructions to <strong>{email}</strong>.
            </p>
            <div className="pt-2">
              <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-[#063C32] hover:underline">
                <ArrowLeft className="w-3.5 h-3.5" /> Return to Login
              </Link>
            </div>
          </div>
        ) : (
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

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Sending link...' : 'Send Reset Instructions'}
            </button>

            <div className="text-center pt-2">
              <Link to="/login" className="text-xs text-[#141917]/60 hover:text-[#063C32] font-semibold inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Back to sign in
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
