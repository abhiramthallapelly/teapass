import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { DigitalTeaPassCard } from '../../components/customer/DigitalTeaPassCard';
import { RazorpayCheckoutModal } from '../../components/customer/RazorpayCheckoutModal';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import { Link } from 'react-router-dom';
import {
  Coffee,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  Store,
  ChevronRight,
} from 'lucide-react';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get('/customer/dashboard');
      setDashboard(res.data);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6 animate-pulse">
        <div className="h-8 bg-[#063C32]/10 rounded-xl w-1/4" />
        <div className="h-72 bg-[#063C32]/10 rounded-[32px]" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-28 bg-white rounded-3xl border border-[#063C32]/8" />
          ))}
        </div>
      </div>
    );
  }

  const activeSub = dashboard?.activeSubscription;
  const digitalCard = dashboard?.digitalCard;
  const recentRedemptions = dashboard?.recentRedemptions || [];
  const recommendedPlans = dashboard?.recommendedPlans || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F6A59]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A]" />
            <span>Customer Member Portal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#031F1A] tracking-tight mt-1">
            Welcome back, <span className="font-display italic font-semibold text-[#063C32]">{user?.fullName}</span>
          </h1>
        </div>

        <Link
          to="/customer/explore"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#063C32]/15 text-[#063C32] text-xs font-bold hover:border-[#D6B46A] hover:shadow-md transition"
        >
          <Store className="w-4 h-4 text-[#A9863D]" />
          <span>Explore Tea Stalls</span>
        </Link>
      </div>

      {/* Hero Digital TeaPass Card */}
      <DigitalTeaPassCard card={digitalCard} onRefresh={fetchDashboard} />

      {/* Fintech KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Remaining Balance</span>
            <div className="p-2 bg-[#063C32]/8 text-[#063C32] rounded-xl">
              <Coffee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#031F1A]">
            <AnimatedCounter value={dashboard?.remainingTeaBalance || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 mt-0.5 block">Prepaid cups ready</span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Total Consumed</span>
            <div className="p-2 bg-[#0F6A59]/10 text-[#0F6A59] rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#031F1A]">
            <AnimatedCounter value={dashboard?.totalCupsConsumed || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 mt-0.5 block">Cups redeemed</span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Validity</span>
            <div className="p-2 bg-[#D6B46A]/20 text-[#9D7B36] rounded-xl">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-[#031F1A] truncate">
            {activeSub ? `${activeSub.daysRemaining} Days` : 'No Pass'}
          </div>
          <span className="text-[11px] text-[#141917]/55 mt-0.5 block">
            {activeSub ? `Expires ${activeSub.expiryDate}` : 'Subscribe to activate'}
          </span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Est. Savings</span>
            <div className="p-2 bg-[#D6B46A]/20 text-[#9D7B36] rounded-xl">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0F6A59] break-words">
            <AnimatedCounter value={90} prefix="₹" suffix="/mo" />
          </div>
          <span className="text-[11px] text-[#141917]/55 mt-0.5 block">vs individual cups</span>
        </div>
      </div>

      {/* Activity + Recommended Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
        <div className="lg:col-span-7 saas-panel rounded-3xl p-5 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#063C32]/8 text-[#063C32]">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-[#031F1A] text-base">Recent Tea Redemptions</h3>
            </div>
            <Link to="/customer/history" className="text-xs text-[#063C32] font-bold hover:underline inline-flex items-center gap-1">
              View All <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentRedemptions.length === 0 ? (
            <div className="py-12 text-center text-[#141917]/40">
              <Coffee className="w-10 h-10 mx-auto mb-2 opacity-40" />
              <p className="text-xs font-semibold">No redemptions recorded yet.</p>
              <p className="text-[11px] mt-1">Flash your QR at your tea stall to pour your first cup.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#063C32]/10 text-[#063C32]/50 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3">Date & Time</th>
                    <th className="py-3 px-3">Tea Stall</th>
                    <th className="py-3 px-3 text-center">Cups</th>
                    <th className="py-3 px-3">Method</th>
                    <th className="py-3 px-3 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#063C32]/6">
                  {recentRedemptions.map((rdm) => (
                    <tr key={rdm.id} className="hover:bg-[#F5F0E6]/60 transition">
                      <td className="py-3.5 px-3 whitespace-nowrap text-[#141917]/65 font-mono-num">
                        {new Date(rdm.redeemedAt).toLocaleString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-[#031F1A]">{rdm.stallName}</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#063C32]/8 text-[#063C32] font-bold text-[11px]">
                          −{rdm.cupsRedeemed} cup
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#D6B46A]/18 text-[#634812] uppercase">
                          {rdm.redemptionMethod === 'QR_SCAN' ? 'QR Scan' : 'Pass ID'}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono-num font-bold text-[#063C32]">
                        {rdm.creditsAfter} left
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 saas-panel rounded-3xl p-5 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#D6B46A]/20 text-[#9D7B36]">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-[#031F1A] text-base">Recommended Passes</h3>
            </div>
            <Link to="/customer/plans" className="text-xs text-[#063C32] font-bold hover:underline">
              Compare All
            </Link>
          </div>

          <div className="space-y-3">
            {recommendedPlans.map((plan) => (
              <div
                key={plan.id}
                className="p-4 rounded-2xl border border-[#063C32]/10 hover:border-[#D6B46A] transition-all bg-[#FAF7F0] flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-extrabold text-[#031F1A] text-sm truncate">{plan.name}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-[#063C32] text-[#F0DFB0] rounded-full">
                      {plan.savingsPercentage}% OFF
                    </span>
                  </div>
                  <p className="text-xs text-[#141917]/55 mt-0.5 truncate">{plan.stallName} • {plan.stallCity}</p>
                  <p className="text-[11px] text-[#063C32]/80 font-medium mt-1">
                    {plan.totalCups} cups ({plan.dailyLimit}/day) • {plan.validityDays}d
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <div className="flex items-baseline justify-end gap-1.5">
                    <span className="font-mono-num text-lg font-extrabold text-[#063C32]">₹{plan.discountedPrice}</span>
                    <span className="font-mono-num text-[11px] text-[#141917]/38 line-through">₹{plan.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => setSelectedPlanForCheckout(plan)}
                    className="mt-1.5 px-3.5 py-1.5 rounded-full bg-[#063C32] text-[#F5F0E6] text-[11px] font-bold hover:bg-[#0A4E41] transition cursor-pointer"
                  >
                    Buy Pass
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <RazorpayCheckoutModal
        plan={selectedPlanForCheckout}
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
        onSuccess={fetchDashboard}
      />
    </div>
  );
};
