import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { AnimatedCounter } from '../../components/ui/AnimatedCounter';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Users,
  Store,
  DollarSign,
  Coffee,
  CheckCircle,
  Sparkles,
  Shield,
} from 'lucide-react';

export const AdminDashboard = () => {
  const { showToast } = useAuth();
  const [activeTab, setActiveTab] = useState('OVERVIEW');
  const [dashboard, setDashboard] = useState(null);
  const [stalls, setStalls] = useState([]);
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const [dashRes, stallsRes, usersRes, payRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/stalls'),
        api.get('/admin/users'),
        api.get('/admin/payments'),
      ]);
      setDashboard(dashRes.data);
      setStalls(stallsRes.data);
      setUsers(usersRes.data);
      setPayments(payRes.data);
    } catch (err) {
      console.error('Failed to load admin console:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleApproveStall = async (stallId, status) => {
    try {
      await api.put(`/admin/stalls/${stallId}/approval`, { status, remarks: 'Administrative Action' });
      showToast(`Stall status updated to ${status}!`, 'success');
      fetchDashboard();
    } catch {
      showToast('Failed to update stall status.', 'error');
    }
  };

  const handleToggleUser = async (userId) => {
    try {
      await api.patch(`/admin/users/${userId}/toggle-status`);
      showToast('User account status updated!', 'success');
      fetchDashboard();
    } catch {
      showToast('Failed to update user status.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Enterprise Header */}
      <div
        className="rounded-[32px] p-6 sm:p-8 text-[#F5F0E6] border border-[#D6B46A]/35 shadow-xl relative overflow-hidden"
        style={{ background: 'linear-gradient(130deg, #063C32 0%, #031F1A 60%, #021410 100%)' }}
      >
        <div className="grain-overlay absolute inset-0" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
              <Shield className="w-3.5 h-3.5" />
              <span>Super Admin Control Plane</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Platform <span className="font-display italic font-semibold gold-foil">Governance & Telemetry</span>
            </h1>
            <p className="text-xs text-[#F5F0E6]/65 max-w-xl">
              Oversee stall onboarding, subscriber growth, transaction ledger integrity, and platform-wide velocity.
            </p>
          </div>

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-xs font-bold text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {loading ? 'Syncing Ledger...' : 'All Systems Nominal'}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Tea Stalls</span>
            <div className="p-2 bg-[#063C32]/8 text-[#063C32] rounded-xl"><Store className="w-4 h-4" /></div>
          </div>
          <div className="text-3xl font-extrabold text-[#031F1A]">
            <AnimatedCounter value={dashboard?.totalTeaStalls || 0} />
          </div>
          <span className="text-[11px] text-[#0F6A59] font-bold mt-0.5 block">
            {dashboard?.approvedStalls || 0} Active • {dashboard?.pendingStallApprovals || 0} Pending
          </span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Total Customers</span>
            <div className="p-2 bg-[#0F6A59]/12 text-[#0F6A59] rounded-xl"><Users className="w-4 h-4" /></div>
          </div>
          <div className="text-3xl font-extrabold text-[#031F1A]">
            <AnimatedCounter value={dashboard?.totalCustomers || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">Registered tea lovers</span>
        </div>

        <div className="saas-panel p-5 rounded-3xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Active Passes</span>
            <div className="p-2 bg-[#D6B46A]/20 text-[#9D7B36] rounded-xl"><Coffee className="w-4 h-4" /></div>
          </div>
          <div className="text-3xl font-extrabold text-[#063C32]">
            <AnimatedCounter value={dashboard?.activeSubscriptions || 0} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">
            {dashboard?.totalRedemptions || 0} total redemptions
          </span>
        </div>

        <div className="saas-panel p-4 sm:p-5 rounded-3xl border-[#D6B46A]/40 min-w-0">
          <div className="flex items-center justify-between mb-3 gap-2">
            <span className="text-[10px] font-bold text-[#063C32]/55 uppercase tracking-[0.18em]">Gross Volume</span>
            <div className="p-2 bg-[#063C32] text-[#D6B46A] rounded-xl shrink-0"><DollarSign className="w-4 h-4" /></div>
          </div>
          <div className="text-xl sm:text-2xl xl:text-3xl font-extrabold text-[#031F1A] break-words">
            <AnimatedCounter value={dashboard?.totalPlatformRevenue || 0} prefix="₹" decimals={2} />
          </div>
          <span className="text-[11px] text-[#141917]/55 block mt-0.5">Subscription GMV</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap p-1 rounded-2xl bg-[#063C32]/8 border border-[#063C32]/12 gap-1 w-full sm:w-fit">
        {[
          { id: 'OVERVIEW', label: 'Analytics & Approvals', icon: Sparkles },
          { id: 'STALLS', label: `Tea Stalls (${stalls.length})`, icon: Store },
          { id: 'USERS', label: `Users (${users.length})`, icon: Users },
          { id: 'PAYMENTS', label: `Ledger (${payments.length})`, icon: DollarSign },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                active ? 'bg-[#063C32] text-[#F0DFB0] shadow-sm' : 'text-[#063C32]/70 hover:text-[#031F1A]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="space-y-7">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="saas-panel p-5 sm:p-6 rounded-3xl space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-[#031F1A] text-sm">7-Day Redemptions Trend</h3>
                  <p className="text-[11px] text-[#141917]/55">Daily cups dispensed across network</p>
                </div>
                <span className="text-[11px] font-bold text-[#063C32] bg-[#063C32]/8 px-2.5 py-1 rounded-full">
                  Live Telemetry
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dashboard?.analyticsTrend || []}>
                    <defs>
                      <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F6A59" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#0F6A59" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,60,50,0.08)" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#063C32' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#063C32' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#031F1A',
                        border: '1px solid rgba(214,180,106,0.4)',
                        borderRadius: 12,
                        color: '#F5F0E6',
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="redemptions"
                      stroke="#063C32"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#emeraldGrad)"
                      name="Cups Dispensed"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="saas-panel p-5 sm:p-6 rounded-3xl space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-extrabold text-[#031F1A] text-sm">Subscription Revenue Velocity</h3>
                  <p className="text-[11px] text-[#141917]/55">Gross daily pass sales</p>
                </div>
                <span className="text-[11px] font-bold text-[#634812] bg-[#D6B46A]/22 px-2.5 py-1 rounded-full">
                  INR (₹)
                </span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dashboard?.analyticsTrend || []}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(6,60,50,0.08)" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#063C32' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#063C32' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#031F1A',
                        border: '1px solid rgba(214,180,106,0.4)',
                        borderRadius: 12,
                        color: '#F5F0E6',
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="revenue" fill="#D6B46A" radius={[8, 8, 0, 0]} name="Pass Revenue (₹)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Pending Approvals */}
          <div className="saas-panel p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-[#D6B46A]/20 text-[#9D7B36]"><Store className="w-4 h-4" /></div>
                <h3 className="font-extrabold text-[#031F1A] text-base">Pending Tea Stall Approvals</h3>
              </div>
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-[#D6B46A]/22 text-[#634812]">
                {stalls.filter((s) => s.status === 'PENDING').length} Action Required
              </span>
            </div>

            {stalls.filter((s) => s.status === 'PENDING').length === 0 ? (
              <div className="py-8 text-center text-[#141917]/50 text-xs">
                <CheckCircle className="w-8 h-8 text-[#0F6A59] mx-auto mb-2" />
                All tea stall registrations have been reviewed and approved.
              </div>
            ) : (
              <div className="space-y-3">
                {stalls
                  .filter((s) => s.status === 'PENDING')
                  .map((stall) => (
                    <div
                      key={stall.id}
                      className="p-4 rounded-2xl border border-[#D6B46A]/45 bg-[#FAF7F0] flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-extrabold text-[#031F1A] text-sm">{stall.name}</h4>
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D6B46A]/25 text-[#634812] uppercase">
                            Pending
                          </span>
                        </div>
                        <p className="text-xs text-[#141917]/65">{stall.address}, {stall.city}</p>
                        <p className="text-[11px] text-[#141917]/50 wrap-anywhere">
                          Owner: {stall.ownerName} ({stall.ownerEmail}) • ₹{stall.teaPrice}/cup
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApproveStall(stall.id, 'APPROVED')}
                          className="px-4 py-2 rounded-full bg-[#063C32] hover:bg-[#0A4E41] text-[#F0DFB0] font-bold text-xs transition cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleApproveStall(stall.id, 'REJECTED')}
                          className="px-4 py-2 rounded-full border border-rose-300 text-rose-700 hover:bg-rose-50 font-bold text-xs transition cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* STALLS */}
      {activeTab === 'STALLS' && (
        <div className="saas-panel rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#FAF7F0] border-b border-[#063C32]/10 text-[#063C32]/55 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-5">Stall Name</th>
                  <th className="py-3.5 px-4">City</th>
                  <th className="py-3.5 px-4">Owner</th>
                  <th className="py-3.5 px-4">Price / Cup</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063C32]/6">
                {stalls.map((s) => (
                  <tr key={s.id} className="hover:bg-[#FAF7F0]/70 transition">
                    <td className="py-3.5 px-5 font-bold text-[#031F1A]">{s.name}</td>
                    <td className="py-3.5 px-4 text-[#141917]/65">{s.city}</td>
                    <td className="py-3.5 px-4 text-[#141917]/75">{s.ownerName} ({s.ownerEmail})</td>
                    <td className="py-3.5 px-4 font-mono-num font-bold text-[#063C32]">₹{s.teaPrice}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          s.status === 'APPROVED'
                            ? 'bg-[#063C32] text-[#F0DFB0]'
                            : s.status === 'PENDING'
                            ? 'bg-[#D6B46A]/25 text-[#634812]'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right space-x-2">
                      {s.status !== 'APPROVED' && (
                        <button
                          onClick={() => handleApproveStall(s.id, 'APPROVED')}
                          className="px-3 py-1 rounded-full bg-[#063C32] text-[#F0DFB0] font-bold text-[11px] cursor-pointer"
                        >
                          Approve
                        </button>
                      )}
                      {s.status !== 'SUSPENDED' && (
                        <button
                          onClick={() => handleApproveStall(s.id, 'SUSPENDED')}
                          className="px-3 py-1 rounded-full border border-[#063C32]/20 text-[#141917]/70 text-[11px] hover:bg-stone-100 font-bold cursor-pointer"
                        >
                          Suspend
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USERS */}
      {activeTab === 'USERS' && (
        <div className="saas-panel rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#FAF7F0] border-b border-[#063C32]/10 text-[#063C32]/55 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-5">Full Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063C32]/6">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#FAF7F0]/70 transition">
                    <td className="py-3.5 px-5 font-bold text-[#031F1A]">{u.fullName}</td>
                    <td className="py-3.5 px-4 text-[#141917]/65 font-mono text-[11px] wrap-anywhere">{u.email}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#063C32]/8 text-[#063C32] font-bold text-[10px] uppercase">
                        {u.role.replace('ROLE_', '')}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          u.active ? 'bg-[#063C32] text-[#F0DFB0]' : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {u.active ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => handleToggleUser(u.id)}
                        className={`px-3 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                          u.active
                            ? 'border border-rose-300 text-rose-700 hover:bg-rose-50'
                            : 'bg-[#063C32] text-[#F0DFB0]'
                        }`}
                      >
                        {u.active ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* PAYMENTS */}
      {activeTab === 'PAYMENTS' && (
        <div className="saas-panel rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#FAF7F0] border-b border-[#063C32]/10 text-[#063C32]/55 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3.5 px-5">Order ID</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Plan & Stall</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Method</th>
                  <th className="py-3.5 px-5 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#063C32]/6">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-[#FAF7F0]/70 transition">
                    <td className="py-3.5 px-5 font-mono text-[11px] text-[#031F1A] font-semibold">{p.razorpayOrderId}</td>
                    <td className="py-3.5 px-4 font-bold text-[#031F1A]">{p.customerName}</td>
                    <td className="py-3.5 px-4 text-[#141917]/70">
                      {p.planName} • <span className="text-[#141917]/45">{p.stallName}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono-num font-extrabold text-[#063C32]">₹{p.amount}</td>
                    <td className="py-3.5 px-4 font-mono text-[10px] text-[#141917]/55 uppercase">{p.paymentMethod}</td>
                    <td className="py-3.5 px-5 text-right">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          p.status === 'SUCCESS' ? 'bg-[#063C32] text-[#F0DFB0]' : 'bg-[#D6B46A]/25 text-[#634812]'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
