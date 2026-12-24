import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { X, Layers } from 'lucide-react';

export const PlanFormModal = ({ isOpen, onClose, plan, onSuccess }) => {
  const { showToast } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    totalCups: 30,
    dailyLimit: 1,
    validityDays: 30,
    originalPrice: 450,
    discountedPrice: 420,
    active: true,
  });

  useEffect(() => {
    if (plan) {
      setFormData({
        name: plan.name || '',
        description: plan.description || '',
        totalCups: plan.totalCups || 30,
        dailyLimit: plan.dailyLimit || 1,
        validityDays: plan.validityDays || 30,
        originalPrice: plan.originalPrice || 450,
        discountedPrice: plan.discountedPrice || 420,
        active: plan.active ?? true,
      });
    } else {
      setFormData({
        name: 'Basic Daily Saver',
        description: '1 hot cup of authentic masala chai daily for a whole month.',
        totalCups: 30,
        dailyLimit: 1,
        validityDays: 30,
        originalPrice: 450,
        discountedPrice: 420,
        active: true,
      });
    }
  }, [plan, isOpen]);

  if (!isOpen) return null;

  const savings = Math.max(0, formData.originalPrice - formData.discountedPrice);
  const percentage = formData.originalPrice > 0 ? Math.round((savings / formData.originalPrice) * 100) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (plan && plan.id) {
        await api.put(`/owner/plans/${plan.id}`, formData);
        showToast('Plan updated successfully!', 'success');
      } else {
        await api.post('/owner/plans', formData);
        showToast('New subscription plan created!', 'success');
      }
      onSuccess();
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save plan.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/80 backdrop-blur-md">
      <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] max-w-lg w-full max-h-[92dvh] flex flex-col shadow-2xl border border-[#D6B46A]/40 overflow-hidden">
        <div className="p-5 bg-[#031F1A] text-[#F5F0E6] flex items-center justify-between border-b border-[#D6B46A]/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#D6B46A]/15 text-[#D6B46A]">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-base">{plan ? 'Edit Subscription Plan' : 'Create Custom TeaPass Plan'}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-[#F5F0E6]/65 hover:text-white rounded-full cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Plan Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#063C32]/18 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
            />
          </div>

          <div>
            <label className="font-bold text-[#063C32] block mb-1 uppercase tracking-wider text-[10px]">Description</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#063C32]/18 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#D6B46A]"
            />
          </div>

          <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-[#063C32] block mb-1 text-[10px] uppercase tracking-wider">Total Cups</label>
              <input
                type="number"
                min="1"
                required
                value={formData.totalCups}
                onChange={(e) => setFormData({ ...formData, totalCups: parseInt(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-xl border border-[#063C32]/18 bg-white text-sm font-mono-num font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-[#063C32] block mb-1 text-[10px] uppercase tracking-wider">Daily Limit</label>
              <input
                type="number"
                min="1"
                required
                value={formData.dailyLimit}
                onChange={(e) => setFormData({ ...formData, dailyLimit: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 rounded-xl border border-[#063C32]/18 bg-white text-sm font-mono-num font-bold"
              />
            </div>
            <div>
              <label className="font-bold text-[#063C32] block mb-1 text-[10px] uppercase tracking-wider">Validity (d)</label>
              <input
                type="number"
                min="1"
                required
                value={formData.validityDays}
                onChange={(e) => setFormData({ ...formData, validityDays: parseInt(e.target.value) || 30 })}
                className="w-full px-3 py-2 rounded-xl border border-[#063C32]/18 bg-white text-sm font-mono-num font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#141917]/65 block mb-1 text-[10px] uppercase tracking-wider">Regular Total (₹)</label>
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-xl border border-[#063C32]/18 bg-white text-sm font-mono-num font-semibold"
              />
            </div>
            <div>
              <label className="font-bold text-[#063C32] block mb-1 text-[10px] uppercase tracking-wider">Pass Price (₹)</label>
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={formData.discountedPrice}
                onChange={(e) => setFormData({ ...formData, discountedPrice: parseFloat(e.target.value) || 0 })}
                className="w-full px-3 py-2 rounded-xl border border-[#D6B46A] bg-[#D6B46A]/12 text-sm font-mono-num font-extrabold text-[#063C32]"
              />
            </div>
          </div>

          <div className="p-3.5 bg-[#063C32]/8 rounded-xl border border-[#063C32]/15 flex items-center justify-between text-xs text-[#063C32] font-bold">
            <span>Customer Monthly Savings</span>
            <span className="font-mono-num">₹{savings} ({percentage}% OFF)</span>
          </div>

          <label className="flex items-center gap-2.5 pt-1 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.active}
              onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
              className="w-4 h-4 accent-[#063C32]"
            />
            <span className="font-bold text-[#031F1A]">Active & Available for Customer Purchase</span>
          </label>

          <div className="pt-3 flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg disabled:opacity-50 cursor-pointer"
            >
              {loading ? 'Saving...' : plan ? 'Update Plan' : 'Publish Plan'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-5 rounded-xl border border-[#063C32]/20 text-[#063C32] font-bold hover:bg-white cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
