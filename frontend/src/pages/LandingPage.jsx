import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { StallOwnerSection } from '../components/landing/StallOwnerSection';
import { RazorpayCheckoutModal } from '../components/customer/RazorpayCheckoutModal';
import { TiltCard } from '../components/ui/TiltCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import {
  ArrowRight,
  Check,
  Sparkles,
  ShieldCheck,
  Clock,
  Coffee,
  MapPin,
  Star,
  Search,
  TrendingDown,
  ChevronDown,
  QrCode,
} from 'lucide-react';

const TeaPassHeroScene = lazy(() =>
  import('../components/three/TeaPassHeroScene').then((m) => ({ default: m.TeaPassHeroScene }))
);

// Metadata lookup used only to enrich public /api/plans stall previews (never overrides API prices)
const STALL_ENRICHMENT = {
  'Sharma Chai Point': {
    address: 'Shop 4, Hill Road, Bandra West',
    ratingAvg: 4.9,
    totalReviews: 84,
    teaPrice: 15,
    openingTime: '06:00 AM',
    closingTime: '11:00 PM',
    tagline: 'Authentic Adrak & Elaichi Masala Chai Since 2012',
    imageUrl: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=1000',
  },
  'Koramangala Tapri Express': {
    address: '80 Feet Road, 4th Block, Koramangala',
    ratingAvg: 4.7,
    totalReviews: 62,
    teaPrice: 15,
    openingTime: '06:30 AM',
    closingTime: '10:30 PM',
    tagline: 'Pure Fresh Milk Filter Tea & Ginger Kadak Chai',
    imageUrl: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&q=80&w=1000',
  },
  'Gupta Special Chai & Bun Maska': {
    address: 'Inner Circle, Block F, Connaught Place',
    ratingAvg: 4.8,
    totalReviews: 95,
    teaPrice: 20,
    openingTime: '07:00 AM',
    closingTime: '11:30 PM',
    tagline: 'Classic Desi Kulhad Chai in Connaught Place',
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1000',
  },
  'Verma Cyber Tapri Corner': {
    address: 'Opposite Cyber Towers, Hitech City',
    ratingAvg: 4.6,
    totalReviews: 28,
    teaPrice: 15,
    openingTime: '05:30 AM',
    closingTime: '12:00 AM',
    tagline: 'Midnight Tech Chai & Irani Chai',
    imageUrl: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=1000',
  },
};

const PREVIEW_PLANS_FALLBACK = [
  {
    id: 'preview-1',
    stallName: 'Sharma Chai Point',
    stallCity: 'Mumbai',
    name: 'Basic Daily Saver',
    description: '1 hot cup every morning for a full month. Effortless daily ritual.',
    totalCups: 30,
    dailyLimit: 1,
    validityDays: 30,
    originalPrice: 450,
    discountedPrice: 420,
    savingsAmount: 30,
    savingsPercentage: 7,
    isPreview: true,
  },
  {
    id: 'preview-2',
    stallName: 'Sharma Chai Point',
    stallCity: 'Mumbai',
    name: 'Office Regular',
    description: '2 cups daily — morning kick and evening recharge. Best value pass.',
    totalCups: 60,
    dailyLimit: 2,
    validityDays: 30,
    originalPrice: 900,
    discountedPrice: 810,
    savingsAmount: 90,
    savingsPercentage: 10,
    isPreview: true,
  },
  {
    id: 'preview-3',
    stallName: 'Sharma Chai Point',
    stallCity: 'Mumbai',
    name: 'Chai Lover',
    description: '3 cups daily allowance for dedicated chai enthusiasts & team sharing.',
    totalCups: 90,
    dailyLimit: 3,
    validityDays: 30,
    originalPrice: 1350,
    discountedPrice: 1170,
    savingsAmount: 180,
    savingsPercentage: 13,
    isPreview: true,
  },
];

const DEFAULT_IMG = 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=1000';

