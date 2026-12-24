import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Clock, Coffee, Layers } from 'lucide-react';

export const HistoryPage = () => {
  const [activeTab, setActiveTab] = useState('REDEMPTIONS');
  const [transactions, setTransactions] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [txRes, subRes] = await Promise.all([
          api.get('/customer/transactions'),
          api.get('/customer/subscriptions'),
        ]);
        setTransactions(txRes.data);
        setSubscriptions(subRes.data);
      } catch (err) {
        console.error('Failed to load history:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F6A59]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A]" />
          <span>Audit Trail</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#031F1A] tracking-tight mt-1">
          Activity & <span className="font-display italic font-semibold text-[#063C32]">Pass History</span>
        </h1>
        <p className="text-xs text-[#141917]/60 mt-1">
          Timestamped record of every cup redeemed and subscription purchased.
        </p>
      </div>

      {/* Tab pills */}
      <div className="flex flex-wrap p-1 rounded-2xl bg-[#063C32]/8 border border-[#063C32]/12 gap-1 w-full sm:w-fit">
        <button
          onClick={() => setActiveTab('REDEMPTIONS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'REDEMPTIONS'
              ? 'bg-[#063C32] text-[#F0DFB0] shadow-sm'
              : 'text-[#063C32]/70 hover:text-[#031F1A]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          Redemptions ({transactions.length})
        </button>
        <button
          onClick={() => setActiveTab('SUBSCRIPTIONS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
            activeTab === 'SUBSCRIPTIONS'
              ? 'bg-[#063C32] text-[#F0DFB0] shadow-sm'
              : 'text-[#063C32]/70 hover:text-[#031F1A]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          Subscriptions ({subscriptions.length})
        </button>
      </div>

      {activeTab === 'REDEMPTIONS' && (
        <div className="saas-panel rounded-3xl overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-[#141917]/45 text-xs">Loading redemptions...</div>
          ) : transactions.length === 0 ? (
            <div className="p-12 text-center text-[#141917]/40">
              <Coffee className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-bold">No redemption transactions found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAF7F0] border-b border-[#063C32]/10 text-[#063C32]/55 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-5">Txn Reference</th>
                    <th className="py-3.5 px-4">Date & Time</th>
                    <th className="py-3.5 px-4">Tea Stall</th>
                    <th className="py-3.5 px-4">Pass ID</th>
                    <th className="py-3.5 px-4 text-center">Cups</th>
                    <th className="py-3.5 px-4">Method</th>
                    <th className="py-3.5 px-5 text-right">Balance Change</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#063C32]/6">
                  {transactions.map((t) => (
                    <tr key={t.id} className="hover:bg-[#FAF7F0]/70 transition">
                      <td className="py-3.5 px-5 font-mono text-[11px] font-bold text-[#031F1A]">{t.transactionRef}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-[#141917]/65 font-mono-num">
                        {new Date(t.redeemedAt).toLocaleString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#031F1A]">{t.stallName}</td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#141917]/55">{t.passCode}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#063C32]/8 text-[#063C32] font-bold text-[11px]">
                          −{t.cupsRedeemed} cup
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2 py-0.5 rounded-md bg-[#D6B46A]/18 text-[#634812] text-[10px] uppercase font-bold">
                          {t.redemptionMethod === 'QR_SCAN' ? 'QR Code' : 'Manual ID'}
                        </span>
                      </td>
                      <td className="py-3.5 px-5 text-right font-mono-num text-[#141917]/60">
                        {t.creditsBefore} → <span className="font-bold text-[#063C32]">{t.creditsAfter} left</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'SUBSCRIPTIONS' && (
        <div className="saas-panel rounded-3xl overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-[#141917]/45 text-xs">Loading subscriptions...</div>
          ) : subscriptions.length === 0 ? (
            <div className="p-12 text-center text-[#141917]/40">
              <Layers className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm font-bold">No subscription passes purchased yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#FAF7F0] border-b border-[#063C32]/10 text-[#063C32]/55 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-5">Pass ID</th>
                    <th className="py-3.5 px-4">Plan Name</th>
                    <th className="py-3.5 px-4">Tea Stall</th>
                    <th className="py-3.5 px-4">Validity Period</th>
                    <th className="py-3.5 px-4 text-center">Credits (Used/Total)</th>
                    <th className="py-3.5 px-5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#063C32]/6">
                  {subscriptions.map((s) => (
                    <tr key={s.id} className="hover:bg-[#FAF7F0]/70 transition">
                      <td className="py-3.5 px-5 font-mono font-bold text-[#031F1A]">{s.passCode}</td>
                      <td className="py-3.5 px-4 font-bold text-[#063C32]">{s.planName}</td>
                      <td className="py-3.5 px-4 text-[#141917]/70">{s.stallName} ({s.stallCity})</td>
                      <td className="py-3.5 px-4 font-mono-num text-[11px] text-[#141917]/60 whitespace-nowrap">
                        {s.startDate} → {s.expiryDate}
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono-num">
                        <span className="font-bold text-[#063C32]">{s.usedCredits}</span> / {s.totalCredits}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            s.status === 'ACTIVE'
                              ? 'bg-[#063C32] text-[#F0DFB0]'
                              : s.status === 'EXPIRED'
                              ? 'bg-[#D6B46A]/25 text-[#634812]'
                              : 'bg-stone-200 text-stone-700'
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
