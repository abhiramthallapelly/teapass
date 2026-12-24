import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Sparkles, QrCode, Coffee, CheckCircle2, Star, Navigation } from 'lucide-react';
import QRCode from 'react-qr-code';

gsap.registerPlugin(ScrollTrigger);

const StepMapVisual = () => (
  <div className="relative w-full min-h-[260px] sm:min-h-[380px] py-4 flex items-center justify-center perspective-1200 overflow-hidden">
    {/* Soft ambient emerald glow */}
    <div className="absolute w-56 sm:w-72 h-56 sm:h-72 bg-[#0F6A59]/30 volumetric-orb" />

    {/* 3D tilted city grid plane — fluid width scaled cleanly on small viewports */}
    <div
      className="relative w-full max-w-[390px] aspect-[5/4] rounded-3xl preserve-3d border border-[#D6B46A]/35 shadow-[0_32px_70px_-20px_rgba(3,31,26,0.65)] scale-[0.86] min-[390px]:scale-[0.94] sm:scale-100"
      style={{
        transform: 'rotateX(46deg) rotateZ(-18deg)',
        background:
          'linear-gradient(rgba(214,180,106,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(214,180,106,0.12) 1px, transparent 1px), linear-gradient(145deg, #094439 0%, #031F1A 100%)',
        backgroundSize: '36px 36px, 36px 36px, 100% 100%',
      }}
    >
      {/* Stylized road vectors */}
      <svg className="absolute inset-0 w-full h-full opacity-55" viewBox="0 0 400 320" fill="none">
        <path d="M20 260 Q 150 180, 210 155 T 380 65" stroke="#D6B46A" strokeWidth="2.5" strokeDasharray="6 6" />
        <path d="M80 40 Q 160 150, 210 155 T 320 280" stroke="#1E9B80" strokeWidth="2" strokeDasharray="4 6" />
        <circle cx="210" cy="155" r="54" stroke="rgba(214,180,106,0.35)" strokeWidth="1.5" />
        <circle cx="210" cy="155" r="96" stroke="rgba(214,180,106,0.18)" strokeWidth="1.2" />
      </svg>

      {/* Center user pulse */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#D6B46A] shadow-[0_0_24px_rgba(214,180,106,0.9)]"
        style={{ transform: 'translateZ(18px)' }}
      >
        <span className="absolute inset-0 rounded-full bg-[#D6B46A] animate-ping opacity-60" />
      </div>

      {/* Elevated 3D Stall Pin 1 */}
      <div
        className="absolute left-[6%] sm:left-[12%] top-[18%] sm:top-[22%] bg-[#FAF7F0] text-[#031F1A] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-2xl shadow-2xl border border-[#D6B46A]/60 flex items-center gap-1.5 sm:gap-2"
        style={{ transform: 'translateZ(48px) rotateZ(18deg) rotateX(-34deg)' }}
      >
        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-[#063C32] text-[#D6B46A] flex items-center justify-center shrink-0">
          <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </div>
        <div className="text-left leading-tight">
          <p className="text-[10px] sm:text-[11px] font-extrabold whitespace-nowrap">Sharma Chai</p>
          <p className="text-[9px] text-[#063C32]/70 font-semibold flex items-center gap-0.5 whitespace-nowrap">
            <Star className="w-2.5 h-2.5 fill-amber-500 text-amber-500" /> 4.9 • 250m
          </p>
        </div>
      </div>

      {/* Elevated 3D Stall Pin 2 */}
      <div
        className="absolute right-[4%] sm:right-[8%] top-[10%] sm:top-[14%] bg-[#031F1A]/95 text-[#F5F0E6] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-2xl shadow-2xl border border-[#D6B46A]/50 flex items-center gap-1.5 sm:gap-2"
        style={{ transform: 'translateZ(60px) rotateZ(18deg) rotateX(-34deg)' }}
      >
        <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-[#D6B46A] text-[#031F1A] flex items-center justify-center shrink-0">
          <Coffee className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
        </div>
        <div className="text-left leading-tight">
          <p className="text-[10px] sm:text-[11px] font-bold whitespace-nowrap">Tapri Express</p>
          <p className="text-[9px] text-[#D6B46A] font-mono whitespace-nowrap">₹15 / cup</p>
        </div>
      </div>

      {/* Elevated 3D Stall Pin 3 */}
      <div
        className="absolute left-[28%] sm:left-[40%] bottom-[10%] bg-[#FAF7F0] text-[#031F1A] px-2.5 sm:px-3 py-1.5 rounded-2xl shadow-2xl border border-[#063C32]/20 flex items-center gap-1.5"
        style={{ transform: 'translateZ(40px) rotateZ(18deg) rotateX(-34deg)' }}
      >
        <Navigation className="w-3 h-3 text-[#063C32] shrink-0" />
        <span className="text-[9px] sm:text-[10px] font-extrabold whitespace-nowrap">Kulhad House • 480m</span>
      </div>
    </div>
  </div>
);

const StepCardsVisual = () => (
  <div className="relative w-full min-h-[280px] sm:min-h-[380px] py-4 flex items-center justify-center perspective-1200 overflow-hidden">
    <div className="absolute w-64 sm:w-80 h-64 sm:h-80 bg-[#D6B46A]/18 volumetric-orb" />

    {/* Mobile: neat responsive 3-card stack without clipping */}
    <div className="sm:hidden relative z-10 w-full max-w-[320px] space-y-3">
      <div className="rounded-2xl p-4 bg-[#FAF7F0] border border-[#063C32]/15 shadow-lg flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#063C32]/60">Tier 01</span>
          <h4 className="text-sm font-extrabold text-[#063C32]">Basic Daily Saver</h4>
          <p className="text-[11px] text-[#063C32]/65 font-medium">1 cup/day • 30 days</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono-num text-xl font-extrabold text-[#031F1A]">₹420</p>
          <span className="text-[10px] font-bold text-emerald-700">Save ₹30</span>
        </div>
      </div>

      <div className="rounded-2xl p-5 teapass-card-gradient text-[#F5F0E6] border border-[#D6B46A]/65 shadow-xl flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D6B46A] text-[#031F1A] text-[9px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-2.5 h-2.5" /> Popular
          </span>
          <h4 className="text-base font-extrabold mt-1.5 gold-foil">Office Regular</h4>
          <p className="text-[11px] text-[#F0DFB0]/80">2 cups/day • 60 cups</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono-num text-2xl font-extrabold text-[#F5F0E6]">₹810</p>
          <span className="text-[10px] font-bold text-[#D6B46A]">10% OFF</span>
        </div>
      </div>

      <div className="rounded-2xl p-4 bg-[#063C32] text-[#F5F0E6] border border-[#D6B46A]/35 shadow-lg flex items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D6B46A]">Tier 03</span>
          <h4 className="text-sm font-extrabold">Chai Lover</h4>
          <p className="text-[11px] text-[#F5F0E6]/70">3 cups/day • 90 cups</p>
        </div>
        <div className="text-right shrink-0">
          <p className="font-mono-num text-xl font-extrabold text-[#F0DFB0]">₹1,170</p>
          <span className="text-[10px] font-bold text-[#D6B46A]">Save ₹180</span>
        </div>
      </div>
    </div>

    {/* Tablet & Desktop: 3D fanned metallic cards */}
    <div className="hidden sm:flex relative w-full max-w-[460px] h-[280px] items-center justify-center preserve-3d">
      {/* Left card: Basic */}
      <div
        className="absolute w-[185px] md:w-[205px] h-[240px] rounded-3xl p-5 bg-[#FAF7F0] border border-[#063C32]/15 shadow-2xl flex flex-col justify-between transition-transform duration-500 hover:-translate-y-3"
        style={{ transform: 'translateX(-112px) translateZ(-40px) rotateY(18deg) rotateZ(-6deg)' }}
      >
        <div>
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#063C32]/60">Tier 01</span>
          <h4 className="text-sm font-extrabold text-[#063C32] mt-1">Basic Daily Saver</h4>
        </div>
        <div>
          <p className="font-mono-num text-2xl font-extrabold text-[#031F1A]">₹420</p>
          <p className="text-[10px] text-[#063C32]/65 font-semibold">1 cup / day • 30 days</p>
          <div className="mt-3 pt-2 border-t border-[#063C32]/10 text-[10px] font-bold text-emerald-700">Save ₹30 / mo</div>
        </div>
      </div>

      {/* Right card: Chai Lover */}
      <div
        className="absolute w-[185px] md:w-[205px] h-[240px] rounded-3xl p-5 bg-[#063C32] text-[#F5F0E6] border border-[#D6B46A]/35 shadow-2xl flex flex-col justify-between transition-transform duration-500 hover:-translate-y-3"
        style={{ transform: 'translateX(112px) translateZ(-40px) rotateY(-18deg) rotateZ(6deg)' }}
      >
        <div>
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#D6B46A]">Tier 03</span>
          <h4 className="text-sm font-extrabold mt-1">Chai Lover</h4>
        </div>
        <div>
          <p className="font-mono-num text-2xl font-extrabold text-[#F0DFB0]">₹1,170</p>
          <p className="text-[10px] text-[#F5F0E6]/70 font-semibold">3 cups / day • 90 cups</p>
          <div className="mt-3 pt-2 border-t border-white/10 text-[10px] font-bold text-[#D6B46A]">Save ₹180 / mo</div>
        </div>
      </div>

      {/* Center Hero Card: Office Regular */}
      <div
        className="relative z-10 w-[210px] md:w-[230px] h-[272px] rounded-3xl p-6 teapass-card-gradient text-[#F5F0E6] border border-[#D6B46A]/60 flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2"
        style={{ transform: 'translateZ(48px)' }}
      >
        <div>
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D6B46A] text-[#031F1A] text-[9px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-2.5 h-2.5" /> Most Popular
          </div>
          <h4 className="text-base font-extrabold mt-3 gold-foil">Office Regular</h4>
          <p className="text-[10px] text-[#F5F0E6]/65 mt-0.5">Morning + Evening Ritual</p>
        </div>
        <div>
          <p className="font-mono-num text-3xl font-extrabold text-[#F5F0E6]">₹810</p>
          <p className="text-[11px] text-[#F0DFB0]/85 font-medium">2 cups / day • 60 cups</p>
          <div className="mt-3 pt-2.5 border-t border-[#D6B46A]/25 flex items-center justify-between text-[10px] font-bold text-[#D6B46A]">
            <span>Save ₹90 / mo</span>
            <span>10% OFF</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const StepScanVisual = () => (
  <div className="relative w-full min-h-[360px] sm:min-h-[420px] py-4 flex items-center justify-center perspective-1200 overflow-hidden">
    <div className="absolute w-64 sm:w-72 h-64 sm:h-72 bg-[#168A72]/28 volumetric-orb" />

    <div className="relative flex flex-wrap md:flex-nowrap items-center justify-center gap-3 md:gap-0 preserve-3d">
      {/* Ambient Tea Stall Badge behind */}
      <div
        className="hidden md:flex flex-col gap-2 w-44 lg:w-48 p-4 rounded-2xl bg-[#FAF7F0] text-[#031F1A] border border-[#D6B46A]/45 shadow-2xl mr-[-26px] mb-12"
        style={{ transform: 'translateZ(-25px) rotateY(16deg) rotateZ(-4deg)' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#063C32] text-[#D6B46A] flex items-center justify-center shrink-0">
            <Coffee className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold leading-tight">Stall Counter</p>
            <p className="text-[9px] text-emerald-700 font-bold">● Ready to Scan</p>
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-[#063C32]/6 border border-[#063C32]/10 text-[10px] font-medium text-[#063C32]">
          <span className="flex items-center gap-1 font-bold text-emerald-800">
            <CheckCircle2 className="w-3 h-3 shrink-0" /> Verified in 0.8s
          </span>
          <span className="block text-[9px] opacity-70 mt-0.5">Atomic DB Lock Active</span>
        </div>
      </div>

      {/* 3D Titanium Smartphone */}
      <div
        className="relative z-10 w-[212px] h-[368px] rounded-[36px] p-2.5 bg-gradient-to-b from-[#2A3330] via-[#111614] to-[#050807] border border-[#D6B46A]/40 shadow-[0_36px_80px_-18px_rgba(3,31,26,0.75)] shrink-0"
        style={{ transform: 'rotateY(-12deg) rotateX(5deg)' }}
      >
        <div className="w-full h-full rounded-[28px] bg-[#031F1A] border border-[#D6B46A]/20 p-4 flex flex-col justify-between relative overflow-hidden">
          {/* Dynamic notch */}
          <div className="w-16 h-4 rounded-full bg-black mx-auto mb-1" />

          <div className="text-center">
            <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">Official Digital Pass</p>
            <p className="text-xs font-extrabold text-[#F5F0E6] mt-0.5">Sharma Chai Point</p>
          </div>

          {/* QR Container with laser scan animation */}
          <div className="relative bg-[#FAF7F0] p-3 rounded-2xl mx-auto shadow-inner border border-[#D6B46A]/50 overflow-hidden">
            <QRCode value="TPQ-SHOWCASE-2026-TEAPASS" size={118} bgColor="#FAF7F0" fgColor="#063C32" />
            <div
              className="absolute left-1.5 right-1.5 h-0.5 bg-[#D6B46A] shadow-[0_0_14px_3px_rgba(214,180,106,0.9)] animate-qr-scan"
              aria-hidden="true"
            />
          </div>

          <div className="space-y-1.5 text-center">
            <p className="font-mono text-[10px] font-bold tracking-widest text-[#F0DFB0]">TP-MUMB-4892</p>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0F6A59] to-[#D6B46A]" />
            </div>
            <p className="text-[9px] text-[#F5F0E6]/65 font-medium">46 / 60 Cups Remaining</p>
          </div>
        </div>
      </div>

      {/* Floating instant confirmation pill */}
      <div
        className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#031F1A] text-[#F5F0E6] border border-[#D6B46A]/50 shadow-2xl ml-[-22px] mt-32 z-20 shrink-0"
        style={{ transform: 'translateZ(46px)' }}
      >
        <div className="w-6 h-6 rounded-full bg-[#D6B46A] text-[#031F1A] flex items-center justify-center shrink-0">
          <QrCode className="w-3.5 h-3.5" />
        </div>
        <div className="leading-tight whitespace-nowrap">
          <p className="text-[10px] font-extrabold text-[#F0DFB0]">−1 Cup Redeemed</p>
          <p className="text-[9px] text-[#F5F0E6]/60">Enjoy your hot chai!</p>
        </div>
      </div>
    </div>
  </div>
);

const steps = [
  {
    num: '01',
    eyebrow: 'Discover',
    title: 'Discover Your Chai Spot.',
    desc: 'Browse verified neighbourhood tea stalls across Mumbai, Bangalore, New Delhi, and Hyderabad. Compare cup pricing, operating hours, ratings, and available monthly passes in seconds.',
    highlights: ['Verified partner stalls', 'Real ratings & transparent pricing', 'Instant city & street filtering'],
    Visual: StepMapVisual,
  },
  {
    num: '02',
    eyebrow: 'Subscribe',
    title: 'Choose Your Monthly Pass.',
    desc: 'Lock in a prepaid monthly quota — 1, 2, or 3 cups daily — directly from your favourite stall. Checkout takes seconds via Razorpay and immediately generates your encrypted TeaPass.',
    highlights: ['Basic Daily Saver, Office Regular & Chai Lover', 'Automatic savings up to 15% monthly', 'Zero daily UPI failures or loose change'],
    Visual: StepCardsVisual,
  },
  {
    num: '03',
    eyebrow: 'Redeem',
    title: 'Scan, Sip, Enjoy.',
    desc: 'Flash your metallic TeaPass QR code at the stall counter. The chaiwala scans once, the backend atomically verifies your balance and daily quota, and hot chai is poured instantly.',
    highlights: ['Cryptographic QR token protection', 'Pessimistic-locked atomic deductions', 'Live balance & redemption history'],
    Visual: StepScanVisual,
  },
];

export const HowItWorksSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.hiw-step').forEach((el) => {
        const text = el.querySelector('.hiw-text');
        const visual = el.querySelector('.hiw-visual');

        gsap.from(text, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from(visual, {
          y: 64,
          scale: 0.94,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#F5F0E6] text-[#141917] overflow-hidden"
    >
      {/* Subtle architectural lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'linear-gradient(#063C32 1px, transparent 1px), linear-gradient(90deg, #063C32 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20 sm:mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#063C32]/6 border border-[#063C32]/15 text-[11px] font-bold uppercase tracking-[0.22em] text-[#063C32]">
            <Sparkles className="w-3.5 h-3.5 text-[#A9863D]" />
            How TeaPass Works
          </div>
          <h2 className="section-title font-extrabold text-[#031F1A]">
            Three Effortless Steps to{' '}
            <span className="font-display italic font-semibold text-[#063C32]">Daily Ritual Perfection.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#141917]/65 max-w-xl mx-auto leading-relaxed">
            Engineered for the morning office rush — faster than unlocking a UPI app and built on banking-grade concurrency.
          </p>
        </div>

        {/* 3 Storytelling Steps */}
        <div className="space-y-24 sm:space-y-32">
          {steps.map((step, idx) => {
            const Visual = step.Visual;
            const reversed = idx % 2 === 1;
            return (
              <div
                key={step.num}
                className={`hiw-step grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center`}
              >
                <div className={`hiw-text lg:col-span-5 space-y-5 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono-num text-sm font-bold text-[#A9863D] px-3 py-1 rounded-full bg-[#D6B46A]/18 border border-[#D6B46A]/45">
                      STEP {step.num}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#063C32]/60">
                      {step.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-[#031F1A] tracking-tight leading-[1.08]">
                    {step.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#141917]/70 leading-relaxed">
                    {step.desc}
                  </p>

                  <ul className="space-y-2.5 pt-2">
                    {step.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm font-semibold text-[#063C32]">
                        <CheckCircle2 className="w-4 h-4 text-[#0F6A59] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`hiw-visual lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Visual />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