export const LandingPage = () => {
  const { isAuthenticated, role, showToast } = useAuth();
  const navigate = useNavigate();

  const [plans, setPlans] = useState([]);
  const [stalls, setStalls] = useState([]);
  const [loadingPlans, setLoadingPlans] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState(null);

  // Interactive Savings Calculator state
  const [cupsPerDay, setCupsPerDay] = useState(2);
  const cupPrice = 15;
  const regularMonthly = cupsPerDay * cupPrice * 30;
  const discountedCalc = cupsPerDay === 1 ? 420 : cupsPerDay === 2 ? 810 : 1170;
  const savingsCalc = regularMonthly - discountedCalc;
  const percentCalc = Math.round((savingsCalc / regularMonthly) * 100);

  // Load real plans from public endpoint /api/plans (and full stalls when logged in as customer)
  useEffect(() => {
    let active = true;
    const loadData = async () => {
      setLoadingPlans(true);
      try {
        const res = await api.get('/plans');
        if (!active) return;
        const apiPlans = Array.isArray(res.data) ? res.data : [];
        if (apiPlans.length > 0) {
          setPlans(apiPlans);
          setUsingFallback(false);

          // If customer is authenticated, also fetch full stall details from /api/customer/stalls
          if (isAuthenticated && role === 'ROLE_CUSTOMER') {
            try {
              const stallRes = await api.get('/customer/stalls');
              if (active && Array.isArray(stallRes.data) && stallRes.data.length > 0) {
                setStalls(stallRes.data);
                return;
              }
            } catch {
              // Fall back to stall aggregation from /api/plans
            }
          }

          // Derive unique stalls from live /api/plans
          const stallMap = new Map();
          apiPlans.forEach((p) => {
            if (!stallMap.has(p.stallId)) {
              const meta = STALL_ENRICHMENT[p.stallName] || {};
              stallMap.set(p.stallId, {
                id: p.stallId,
                name: p.stallName,
                city: p.stallCity,
                address: meta.address || p.stallCity,
                ratingAvg: meta.ratingAvg || 4.8,
                totalReviews: meta.totalReviews || 42,
                teaPrice: meta.teaPrice || Math.round(p.originalPrice / Math.max(p.totalCups, 1)),
                openingTime: meta.openingTime || '06:30 AM',
                closingTime: meta.closingTime || '10:30 PM',
                tagline: meta.tagline || 'Verified TeaPass Partner Stall',
                imageUrl: meta.imageUrl || DEFAULT_IMG,
                planCount: 1,
                planNames: [p.name],
              });
            } else {
              const existing = stallMap.get(p.stallId);
              existing.planCount += 1;
              if (existing.planNames.length < 3) existing.planNames.push(p.name);
            }
          });
          setStalls(Array.from(stallMap.values()));
        } else {
          setPlans(PREVIEW_PLANS_FALLBACK);
          setUsingFallback(true);
          setStalls(
            Object.entries(STALL_ENRICHMENT).slice(0, 3).map(([name, meta], idx) => ({
              id: `preview-stall-${idx}`,
              name,
              city: idx === 0 ? 'Mumbai' : idx === 1 ? 'Bangalore' : 'New Delhi',
              ...meta,
              planCount: idx === 0 ? 3 : idx === 1 ? 2 : 1,
              planNames: idx === 0 ? ['Basic Daily Saver', 'Office Regular', 'Chai Lover'] : ['Solo Chai Pass'],
            }))
          );
        }
      } catch {
        if (!active) return;
        setPlans(PREVIEW_PLANS_FALLBACK);
        setUsingFallback(true);
        setStalls(
          Object.entries(STALL_ENRICHMENT).slice(0, 3).map(([name, meta], idx) => ({
            id: `preview-stall-${idx}`,
            name,
            city: idx === 0 ? 'Mumbai' : idx === 1 ? 'Bangalore' : 'New Delhi',
            ...meta,
            planCount: idx === 0 ? 3 : idx === 1 ? 2 : 1,
            planNames: idx === 0 ? ['Basic Daily Saver', 'Office Regular', 'Chai Lover'] : ['Solo Chai Pass'],
          }))
        );
      } finally {
        if (active) setLoadingPlans(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [isAuthenticated, role]);

  // Featured 3 pricing cards (prioritize Basic Daily Saver, Office Regular, Chai Lover)
  const featuredPlans = useMemo(() => {
    const source = plans.length > 0 ? plans : PREVIEW_PLANS_FALLBACK;
    const pick = (keyword) => source.find((p) => p.name.toLowerCase().includes(keyword));
    const basic = pick('basic') || source[0];
    const regular = pick('regular') || source[1] || source[0];
    const lover = pick('lover') || source[2] || source[1] || source[0];

    const list = [basic, regular, lover].filter(Boolean);
    const seen = new Set();
    const deduped = list.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
    if (deduped.length < 3) {
      source.forEach((p) => {
        if (deduped.length < 3 && !seen.has(p.id)) {
          seen.add(p.id);
          deduped.push(p);
        }
      });
    }
    return deduped;
  }, [plans]);

  const cities = useMemo(() => {
    return Array.from(new Set(stalls.map((s) => s.city).filter(Boolean)));
  }, [stalls]);

  const filteredStalls = useMemo(() => {
    return stalls.filter((s) => {
      const matchCity = !selectedCity || s.city === selectedCity;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        s.name?.toLowerCase().includes(q) ||
        s.city?.toLowerCase().includes(q) ||
        s.address?.toLowerCase().includes(q);
      return matchCity && matchQuery;
    });
  }, [stalls, selectedCity, searchQuery]);

  const handleSubscribeClick = (plan) => {
    if (plan.isPreview) {
      navigate(isAuthenticated ? '/customer/plans' : '/register');
      return;
    }
    if (!isAuthenticated) {
      showToast('Please sign in as a customer to activate your TeaPass.', 'info');
      navigate('/login');
      return;
    }
    if (role !== 'ROLE_CUSTOMER') {
      showToast('Switch to a Customer account to purchase a monthly pass.', 'info');
      return;
    }
    setSelectedPlanForCheckout(plan);
  };

  return (
    <div className="w-full overflow-x-clip bg-[#F5F0E6]">
      {/* ============================================================
          1. CINEMATIC 3D HERO SECTION
         ============================================================ */}
      <section
        id="hero"
        className="relative min-h-[100dvh] pt-28 sm:pt-32 pb-16 sm:pb-20 flex items-center overflow-hidden text-[#F5F0E6]"
        style={{
          background:
            'radial-gradient(85% 70% at 72% 38%, #0C5447 0%, #063C32 42%, #031F1A 78%, #021410 100%)',
        }}
      >
        {/* Soft volumetric light beams */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[12%] w-[620px] h-[620px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(214,180,106,0.45) 0%, rgba(214,180,106,0) 70%)',
            filter: 'blur(70px)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[-120px] w-[520px] h-[520px] rounded-full opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(16,120,98,0.5) 0%, rgba(6,60,50,0) 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div className="grain-overlay absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#D6B46A]/12 border border-[#D6B46A]/35 backdrop-blur-md"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6B46A] animate-pulse" />
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F0DFB0]">
                  India’s First Luxury Chai Pass
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="hero-title font-extrabold text-[#F5F0E6]"
              >
                Your Daily Chai.
                <br />
                <span className="font-display italic font-semibold gold-foil">One Pass.</span>
                <br />
                Endless Sips.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-base lg:text-[17px] text-[#F5F0E6]/74 max-w-lg mx-auto lg:mx-0 leading-relaxed font-normal"
              >
                Your favourite chai, simplified. Subscribe once, redeem daily, and enjoy more while spending less.
              </motion.p>

              {/* Magnetic CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
              >
                <MagneticButton
                  onClick={() =>
                    document.getElementById('pricing-plans')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-extrabold text-sm text-[#031F1A] shadow-[0_16px_42px_-12px_rgba(214,180,106,0.7)]"
                  style={{
                    background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)',
                  }}
                >
                  <span>Get Your TeaPass</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </MagneticButton>

                <MagneticButton
                  onClick={() =>
                    document.getElementById('stall-owners')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-sm text-[#F5F0E6] bg-white/[0.06] hover:bg-white/[0.12] border border-[#D6B46A]/35 backdrop-blur-md transition"
                >
                  <span>Partner With TeaPass</span>
                </MagneticButton>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.42 }}
                className="pt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs text-[#F5F0E6]/62 font-medium"
              >
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D6B46A]" />
                  <span>Zero UPI Failures</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-[#D6B46A]" />
                  <span>Cryptographic QR Pass</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#D6B46A]" />
                  <span>2-Second Redemption</span>
                </div>
              </motion.div>
            </div>

            {/* Genuine 3D WebGL Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 relative h-[300px] min-[400px]:h-[360px] sm:h-[460px] lg:h-[560px] w-full min-w-0"
            >
              <Suspense
                fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="teapass-card-gradient w-72 sm:w-96 aspect-[1.58/1] rounded-3xl border border-[#D6B46A]/45 animate-pulse" />
                  </div>
                }
              >
                <TeaPassHeroScene className="w-full h-full" />
              </Suspense>

              {/* Floating subtle telemetry chip */}
              <div className="hidden sm:flex items-center gap-2.5 absolute bottom-6 left-2 lg:left-4 px-4 py-2.5 rounded-2xl glass-dark shadow-2xl">
                <div className="w-8 h-8 rounded-xl bg-[#D6B46A]/18 text-[#D6B46A] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-[10px] uppercase tracking-widest text-[#D6B46A] font-bold">Up to 15% Off</p>
                  <p className="text-xs font-bold text-[#F5F0E6]">Move cursor to tilt 3D pass</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <button
          onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll to How It Works"
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-[#F5F0E6]/45 hover:text-[#D6B46A] transition cursor-pointer"
        >
          <span className="text-[9px] font-bold uppercase tracking-[0.28em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </section>

      {/* ============================================================
          2. METRICS RIBBON
         ============================================================ */}
      <section className="relative bg-[#063C32] border-y border-[#D6B46A]/22 text-[#F5F0E6] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F0DFB0]">
              <AnimatedCounter value={4} suffix=" Cities" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#F5F0E6]/58 mt-1">Mumbai • BLR • Delhi • Hyd</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F0DFB0]">
              <AnimatedCounter value={15} prefix="Up to " suffix="%" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#F5F0E6]/58 mt-1">Monthly Chai Savings</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F0DFB0]">
              <AnimatedCounter value={2} suffix=" Sec" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#F5F0E6]/58 mt-1">QR Redemption Speed</p>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-[#F0DFB0]">
              <AnimatedCounter value={100} suffix="%" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#F5F0E6]/58 mt-1">Atomic DB Safety</p>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. HOW IT WORKS — GSAP SCROLL STORYTELLING
         ============================================================ */}
      <HowItWorksSection />

      {/* ============================================================
          4. PREMIUM SUBSCRIPTION PLANS (LIVE FROM /api/plans)
         ============================================================ */}
      <section
        id="pricing-plans"
        className="relative py-24 sm:py-32 text-[#F5F0E6] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #031F1A 0%, #063C32 55%, #031F1A 100%)',
        }}
      >
        <div className="grain-overlay absolute inset-0" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-[#D6B46A]/12 volumetric-orb" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D6B46A]/12 border border-[#D6B46A]/35 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F0DFB0]">
              <Sparkles className="w-3.5 h-3.5" />
              Subscription Tiers
            </span>
            <h2 className="section-title font-extrabold text-[#F5F0E6]">
              Crafted for Every{' '}
              <span className="font-display italic font-semibold gold-foil">Daily Chai Ritual.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F5F0E6]/70 max-w-xl mx-auto">
              Live prepaid plans pulled directly from participating TeaPass stalls. Transparent pricing, guaranteed savings.
            </p>
            {usingFallback && (
              <p className="text-[11px] text-[#F0DFB0]/75 bg-[#D6B46A]/10 border border-[#D6B46A]/25 rounded-full px-4 py-1 inline-block">
                Preview tiers shown — connect the Spring Boot API for live stall inventory.
              </p>
            )}
          </div>

          {loadingPlans ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[460px] rounded-3xl bg-white/5 border border-[#D6B46A]/15 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
              {featuredPlans.map((plan, idx) => {
                const isFeatured = idx === 1 || plan.name.toLowerCase().includes('regular');
                return (
                  <TiltCard
                    key={plan.id}
                    maxTilt={7}
                    className={`cq-card rounded-3xl flex flex-col justify-between ${
                      isFeatured ? 'lg:-translate-y-4' : ''
                    }`}
                  >
                    <div
                      className={`h-full rounded-3xl p-8 flex flex-col justify-between border transition-colors ${
                        isFeatured
                          ? 'teapass-card-gradient border-[#D6B46A]/70 text-[#F5F0E6] shadow-[0_36px_80px_-20px_rgba(0,0,0,0.75)]'
                          : 'bg-[#F5F0E6] border-[#D6B46A]/35 text-[#141917] shadow-2xl'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                              isFeatured ? 'text-[#D6B46A]' : 'text-[#063C32]/65'
                            }`}
                          >
                            {plan.stallName} • {plan.stallCity}
                          </span>
                          {isFeatured && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#D6B46A] text-[#031F1A] text-[9px] font-extrabold uppercase tracking-wider shrink-0">
                              Most Popular
                            </span>
                          )}
                        </div>

                        <h3 className={`text-2xl font-extrabold uppercase tracking-tight ${isFeatured ? 'gold-foil' : 'text-[#031F1A]'}`}>
                          {plan.name}
                        </h3>
                        <p className={`text-xs mt-2 min-h-[36px] leading-relaxed ${isFeatured ? 'text-[#F5F0E6]/72' : 'text-[#141917]/65'}`}>
                          {plan.description}
                        </p>

                        {/* Price */}
                        <div className={`mt-6 pb-6 border-b ${isFeatured ? 'border-[#D6B46A]/22' : 'border-[#063C32]/12'}`}>
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-mono-num text-4xl sm:text-5xl font-extrabold">
                              ₹{Number(plan.discountedPrice).toFixed(0)}
                            </span>
                            <span className={`font-mono-num text-sm line-through ${isFeatured ? 'text-[#F5F0E6]/40' : 'text-[#141917]/38'}`}>
                              ₹{Number(plan.originalPrice).toFixed(0)}
                            </span>
                            <span className={`text-xs font-medium ${isFeatured ? 'text-[#F5F0E6]/60' : 'text-[#141917]/55'}`}>
                              / {plan.validityDays}d
                            </span>
                          </div>

                          <div
                            className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                              isFeatured
                                ? 'bg-[#D6B46A]/18 text-[#F0DFB0] border border-[#D6B46A]/40'
                                : 'bg-[#063C32]/8 text-[#063C32] border border-[#063C32]/15'
                            }`}
                          >
                            <TrendingDown className="w-3.5 h-3.5" />
                            <span>Save ₹{Number(plan.savingsAmount).toFixed(0)} ({plan.savingsPercentage}% OFF)</span>
                          </div>
                        </div>

                        {/* Feature list */}
                        <ul className="mt-6 space-y-3 text-sm">
                          {[
                            { label: `${plan.dailyLimit} cup${plan.dailyLimit > 1 ? 's' : ''} per day daily limit` },
                            { label: `${plan.totalCups} total prepaid cups included` },
                            { label: `${plan.validityDays} days monthly validity` },
                            { label: `Instant cryptographic QR TeaPass` },
                          ].map((f) => (
                            <li key={f.label} className="flex items-center gap-3">
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                  isFeatured
                                    ? 'bg-[#D6B46A]/20 text-[#D6B46A]'
                                    : 'bg-[#063C32]/10 text-[#063C32]'
                                }`}
                              >
                                <Check className="w-3 h-3" />
                              </span>
                              <span className={isFeatured ? 'text-[#F5F0E6]/88 font-medium' : 'text-[#141917]/80 font-medium'}>
                                {f.label}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 pt-2">
                        <button
                          onClick={() => handleSubscribeClick(plan)}
                          className={`w-full py-4 px-5 rounded-2xl font-extrabold text-xs uppercase tracking-[0.14em] transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-95 ${
                            isFeatured
                              ? 'text-[#031F1A] shadow-[0_14px_30px_-10px_rgba(214,180,106,0.65)]'
                              : 'bg-[#063C32] text-[#F5F0E6] hover:bg-[#094C3F] shadow-lg'
                          }`}
                          style={
                            isFeatured
                              ? { background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }
                              : undefined
                          }
                        >
                          <span>Subscribe Now</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          )}

          {/* Interactive Savings Calculator Bar */}
          <div className="max-w-4xl mx-auto rounded-3xl p-6 sm:p-8 glass-dark border border-[#D6B46A]/28 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
                Live Tea Savings Calculator
              </p>
              <h3 className="text-xl font-extrabold text-[#F5F0E6]">
                How many cups power your day?
              </h3>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCupsPerDay(n)}
                    className={`py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      cupsPerDay === n
                        ? 'bg-[#D6B46A] text-[#031F1A] shadow-md'
                        : 'bg-white/[0.06] text-[#F5F0E6]/75 hover:bg-white/[0.12] border border-white/10'
                    }`}
                  >
                    {n} {n === 1 ? 'Cup' : 'Cups'}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-black/25 border border-[#D6B46A]/20 min-w-0">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-[#F5F0E6]/50">Regular (₹15/cup)</p>
                <p className="font-mono-num text-base text-[#F5F0E6]/45 line-through">₹{regularMonthly}</p>
                <p className="font-mono-num text-2xl sm:text-3xl font-extrabold text-[#F0DFB0] mt-0.5">₹{discountedCalc}</p>
              </div>
              <div className="text-left sm:text-right shrink-0">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/18 border border-emerald-400/35 text-emerald-300 text-xs font-bold">
                  {percentCalc}% OFF
                </span>
                <p className="text-xs text-[#F5F0E6]/70 mt-2 font-medium">
                  Save <strong className="text-[#D6B46A] font-mono-num">₹{savingsCalc}</strong> / month
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to={isAuthenticated && role === 'ROLE_CUSTOMER' ? '/customer/plans' : '/register'}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#F0DFB0] hover:underline underline-offset-4"
            >
              <span>Compare all {plans.length} stall-specific subscription plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. INTERACTIVE TEA STALL DISCOVERY
         ============================================================ */}
      <section id="explore-stalls" className="relative py-24 sm:py-32 bg-[#FAF7F0] text-[#141917]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#063C32]/6 border border-[#063C32]/15 text-[11px] font-bold uppercase tracking-[0.22em] text-[#063C32]">
                <Coffee className="w-3.5 h-3.5 text-[#A9863D]" />
                Explore Partner Stalls
              </span>
              <h2 className="section-title font-extrabold text-[#031F1A]">
                Iconic Local Stalls,{' '}
                <span className="font-display italic font-semibold text-[#063C32]">Elevated.</span>
              </h2>
            </div>

            {/* Search & City Filter */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto min-w-0">
              <div className="relative w-full sm:w-[240px] shrink-0 min-w-0">
                <Search className="w-4 h-4 text-[#063C32]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stall or city..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#063C32]/15 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#D6B46A] shadow-xs"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0 pb-0.5">
                <button
                  onClick={() => setSelectedCity('')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    selectedCity === ''
                      ? 'bg-[#063C32] text-[#F0DFB0] shadow-xs'
                      : 'bg-white border border-[#063C32]/15 text-[#063C32]/75 hover:border-[#063C32]/40'
                  }`}
                >
                  All Cities
                </button>
                {cities.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedCity(c)}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      selectedCity === c
                        ? 'bg-[#063C32] text-[#F0DFB0] shadow-xs'
                        : 'bg-white border border-[#063C32]/15 text-[#063C32]/75 hover:border-[#063C32]/40'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredStalls.length === 0 ? (
            <div className="p-12 rounded-3xl bg-white border border-[#063C32]/10 text-center space-y-2">
              <Coffee className="w-10 h-10 text-[#063C32]/25 mx-auto" />
              <p className="text-sm font-bold text-[#031F1A]">No stalls match your search.</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCity('');
                }}
                className="text-xs font-bold text-[#063C32] underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredStalls.map((stall) => (
                <TiltCard
                  key={stall.id}
                  maxTilt={6}
                  className="rounded-3xl bg-white border border-[#063C32]/10 overflow-hidden shadow-[0_14px_40px_-22px_rgba(3,31,26,0.22)] hover:border-[#D6B46A]/65 transition-colors cursor-pointer group"
                  onClick={() => navigate(isAuthenticated && role === 'ROLE_CUSTOMER' ? '/customer/explore' : '/register')}
                >
                  <div className="relative h-52 overflow-hidden bg-[#031F1A]">
                    <img
                      src={stall.imageUrl || DEFAULT_IMG}
                      alt={stall.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031F1A]/85 via-[#031F1A]/20 to-transparent" />

                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#031F1A]/85 backdrop-blur-md border border-[#D6B46A]/45 text-[#F0DFB0] text-xs font-mono-num font-bold">
                      ₹{stall.teaPrice} / cup
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-md text-[#031F1A] text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{stall.ratingAvg}</span>
                      <span className="text-[#141917]/50 font-medium">({stall.totalReviews})</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-extrabold text-lg text-[#031F1A] group-hover:text-[#063C32] transition-colors">
                        {stall.name}
                      </h3>
                      <p className="text-xs text-[#0F6A59] font-semibold mt-0.5 line-clamp-1">{stall.tagline}</p>
                    </div>

                    <div className="space-y-1.5 text-xs text-[#141917]/65">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#A9863D] shrink-0" />
                        <span className="truncate">{stall.address}, {stall.city}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#A9863D] shrink-0" />
                        <span>{stall.openingTime} – {stall.closingTime}</span>
                      </div>
                    </div>

                    {stall.planNames && stall.planNames.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {stall.planNames.map((pn) => (
                          <span
                            key={pn}
                            className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#F5F0E6] text-[#063C32] border border-[#063C32]/10"
                          >
                            {pn}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-[#063C32]/8 flex items-center justify-between text-xs font-extrabold text-[#063C32]">
                      <span>Explore Plans</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#A9863D]" />
                    </div>
                  </div>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          6. STALL OWNER LANDING SECTION
         ============================================================ */}
      <StallOwnerSection />

      {/* ============================================================
          7. FINAL CTA BANNER
         ============================================================ */}
      <section className="py-20 bg-[#F5F0E6] px-4 sm:px-6 lg:px-8">
        <div
          className="max-w-6xl mx-auto rounded-[36px] p-10 sm:p-16 text-center text-[#F5F0E6] relative overflow-hidden border border-[#D6B46A]/35 shadow-[0_32px_80px_-24px_rgba(3,31,26,0.55)]"
          style={{
            background: 'radial-gradient(90% 90% at 50% 0%, #0C5749 0%, #063C32 45%, #031F1A 100%)',
          }}
        >
          <div className="grain-overlay absolute inset-0" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D6B46A]/15 border border-[#D6B46A]/40 text-[10px] font-bold uppercase tracking-[0.24em] text-[#F0DFB0]">
              Ready for Your First Pass?
            </span>
            <h2 className="section-title font-extrabold">
              Elevate Your Morning Chai{' '}
              <span className="font-display italic font-semibold gold-foil">Starting Today.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#F5F0E6]/74">
              Create your account or launch a pre-loaded demo persona to explore the Customer Pass, Stall Owner POS, and Super Admin Control Plane.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link
                to={isAuthenticated ? '/customer/dashboard' : '/register'}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-extrabold text-sm text-[#031F1A] shadow-[0_14px_38px_-10px_rgba(214,180,106,0.65)] hover:scale-[1.03] transition"
                style={{ background: 'linear-gradient(120deg, #F5E6BE 0%, #D6B46A 55%, #B89142 100%)' }}
              >
                <span>{isAuthenticated ? 'Open My Dashboard' : 'Get Started Free'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/mobile"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-bold text-sm text-[#F5F0E6] bg-white/[0.08] border border-white/20 hover:bg-white/[0.14] transition"
              >
                <span>Open Mobile App</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RazorpayCheckoutModal
        plan={selectedPlanForCheckout}
        isOpen={!!selectedPlanForCheckout}
        onClose={() => setSelectedPlanForCheckout(null)}
        onSuccess={() => navigate('/customer/dashboard')}
      />
    </div>
  );
};
