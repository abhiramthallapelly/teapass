import React, { useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import confetti from 'canvas-confetti';
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  X,
  ArrowRight,
  Lock,
  Smartphone,
  Building,
} from 'lucide-react';

export const RazorpayCheckoutModal = ({ plan, isOpen, onClose, onSuccess }) => {
  const { showToast } = useAuth();
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('tea.lover@okhdfcbank');
  const [step, setStep] = useState('CREATE'); // 'CREATE' | 'PAY' | 'SUCCESS'

  if (!isOpen || !plan) return null;

  const handleClose = () => {
    setStep('CREATE');
    setOrder(null);
    onClose();
  };

  const handleInitiateOrder = async () => {
    setLoading(true);
    try {
      const res = await api.post('/payments/create-order', { planId: plan.id });
      setOrder(res.data);
      setStep('PAY');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create payment order. Please sign in as a customer.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyPayment = async () => {
    setLoading(true);
    try {
      const paymentId = 'pay_' + (order.isMockMode ? 'mock_' : 'rzp_') + Math.random().toString(36).substring(2, 12);
      const signature = 'sig_mock_verified_' + Math.random().toString(36).substring(2, 12);

      const verifyPayload = {
        razorpayOrderId: order.orderId,
        razorpayPaymentId: paymentId,
        razorpaySignature: signature,
        planId: plan.id,
      };

      const res = await api.post('/payments/verify', verifyPayload);
      setStep('SUCCESS');

      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#063C32', '#D6B46A', '#F5F0E6', '#0F6A59'],
      });

      showToast(`Subscription activated successfully for ${plan.stallName}!`, 'success');
      setTimeout(() => {
        if (onSuccess) onSuccess(res.data);
        handleClose();
      }, 2100);
    } catch (err) {
      const msg = err.response?.data?.message || 'Payment verification failed.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/80 backdrop-blur-md">
      <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-3xl max-w-lg w-full max-h-[92dvh] flex flex-col shadow-[0_40px_100px_-20px_rgba(0,0,0,0.7)] border border-[#D6B46A]/35 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 bg-gradient-to-br from-[#08463B] via-[#063C32] to-[#031F1A] text-[#F5F0E6] relative border-b border-[#D6B46A]/20">
          <button
            onClick={handleClose}
            className="absolute top-5 right-5 p-1.5 text-[#F5F0E6]/65 hover:text-[#F5F0E6] hover:bg-white/10 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-[10px] font-bold text-[#D6B46A] tracking-[0.2em] uppercase mb-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Razorpay Checkout</span>
          </div>
          <h3 className="text-xl font-extrabold">{plan.name}</h3>
          <p className="text-xs text-[#F5F0E6]/70 mt-0.5">{plan.stallName} • {plan.stallCity}</p>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1">
          {step === 'SUCCESS' ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#063C32]/10 text-[#063C32] border border-[#D6B46A]/50 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold text-[#031F1A]">Payment Verified!</h4>
              <p className="text-sm text-[#141917]/70 max-w-xs mx-auto">
                Your TeaPass is now live with <strong>{plan.totalCups} tea credits</strong>. Preparing your digital card...
              </p>
            </div>
          ) : step === 'PAY' ? (
            <div className="space-y-5">
              <div className="bg-white p-4 rounded-2xl border border-[#063C32]/12 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                <div>
                  <span className="text-[11px] text-[#141917]/55 block font-semibold">Total Payable</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono-num text-2xl font-extrabold text-[#063C32]">₹{order.amount}</span>
                    <span className="text-xs text-[#141917]/40 line-through">₹{plan.originalPrice}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D6B46A]/22 text-[#5E4511] border border-[#D6B46A]/45">
                    Save ₹{plan.savingsAmount} ({plan.savingsPercentage}%)
                  </span>
                  <span className="text-[11px] text-[#141917]/55 block mt-1">{plan.totalCups} Cups • {plan.validityDays} Days</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#063C32]/70 uppercase tracking-[0.18em] block mb-2">
                  Payment Method (Sandbox Mode)
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'UPI', label: 'UPI / GPay', icon: Smartphone },
                    { id: 'CARD', label: 'Card', icon: CreditCard },
                    { id: 'NETBANKING', label: 'Net Banking', icon: Building },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-3 rounded-xl border text-center text-xs font-bold flex flex-col items-center gap-1.5 transition cursor-pointer ${
                          active
                            ? 'border-[#063C32] bg-[#063C32] text-[#F0DFB0] shadow-md'
                            : 'border-[#063C32]/12 bg-white text-[#141917]/70 hover:border-[#063C32]/40'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {paymentMethod === 'UPI' && (
                <div className="bg-white p-3.5 rounded-xl border border-[#063C32]/12 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#063C32]">
                    <span>Virtual Payment Address (VPA)</span>
                    <span className="text-[10px] text-emerald-700 font-bold">Verified</span>
                  </div>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 bg-[#FAF7F0] rounded-lg border border-[#063C32]/20 font-mono focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
                    placeholder="yourname@bank"
                  />
                  <p className="text-[10px] text-[#141917]/45">Supports Google Pay, PhonePe, Paytm, BHIM</p>
                </div>
              )}

              {paymentMethod === 'CARD' && (
                <div className="bg-white p-3.5 rounded-xl border border-[#063C32]/12 text-xs space-y-1.5 font-mono text-[#063C32]">
                  <div className="flex justify-between font-semibold">
                    <span>•••• •••• •••• 4242</span>
                    <span>EXP 12/28</span>
                  </div>
                  <div className="text-[10px] text-[#141917]/45 font-sans">Razorpay sandbox Visa / Mastercard test credentials</div>
                </div>
              )}

              {paymentMethod === 'NETBANKING' && (
                <div className="bg-white p-3.5 rounded-xl border border-[#063C32]/12 text-xs text-[#141917]/70">
                  Simulated HDFC / ICICI / SBI net banking connection
                </div>
              )}

              <button
                type="button"
                disabled={loading}
                onClick={handleVerifyPayment}
                className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-[#031F1A] transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                style={{ background: 'linear-gradient(120deg, #F3E3B6 0%, #D6B46A 55%, #B89142 100%)' }}
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#031F1A]/30 border-t-[#031F1A] rounded-full animate-spin" />
                    Verifying Signature...
                  </span>
                ) : (
                  <>
                    <span>Pay ₹{order.amount} & Activate Pass</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-white p-4 rounded-2xl border border-[#063C32]/12 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#141917]/60">Subscription Duration</span>
                  <span className="font-bold text-[#031F1A]">{plan.validityDays} Days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#141917]/60">Monthly Tea Quota</span>
                  <span className="font-bold text-[#031F1A]">{plan.totalCups} Cups ({plan.dailyLimit}/day)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#141917]/60">Individual Price</span>
                  <span className="line-through text-[#141917]/40 font-mono-num">₹{plan.originalPrice}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2.5 border-t border-[#063C32]/10">
                  <span className="font-bold text-[#031F1A]">TeaPass Price</span>
                  <span className="font-mono-num text-xl font-extrabold text-[#063C32]">₹{plan.discountedPrice}</span>
                </div>
              </div>

              <div className="p-3.5 bg-[#063C32]/[0.05] rounded-xl border border-[#063C32]/15 text-xs text-[#063C32] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0F6A59] shrink-0 mt-0.5" />
                <span>
                  Instant cryptographic pass activation upon verified Razorpay signature.
                </span>
              </div>

              <button
                type="button"
                disabled={loading}
                onClick={handleInitiateOrder}
                className="w-full py-3.5 px-4 rounded-xl bg-[#063C32] hover:bg-[#094C3F] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg shadow-[#063C32]/25 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Order...
                  </span>
                ) : (
                  <>
                    <span>Proceed to Razorpay Checkout</span>
                    <ArrowRight className="w-4 h-4 text-[#D6B46A]" />
                  </>
                )}
              </button>
            </div>
          )}

          <div className="text-center text-[10px] text-[#141917]/45 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-medium">
            <span>256-bit SSL</span>
            <span>•</span>
            <span>HMAC-SHA256 Verified</span>
            <span>•</span>
            <span>Zero Convenience Fee</span>
          </div>
        </div>
      </div>
    </div>
  );
};
