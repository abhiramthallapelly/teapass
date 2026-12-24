import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { QrScannerModal } from '../../components/owner/QrScannerModal';
import { PlanFormModal } from '../../components/owner/PlanFormModal';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import {
  Coffee,
  QrCode,
  Users,
  TrendingUp,
  DollarSign,
  Clock,
  Plus,
} from 'lucide-react';

export const OwnerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get('/owner/dashboard');
      setDashboard(res.data);
    } catch (err) {
      console.error('Failed to load owner dashboard:', err);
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
        <div className="h-9 bg-[#063C32]/10 rounded-xl w-1/3" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 bg-white rounded-3xl border border-[#063C32]/8" />
          ))}
        </div>
      </div>
    );
  }

  const stall = dashboard?.stall;
  const recentRedemptions = dashboard?.recentRedemptions || [];
  const activeCustomers = dashboard?.activeCustomers || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header Banner */}
      <div
        className="rounded-[32px] p-6 sm:p-8 text-[#F5F0E6] border border-[#D6B46A]/35 shadow-xl flex flex-wrap items-center justify-between gap-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(125deg, #08463B 0%, #063C32 45%, #031F1A 100%)' }}
      >
        <div className="grain-overlay absolute inset-0" />
        <div className="relative z-10 space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Stall Owner POS Terminal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {stall ? stall.name : 'Tea Stall Partner Portal'}
          </h1>
          {stall && (
            <p className="text-xs text-[#F5F0E6]/70">
              {stall.address}, {stall.city} • ₹{stall.teaPrice}/cup • Status:{' '}
              <span className={`font-bold ${stall.status === 'APPROVED' ? 'text-emerald-300' : 'text-[#F0DFB0]'}`}>
                {stall.status}
              </span>
            </p>
          )}
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            onClick={() => setIsPlanModalOpen(true)}
            className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#D6B46A]/40 bg-white/10 hover:bg-white/18 text-[#F5F0E6] text-xs font-bold transition cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#D6B46A]" />
            <span>New Plan</span>
          </button>

          <button
            onClick={() => setIsScannerOpen(true)}
            className="flex-1 sm:flex-initial justify-center inline-flex items-center gap-2 px-5 sm:px-6 py-3.5 rounded-full font-extrabold text-xs sm:text-sm text-[#031F1A] shadow-[0_14px_34px_-10px_rgba(214,180,106,0.7)] hover:scale-[1.03] transition cursor-pointer whitespace-nowrap"
            style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
          >
            <QrCode className="w-4 h-4 shrink-0" />
            <span>Launch QR Scanner</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Today’s Redemptions</span>
            <div className="p-2 bg-[#063C32]/8 text-[#063C32] rounded-xl">
              <Coffee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#031F1A]">
            <AnimatedCounter value={dashboard?.todayRedeemedCups || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">Cups served today</span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Today’s Est. Value</span>
            <div className="p-2 bg-[#D6B46A]/20 text-[#9D7B36] rounded-xl">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-[#063C32] break-words">
            <AnimatedCounter value={dashboard?.todayEstimatedRevenue || 0} prefix="₹" decimals={2} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">Cups × ₹{stall?.teaPrice || 15}</span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Active Subscribers</span>
            <div className="p-2 bg-[#0F6A59]/12 text-[#0F6A59] rounded-xl">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-[#0F6A59]">
            <AnimatedCounter value={dashboard?.activeSubscriptions || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">
            Total members: {dashboard?.totalSubscribers || 0}
          </span>
        </div>

        <div className="saas-panel p-5 rounded-3xl border-[#D6B46A]/35">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Monthly Revenue</span>
            <div className="p-2 bg-[#063C32] text-[#D6B46A] rounded-xl">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-[#031F1A] break-words">
            <AnimatedCounter value={dashboard?.monthlyRevenue || 0} prefix="₹" decimals={2} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">Upfront capital</span>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
        <div className="lg:col-span-7 saas-panel rounded-3xl p-5 sm:p-6 space-y-4 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-[#063C32]/8 text-[#063C32]">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-[#031F1A] text-base">Live Redemption Log</h3>
            </div>
            <button
              onClick={() => setIsScannerOpen(true)}
              className="text-xs font-bold text-[#0F6A59] hover:underline cursor-pointer"
            >
              + Quick Redeem
            </button>
          </div>

          {recentRedemptions.length === 0 ? (
            <div className="py-12 text-center text-[#141917]/40">
              <Coffee className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-xs font-semibold">No redemptions recorded today yet.</p>
              <button
                onClick={() => setIsScannerOpen(true)}
                className="mt-3 text-xs font-bold text-[#063C32] underline cursor-pointer"
              >
                Open QR Scanner
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#063C32]/10 text-[#063C32]/50 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-3">Time</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Pass ID</th>
                    <th className="py-3 px-3 text-center">Cups</th>
                    <th className="py-3 px-3 text-right">Remaining</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#063C32]/6">
                  {recentRedemptions.map((rdm) => (
                    <tr key={rdm.id} className="hover:bg-[#FAF7F0] transition">
                      <td className="py-3.5 px-3 text-[#141917]/60 font-mono-num">
                        {new Date(rdm.redeemedAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3.5 px-3 font-bold text-[#031F1A]">{rdm.customerName}</td>
                      <td className="py-3.5 px-3 font-mono text-[11px] text-[#141917]/55">{rdm.passCode}</td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#063C32]/8 text-[#063C32] font-bold text-[11px]">
                          −{rdm.cupsRedeemed}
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
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-[#031F1A] text-base">Active Subscribers</h3>
            </div>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#063C32]/8 text-[#063C32]">
              {activeCustomers.length} Active
            </span>
          </div>

          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {activeCustomers.length === 0 ? (
              <p className="text-xs text-[#141917]/40 py-8 text-center">No active subscribers yet.</p>
            ) : (
              activeCustomers.map((c) => (
                <div
                  key={c.id}
                  className="p-3.5 rounded-2xl border border-[#063C32]/10 bg-[#FAF7F0] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-bold text-[#031F1A] text-xs truncate">{c.customerName}</h4>
                    <p className="text-[11px] text-[#063C32]/70 font-mono truncate">{c.passCode} • {c.planName}</p>
                    <p className="text-[10px] text-[#141917]/45 mt-0.5">
                      Exp: {c.expiryDate} ({c.daysRemaining}d left)
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-extrabold text-[#063C32] block font-mono-num">
                      {c.remainingCredits}/{c.totalCredits}
                    </span>
                    <span className="text-[10px] text-[#141917]/45">cups left</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <QrScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onRedemptionSuccess={fetchDashboard}
      />

      <PlanFormModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        onSuccess={fetchDashboard}
      />
    </div>
  );
};
