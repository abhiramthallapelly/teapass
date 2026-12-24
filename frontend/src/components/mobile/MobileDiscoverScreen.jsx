import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Search, Star, Coffee, Navigation, ChevronRight } from 'lucide-react';

export const MobileDiscoverScreen = ({ onSelectStall }) => {
  const [stalls, setStalls] = useState([]);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/customer/cities').then((res) => setCities(res.data)).catch(console.error);
  }, []);

  useEffect(() => {
    const fetchStalls = async () => {
      setLoading(true);
      try {
        const params = {};
        if (city) params.city = city;
        if (search) params.search = search;
        const res = await api.get('/customer/stalls', { params });
        setStalls(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    const timer = setTimeout(fetchStalls, 200);
    return () => clearTimeout(timer);
  }, [city, search]);

  const distances = ['250m', '480m', '850m', '1.2km', '1.8km'];

  return (
    <div className="p-4 space-y-4 pb-6">
      <div className="relative">
        <Search className="w-4 h-4 text-[#063C32]/40 absolute left-3.5 top-3" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search nearby tea stalls..."
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#063C32]/15 text-xs focus:outline-none focus:ring-2 focus:ring-[#D6B46A] shadow-xs"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setCity('')}
          className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
            city === '' ? 'bg-[#063C32] text-[#F0DFB0]' : 'bg-white border border-[#063C32]/12 text-[#063C32]/75'
          }`}
        >
          All Cities
        </button>
        {cities.map((c) => (
          <button
            key={c}
            onClick={() => setCity(c)}
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
              city === c ? 'bg-[#063C32] text-[#F0DFB0]' : 'bg-white border border-[#063C32]/12 text-[#063C32]/75'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 bg-white rounded-3xl animate-pulse border border-[#063C32]/8" />
          ))}
        </div>
      ) : stalls.length === 0 ? (
        <div className="text-center py-12 text-[#141917]/40 space-y-2">
          <Coffee className="w-10 h-10 mx-auto opacity-30" />
          <p className="text-xs font-semibold">No tea stalls found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {stalls.map((s, idx) => (
            <div
              key={s.id}
              onClick={() => onSelectStall(s)}
              className="bg-white rounded-3xl p-3.5 border border-[#063C32]/10 shadow-xs hover:border-[#D6B46A] transition cursor-pointer flex gap-3.5 items-center group"
            >
              <div className="w-20 h-20 rounded-2xl bg-[#031F1A] overflow-hidden shrink-0 relative">
                <img src={s.imageUrl} alt={s.name} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-[#031F1A]/85 rounded-md text-[9px] font-mono font-bold text-[#F0DFB0]">
                  ₹{s.teaPrice}
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-[#031F1A] text-xs truncate">{s.name}</h4>
                  <div className="flex items-center gap-0.5 text-[11px] font-bold text-[#031F1A] shrink-0">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{s.ratingAvg}</span>
                  </div>
                </div>
                <p className="text-[11px] text-[#0F6A59] font-semibold truncate">{s.tagline}</p>
                <div className="flex items-center gap-2 text-[10px] text-[#141917]/55">
                  <span className="flex items-center gap-0.5 font-semibold text-[#063C32]">
                    <Navigation className="w-2.5 h-2.5 text-[#A9863D]" />
                    {distances[idx % distances.length]}
                  </span>
                  <span>•</span>
                  <span>{s.city}</span>
                </div>
              </div>

              <ChevronRight className="w-4 h-4 text-[#063C32]/35 shrink-0" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
