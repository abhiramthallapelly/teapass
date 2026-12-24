import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { Store, MapPin, Clock } from 'lucide-react';

export const OwnerStallSettingsPage = () => {
  const { showToast } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    teaPrice: 15.0,
    imageUrl: '',
    openingTime: '06:30 AM',
    closingTime: '10:30 PM',
  });

  const fetchStall = async () => {
    try {
      setLoading(true);
      const res = await api.get('/owner/stall');
      const s = res.data;
      setFormData({
        name: s.name || '',
        tagline: s.tagline || '',
        description: s.description || '',
        address: s.address || '',
        city: s.city || '',
        state: s.state || '',
        pincode: s.pincode || '',
        teaPrice: s.teaPrice || 15.0,
        imageUrl: s.imageUrl || '',
        openingTime: s.openingTime || '06:30 AM',
        closingTime: s.closingTime || '10:30 PM',
      });
    } catch (err) {
      console.warn('No stall profile found yet or error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStall();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/owner/stalls', formData);
      showToast('Stall details updated successfully!', 'success');
      fetchStall();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update stall profile.';
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="h-72 bg-white rounded-3xl animate-pulse border border-[#063C32]/10" />
      </div>
    );
  }

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border border-[#063C32]/18 bg-[#FAF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#D6B46A]';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F6A59]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A]" />
          <span>Tea Stall Profile</span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#031F1A] tracking-tight mt-1">
          Stall <span className="font-display italic font-semibold text-[#063C32]">Configuration</span>
        </h1>
        <p className="text-xs text-[#141917]/60 mt-1">
          Keep your pricing, location, and operating hours accurate for nearby subscribers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="saas-panel rounded-[32px] p-6 sm:p-8 space-y-6">
        <div className="space-y-4">
          <h3 className="font-extrabold text-[#031F1A] text-sm flex items-center gap-2 border-b border-[#063C32]/10 pb-2.5">
            <Store className="w-4 h-4 text-[#A9863D]" />
            Basic Stall Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Stall Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Sharma Chai Point"
                className={inputClass}
              />
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Single Cup Price (₹) *</label>
              <input
                type="number"
                min="1"
                step="0.5"
                required
                value={formData.teaPrice}
                onChange={(e) => setFormData({ ...formData, teaPrice: parseFloat(e.target.value) || 0 })}
                className={`${inputClass} font-mono-num font-bold text-[#063C32]`}
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Tagline</label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              placeholder="e.g. Authentic Adrak & Elaichi Masala Chai Since 2012"
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">About Your Stall</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Share your signature spices, brewing craft, and history..."
              className={`${inputClass} text-xs`}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-extrabold text-[#031F1A] text-sm flex items-center gap-2 border-b border-[#063C32]/10 pb-2.5">
            <MapPin className="w-4 h-4 text-[#A9863D]" />
            Location & Address
          </h3>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Street Address *</label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">City *</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">State</label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">PIN Code</label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-extrabold text-[#031F1A] text-sm flex items-center gap-2 border-b border-[#063C32]/10 pb-2.5">
            <Clock className="w-4 h-4 text-[#A9863D]" />
            Operating Hours & Cover Image
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Opening Time</label>
              <input
                type="text"
                value={formData.openingTime}
                onChange={(e) => setFormData({ ...formData, openingTime: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Closing Time</label>
              <input
                type="text"
                value={formData.closingTime}
                onChange={(e) => setFormData({ ...formData, closingTime: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-[#063C32] block mb-1">Stall Photo URL</label>
            <input
              type="url"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#063C32]/10">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#063C32] hover:bg-[#0A4E41] text-[#F5F0E6] font-extrabold text-sm transition shadow-lg disabled:opacity-50 cursor-pointer"
          >
            {saving ? 'Saving Changes...' : 'Save Stall Details'}
          </button>
        </div>
      </form>
    </div>
  );
};
