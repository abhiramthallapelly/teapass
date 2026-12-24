import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Coffee } from 'lucide-react';

export const MobileActivityScreen = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const res = await api.get('/customer/transactions');
        setTransactions(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="p-4 space-y-4 pb-6">
      <div>
        <h3 className="font-extrabold text-[#031F1A] text-base">Tea Consumption Log</h3>
        <p className="text-xs text-[#141917]/55">Every cup redeemed on your TeaPass</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-20 bg-white rounded-2xl animate-pulse border border-[#063C32]/10" />
          ))}
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-12 text-[#141917]/40 space-y-2">
          <Coffee className="w-10 h-10 mx-auto opacity-30" />
          <p className="text-xs font-semibold">No redemptions recorded yet.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {transactions.map((t) => (
            <div
              key={t.id}
              className="bg-white p-3.5 rounded-2xl border border-[#063C32]/10 shadow-xs flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#063C32]/8 text-[#063C32] flex items-center justify-center shrink-0">
                  <Coffee className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-[#031F1A] text-xs truncate">{t.stallName}</h4>
                  <p className="text-[10px] text-[#141917]/50">
                    {new Date(t.redeemedAt).toLocaleString('en-IN', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <span className="text-[9px] font-mono text-[#063C32]/45 block truncate">{t.transactionRef}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-flex px-2 py-0.5 rounded-full bg-[#063C32] text-[#F0DFB0] font-bold text-[10px]">
                  −{t.cupsRedeemed} Cup
                </span>
                <span className="text-[10px] text-[#141917]/55 block mt-0.5 font-mono-num">
                  {t.creditsAfter} left
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
