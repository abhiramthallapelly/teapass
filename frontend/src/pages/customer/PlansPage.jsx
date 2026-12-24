import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { RazorpayCheckoutModal } from '../../components/customer/RazorpayCheckoutModal';
import { TiltCard } from '../../components/ui/TiltCard';
import { Check, ArrowRight, TrendingDown, Sparkles } from 'lucide-react';

export const PlansPage = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const res = await api.get('/plans');
        setPlans(res.data);
      } catch (err) {
        console.error('Failed to load plans:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#063C32] bg-[#D6B46A]/20 px-4 py-1.5 rounded-full border border-[#D6B46A]/45">
          <Sparkles className="w-3.5 h-3.5 text-[#A9863D]" />
          Live Subscription Plans
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#031F1A] tracking-tight">
          One Pass, <span className="font-display italic font-semibold text-[#063C32]">Maximum Savings.</span>
        </h1>
        <p className="text-sm text-[#141917]/65">
          Compare every active monthly pass directly from TeaPass partner stalls. Zero hidden fees.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-[440px] rounded-3xl bg-white border border-[#063C32]/10 animate-pulse" />
          ))}
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center py-12 text-[#141917]/45 text-sm">
          No subscription plans available currently.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
          {plans.map((p, idx) => {
            const isFeatured = idx === 1 || p.name.toLowerCase().includes('regular');

            return (
              <TiltCard key={p.id} maxTilt={6} className="rounded-3xl flex flex-col">
                <div
                  className={`relative h-full rounded-3xl p-7 flex flex-col justify-between border transition-all ${
                    isFeatured
                      ? 'teapass-card-gradient text-[#F5F0E6] border-[#D6B46A]/65 shadow-2xl'
                      : 'bg-white text-[#141917] border-[#063C32]/12 shadow-sm hover:border-[#D6B46A]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                          isFeatured ? 'text-[#D6B46A]' : 'text-[#0F6A59]'
                        }`}
                      >
                        {p.stallName} • {p.stallCity}
                      </span>
                      {isFeatured && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#D6B46A] text-[#031F1A] text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                          Popular
                        </span>
                      )}
                    </div>

                    <h3 className={`text-xl font-extrabold tracking-tight ${isFeatured ? 'gold-foil' : 'text-[#031F1A]'}`}>
                      {p.name}
                    </h3>
                    <p className={`text-xs mt-1.5 min-h-[34px] leading-relaxed ${isFeatured ? 'text-[#F5F0E6]/72' : 'text-[#141917]/60'}`}>
                      {p.description}
                    </p>

                    <div className={`mt-5 pb-5 border-b ${isFeatured ? 'border-[#D6B46A]/22' : 'border-[#063C32]/10'}`}>
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-num text-4xl font-extrabold">₹{p.discountedPrice}</span>
                        <span className={`font-mono-num text-sm line-through ${isFeatured ? 'text-[#F5F0E6]/40' : 'text-[#141917]/38'}`}>
                          ₹{p.originalPrice}
                        </span>
                        <span className="text-xs opacity-65">/ {p.validityDays}d</span>
                      </div>

                      <div
                        className={`mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          isFeatured
                            ? 'bg-[#D6B46A]/18 text-[#F0DFB0] border border-[#D6B46A]/40'
                            : 'bg-[#063C32]/8 text-[#063C32] border border-[#063C32]/15'
                        }`}
                      >
                        <TrendingDown className="w-3.5 h-3.5" />
                        <span>Save ₹{p.savingsAmount} ({p.savingsPercentage}% OFF)</span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3 text-xs">
                      <li className="flex items-center gap-2.5">
                        <span className={`p-1 rounded-full ${isFeatured ? 'bg-[#D6B46A]/20 text-[#D6B46A]' : 'bg-[#063C32]/10 text-[#063C32]'}`}>
                          <Check className="w-3 h-3" />
                        </span>
                        <span><strong>{p.totalCups} Cups</strong> Monthly Allowance</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span className={`p-1 rounded-full ${isFeatured ? 'bg-[#D6B46A]/20 text-[#D6B46A]' : 'bg-[#063C32]/10 text-[#063C32]'}`}>
                          <Check className="w-3 h-3" />
                        </span>
                        <span>Redeem up to <strong>{p.dailyLimit} cup(s)/day</strong></span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span className={`p-1 rounded-full ${isFeatured ? 'bg-[#D6B46A]/20 text-[#D6B46A]' : 'bg-[#063C32]/10 text-[#063C32]'}`}>
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{p.validityDays} Days Validity</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <span className={`p-1 rounded-full ${isFeatured ? 'bg-[#D6B46A]/20 text-[#D6B46A]' : 'bg-[#063C32]/10 text-[#063C32]'}`}>
                          <Check className="w-3 h-3" />
                        </span>
                        <span>Instant Cryptographic QR Pass</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      onClick={() => setSelectedPlanForCheckout(p)}
                      className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-xs uppercase tracking-[0.14em] transition shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                        isFeatured
                          ? 'text-[#031F1A] hover:scale-[1.02]'
                          : 'bg-[#063C32] text-[#F5F0E6] hover:bg-[#0A4E41]'
                      }`}
                      style={
                        isFeatured
                          ? { background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }
                          : undefined
                      }
                    >
                      <span>Subscribe Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      )}

      <RazorpayCheckoutModal
        plan={selectedPlanForCheckout}
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
        onSuccess={() => navigate('/customer/dashboard')}
      />
    </div>
  );
};
