import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { PlanFormModal } from '../../components/owner/PlanFormModal';
import { Layers, Plus, Edit2, CheckCircle, XCircle } from 'lucide-react';

export const OwnerPlansPage = () => {
  const { showToast } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlanForEdit, setSelectedPlanForEdit] = useState(null);
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const res = await api.get('/owner/plans');
      setPlans(res.data);
    } catch (err) {
      console.error('Failed to load owner plans:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleToggle = async (planId) => {
    try {
      await api.patch(`/owner/plans/${planId}/toggle`);
      showToast('Plan status updated!', 'success');
      fetchPlans();
    } catch {
      showToast('Failed to update plan status.', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F6A59]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A]" />
            <span>Subscription Builder</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#031F1A] tracking-tight mt-1">
            Manage <span className="font-display italic font-semibold text-[#063C32]">Monthly Passes</span>
          </h1>
          <p className="text-xs text-[#141917]/60 mt-1">
            Configure daily quotas, validity windows, and subscriber savings.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedPlanForEdit(null);
            setIsPlanModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-xs transition shadow-lg cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#D6B46A]" />
          <span>Create New Plan</span>
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 rounded-3xl bg-white border border-[#063C32]/10 animate-pulse" />
          ))}
        </div>
      ) : plans.length === 0 ? (
        <div className="saas-panel rounded-3xl p-12 text-center max-w-md mx-auto">
          <Layers className="w-12 h-12 text-[#063C32]/25 mx-auto mb-3" />
          <h3 className="font-extrabold text-[#031F1A] text-base">No plans created yet</h3>
          <p className="text-xs text-[#141917]/55 mt-1 mb-5">
            Publish your first monthly chai subscription to attract recurring members.
          </p>
          <button
            onClick={() => {
              setSelectedPlanForEdit(null);
              setIsPlanModalOpen(true);
            }}
            className="px-5 py-2.5 rounded-full bg-[#063C32] text-[#F5F0E6] text-xs font-bold cursor-pointer"
          >
            Create Plan
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`saas-panel rounded-3xl p-6 flex flex-col justify-between transition ${
                p.active ? 'hover:border-[#D6B46A]/70' : 'opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      p.active
                        ? 'bg-[#063C32] text-[#F0DFB0]'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {p.active ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {p.active ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-[10px] font-bold text-[#063C32] bg-[#D6B46A]/22 border border-[#D6B46A]/45 px-2.5 py-0.5 rounded-full">
                    Save {p.savingsPercentage}%
                  </span>
                </div>

                <h3 className="font-extrabold text-[#031F1A] text-lg">{p.name}</h3>
                <p className="text-xs text-[#141917]/60 mt-1 min-h-[34px]">{p.description}</p>

                <div className="mt-4 p-4 rounded-2xl bg-[#FAF7F0] border border-[#063C32]/10 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#063C32]/55 block">Pass Price</span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono-num text-2xl font-extrabold text-[#063C32]">₹{p.discountedPrice}</span>
                      <span className="font-mono-num text-xs text-[#141917]/38 line-through">₹{p.originalPrice}</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0F6A59]">Save ₹{p.savingsAmount}</span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-[#141917]/65">
                  <div className="flex justify-between">
                    <span>Monthly Quota</span>
                    <strong className="text-[#031F1A]">{p.totalCups} Cups</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Daily Limit</span>
                    <strong className="text-[#031F1A]">{p.dailyLimit} Cup(s)/Day</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Validity</span>
                    <strong className="text-[#031F1A]">{p.validityDays} Days</strong>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#063C32]/8 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleToggle(p.id)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full border transition cursor-pointer ${
                    p.active
                      ? 'border-[#063C32]/20 text-[#141917]/70 hover:bg-[#FAF7F0]'
                      : 'border-[#063C32] text-[#063C32] bg-[#063C32]/6'
                  }`}
                >
                  {p.active ? 'Deactivate' : 'Activate'}
                </button>

                <button
                  onClick={() => {
                    setSelectedPlanForEdit(p);
                    setIsPlanModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#063C32] text-[#F5F0E6] hover:bg-[#0A4E41] transition cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5 text-[#D6B46A]" />
                  Edit Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <PlanFormModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        plan={selectedPlanForEdit}
        onSuccess={fetchPlans}
      />
    </div>
  );
};
