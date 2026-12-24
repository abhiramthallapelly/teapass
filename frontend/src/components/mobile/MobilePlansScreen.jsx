import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Check, ArrowRight } from 'lucide-react';

export const MobilePlansScreen = ({ onSelectPlanForCheckout }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const res = await api.get('/plans');
        setPlans(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="p-4 space-y-4 pb-6">
      <div>
        <h3 className="font-extrabold text-[#031F1A] text-base">Monthly Tea Passes</h3>
        <p className="text-xs text-[#141917]/55">Pick a quota and save up to 15%</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 bg-white rounded-3xl animate-pulse border border-[#063C32]/10" />
          ))}
        </div>
      ) : plans.length === 0 ? (
        <p className="text-center py-10 text-[#141917]/40 text-xs">No plans available.</p>
      ) : (
        <div className="space-y-4">
          {plans.map((p, idx) => {
            const isPopular = idx === 1 || p.name.toLowerCase().includes('regular');
            return (
              <div
                key={p.id}
                className={`rounded-[26px] p-5 border transition ${
                  isPopular
                    ? 'teapass-card-gradient text-[#F5F0E6] border-[#D6B46A]/60 shadow-xl'
                    : 'bg-white text-[#031F1A] border-[#063C32]/12 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className={`text-[9px] font-bold uppercase tracking-[0.2em] block ${
                        isPopular ? 'text-[#D6B46A]' : 'text-[#0F6A59]'
                      }`}
                    >
                      {p.stallName} • {p.stallCity}
                    </span>
                    <h4 className={`font-extrabold text-sm mt-0.5 ${isPopular ? 'gold-foil' : 'text-[#031F1A]'}`}>
                      {p.name}
                    </h4>
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 ${
                      isPopular ? 'bg-[#D6B46A] text-[#031F1A]' : 'bg-[#063C32]/8 text-[#063C32]'
                    }`}
                  >
                    Save {p.savingsPercentage}%
                  </span>
                </div>

                <div className="my-3 flex items-baseline gap-2">
                  <span className="font-mono-num text-2xl font-extrabold">₹{p.discountedPrice}</span>
                  <span className={`font-mono-num text-xs line-through ${isPopular ? 'text-white/40' : 'text-stone-400'}`}>
                    ₹{p.originalPrice}
                  </span>
                  <span className="text-[11px] opacity-65">/ {p.validityDays}d</span>
                </div>

                <div className={`space-y-1.5 text-xs mb-4 ${isPopular ? 'text-[#F5F0E6]/82' : 'text-[#141917]/70'}`}>
                  <div className="flex items-center gap-1.5">
                    <Check className={`w-3.5 h-3.5 ${isPopular ? 'text-[#D6B46A]' : 'text-[#0F6A59]'}`} />
                    <span><strong>{p.totalCups} Cups</strong> Monthly Quota</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Check className={`w-3.5 h-3.5 ${isPopular ? 'text-[#D6B46A]' : 'text-[#0F6A59]'}`} />
                    <span>Up to <strong>{p.dailyLimit} Cup(s)</strong> per day</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectPlanForCheckout(p)}
                  className={`w-full py-3 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer ${
                    isPopular ? 'text-[#031F1A]' : 'bg-[#063C32] text-[#F5F0E6]'
                  }`}
                  style={
                    isPopular
                      ? { background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }
                      : undefined
                  }
                >
                  <span>Select & Buy Pass</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
