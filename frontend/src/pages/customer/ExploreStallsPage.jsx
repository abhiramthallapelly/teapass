import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { RazorpayCheckoutModal } from '../../components/customer/RazorpayCheckoutModal';
import { TiltCard } from '../../components/ui/TiltCard';
import { Search, MapPin, Star, Coffee, Clock, ArrowRight, X } from 'lucide-react';

export const ExploreStallsPage = () => {
  const navigate = useNavigate();
  const [stalls, setStalls] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedStallDetail, setSelectedStallDetail] = useState(null);
  const [stallPlans, setStallPlans] = useState([]);
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);

  const fetchStalls = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCity) params.city = selectedCity;
      if (searchQuery) params.search = searchQuery;
      const res = await api.get('/customer/stalls', { params });
      setStalls(res.data);
    } catch (err) {
      console.error('Failed to load stalls:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    api.get('/customer/cities').then((res) => setCities(res.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchStalls, 250);
    return () => clearTimeout(timer);
  }, [selectedCity, searchQuery]);

  const openStallDetail = async (stall) => {
    setSelectedStallDetail(stall);
    try {
      const res = await api.get(`/plans/stall/${stall.id}`);
      setStallPlans(res.data);
    } catch (err) {
      console.error('Failed to fetch plans for stall:', err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#0F6A59]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A]" />
          <span>Verified Tea Stalls</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#031F1A] tracking-tight mt-1">
          Discover Your <span className="font-display italic font-semibold text-[#063C32]">Chai Spot</span>
        </h1>
        <p className="text-sm text-[#141917]/65 max-w-xl mt-1">
          Compare local tea stalls offering monthly prepaid subscriptions with guaranteed daily savings.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#063C32]/40 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by stall name or street..."
            className="w-full pl-11 pr-4 py-3 rounded-full border border-[#063C32]/15 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#D6B46A] shadow-xs"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedCity('')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
              selectedCity === ''
                ? 'bg-[#063C32] text-[#F0DFB0] shadow-xs'
                : 'bg-white border border-[#063C32]/15 text-[#063C32]/75 hover:border-[#063C32]/40'
            }`}
          >
            All Cities
          </button>
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCity === city
                  ? 'bg-[#063C32] text-[#F0DFB0] shadow-xs'
                  : 'bg-white border border-[#063C32]/15 text-[#063C32]/75 hover:border-[#063C32]/40'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Stalls Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-3xl h-80 animate-pulse border border-[#063C32]/8" />
          ))}
        </div>
      ) : stalls.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#063C32]/10 max-w-md mx-auto">
          <Coffee className="w-12 h-12 text-[#063C32]/25 mx-auto mb-3" />
          <h3 className="font-extrabold text-[#031F1A] text-base">No tea stalls found</h3>
          <p className="text-xs text-[#141917]/55 mt-1">Try clearing your search query or choosing another city.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCity('');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-[#063C32] text-[#F5F0E6] text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {stalls.map((stall) => (
            <TiltCard
              key={stall.id}
              maxTilt={6}
              onClick={() => openStallDetail(stall)}
              className="saas-panel rounded-3xl overflow-hidden hover:border-[#D6B46A]/65 transition-all cursor-pointer flex flex-col group"
            >
              <div className="relative h-48 bg-[#031F1A] overflow-hidden">
                <img
                  src={stall.imageUrl}
                  alt={stall.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031F1A]/80 via-transparent to-transparent" />
                <div className="absolute top-3.5 right-3.5 px-3 py-1 bg-[#031F1A]/85 backdrop-blur-md border border-[#D6B46A]/45 rounded-full text-xs font-mono-num font-bold text-[#F0DFB0]">
                  ₹{stall.teaPrice} / cup
                </div>
                <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 bg-white/95 rounded-full text-[#031F1A] text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{stall.ratingAvg}</span>
                  <span className="text-[#141917]/50 font-normal">({stall.totalReviews})</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-extrabold text-[#031F1A] text-lg group-hover:text-[#063C32] transition-colors">
                    {stall.name}
                  </h3>
                  <p className="text-xs text-[#0F6A59] font-semibold mt-0.5 line-clamp-1">{stall.tagline}</p>
                  <div className="mt-3 space-y-1.5 text-xs text-[#141917]/60">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#A9863D] shrink-0" />
                      <span className="truncate">{stall.address}, {stall.city}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#A9863D] shrink-0" />
                      <span>{stall.openingTime} – {stall.closingTime}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#063C32]/8 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#063C32] inline-flex items-center gap-1">
                    View Subscription Plans <ArrowRight className="w-3.5 h-3.5 text-[#A9863D]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#141917]/40">Monthly</span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      )}

      {/* Stall Detail Modal */}
      {selectedStallDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#021511]/80 backdrop-blur-md">
          <div className="bg-[#FAF7F0] rounded-[28px] sm:rounded-[32px] max-w-2xl w-full shadow-2xl border border-[#D6B46A]/40 overflow-hidden relative max-h-[92dvh] flex flex-col">
            <div className="relative h-48 bg-[#031F1A] shrink-0">
              <img
                src={selectedStallDetail.imageUrl}
                alt={selectedStallDetail.name}
                className="w-full h-full object-cover opacity-55"
              />
              <button
                onClick={() => setSelectedStallDetail(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 text-white hover:bg-black/80 rounded-full transition z-10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-[#F5F0E6]">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6B46A]">
                  {selectedStallDetail.city} • ₹{selectedStallDetail.teaPrice} / Cup
                </span>
                <h2 className="text-2xl font-extrabold mt-0.5">{selectedStallDetail.name}</h2>
                <p className="text-xs text-[#F5F0E6]/75">{selectedStallDetail.address}</p>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              <div>
                <h4 className="text-[10px] font-bold text-[#063C32]/60 uppercase tracking-[0.2em] mb-1">About This Stall</h4>
                <p className="text-xs text-[#141917]/75 leading-relaxed">{selectedStallDetail.description}</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-extrabold text-[#031F1A]">Available Subscription Passes</h4>
                  <span className="text-xs text-[#141917]/55">30-day digital pass</span>
                </div>

                {stallPlans.length === 0 ? (
                  <p className="text-xs text-[#141917]/50">No active plans published yet for this stall.</p>
                ) : (
                  <div className="space-y-3">
                    {stallPlans.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-2xl border border-[#063C32]/12 hover:border-[#D6B46A] transition-all bg-white flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h5 className="font-extrabold text-[#031F1A] text-sm">{p.name}</h5>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#063C32] text-[#F0DFB0]">
                              Save ₹{p.savingsAmount} ({p.savingsPercentage}% OFF)
                            </span>
                          </div>
                          <p className="text-xs text-[#141917]/65">{p.description}</p>
                          <div className="text-[11px] text-[#063C32]/75 font-medium flex flex-wrap items-center gap-2 pt-1">
                            <span>{p.totalCups} Cups Monthly</span>
                            <span>•</span>
                            <span>Max {p.dailyLimit}/day</span>
                            <span>•</span>
                            <span>{p.validityDays} Days</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="flex items-baseline justify-end gap-1.5">
                            <span className="font-mono-num text-xl font-extrabold text-[#063C32]">₹{p.discountedPrice}</span>
                            <span className="font-mono-num text-xs text-[#141917]/38 line-through">₹{p.originalPrice}</span>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedPlanForCheckout(p);
                              setSelectedStallDetail(null);
                            }}
                            className="mt-2 px-4 py-2 rounded-full bg-[#063C32] text-[#F5F0E6] text-xs font-bold hover:bg-[#0A4E41] transition shadow-md cursor-pointer"
                          >
                            Select Plan
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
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
