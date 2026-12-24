import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Wallet,
  Repeat,
  QrCode,
  LayoutDashboard,
  Users,
  BarChart3,
  Coffee,
  TrendingUp,
} from 'lucide-react';
import { TiltCard } from '../ui/TiltCard';

const benefits = [
  {
    icon: Wallet,
    title: 'Upfront Subscription Revenue',
    desc: 'Collect monthly capital on day one to stock organic tea leaves, fresh milk, and spices.',
  },
  {
    icon: Repeat,
    title: 'More Repeat Customers',
    desc: 'Turn occasional walk-ins into guaranteed 30-day loyal subscribers visiting every morning.',
  },
  {
    icon: QrCode,
    title: 'Digital QR Redemption',
    desc: 'End fake UPI screenshots forever with instant camera verification or manual pass lookup.',
  },
  {
    icon: LayoutDashboard,
    title: 'Simple POS Dashboard',
    desc: 'Track today’s cups poured, remaining quotas, and custom monthly plans from one screen.',
  },
  {
    icon: Users,
    title: 'Customer Management',
    desc: 'See active subscribers, expiry timelines, and daily redemption habits at a glance.',
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    desc: 'Make data-backed pricing decisions with live revenue estimates and redemption trends.',
  },
];

export const StallOwnerSection = () => {
  return (
    <section
      id="stall-owners"
      className="relative py-24 sm:py-32 bg-[#031F1A] text-[#F5F0E6] overflow-hidden"
    >
      {/* Volumetric background lights */}
      <div className="absolute -top-24 -left-24 w-[480px] h-[480px] bg-[#0B5245]/45 volumetric-orb" />
      <div className="absolute bottom-0 right-0 w-[520px] h-[520px] bg-[#D6B46A]/14 volumetric-orb" />
      <div className="grain-overlay absolute inset-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left: Story & Benefits */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D6B46A]/12 border border-[#D6B46A]/35 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F0DFB0]">
              For Tea Stall Owners
            </div>

            <h2 className="section-title font-extrabold text-[#F5F0E6]">
              Turn Every Cup Into{' '}
              <span className="font-display italic font-semibold gold-foil">Predictable Revenue.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#F5F0E6]/72 leading-relaxed max-w-xl">
              Join India’s smartest chai network. Replace chaotic micro-payments and paper tally books with a digital subscription POS engineered specifically for busy tea stalls.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className="p-4 rounded-2xl bg-white/[0.04] border border-[#D6B46A]/18 hover:border-[#D6B46A]/45 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#D6B46A]/15 border border-[#D6B46A]/30 text-[#D6B46A] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-bold text-sm text-[#F5F0E6]">{b.title}</h4>
                    <p className="text-xs text-[#F5F0E6]/62 mt-1 leading-relaxed">{b.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-extrabold text-sm text-[#031F1A] transition-transform hover:scale-[1.03] shadow-[0_14px_38px_-10px_rgba(214,180,106,0.65)]"
                style={{
                  background: 'linear-gradient(120deg, #F3E3B6 0%, #D6B46A 55%, #B89142 100%)',
                }}
              >
                <span>Become a TeaPass Partner</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="text-xs font-bold text-[#F0DFB0]/85 hover:text-[#F0DFB0] underline underline-offset-4"
              >
                Already a partner? Launch POS →
              </Link>
            </div>
          </div>

          {/* Right: 3D Tea Stall Diorama + Owner Smartphone Dashboard */}
          <div className="lg:col-span-6 flex items-center justify-center perspective-1200">
            <TiltCard maxTilt={7} className="w-full max-w-[520px] rounded-[36px]">
              <div className="relative rounded-[28px] sm:rounded-[36px] p-5 sm:p-8 bg-gradient-to-br from-[#08463B] via-[#042821] to-[#021713] border border-[#D6B46A]/35 shadow-[0_40px_90px_-20px_rgba(0,0,0,0.7)] overflow-hidden min-h-[380px] sm:min-h-[450px] flex flex-col justify-between">
                {/* Stall Awning illustration at top */}
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6B46A]">
                      Partner Terminal Preview
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-[10px] font-bold text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      POS Live
                    </span>
                  </div>

                  {/* Stylized 3D Chai Stall Roof & Counter */}
                  <div className="relative rounded-2xl overflow-hidden border border-[#D6B46A]/25 bg-[#021915]/70 p-4">
                    {/* Striped canopy */}
                    <div className="grid grid-cols-8 h-6 rounded-t-xl overflow-hidden mb-3 shadow-md">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div
                          key={i}
                          className={i % 2 === 0 ? 'bg-[#0F6A59]' : 'bg-[#D6B46A]'}
                        />
                      ))}
                    </div>

                    {/* Glowing hanging lanterns & counter */}
                    <div className="flex flex-wrap items-end justify-between gap-3 px-1 sm:px-2 pt-2 pb-1">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#D6B46A]/15 border border-[#D6B46A]/45 flex items-center justify-center shrink-0">
                          <Coffee className="w-5 h-5 sm:w-6 sm:h-6 text-[#F0DFB0]" />
                          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full bg-[#F5F0E6]/40 animate-steam" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-extrabold text-sm text-[#F5F0E6] truncate">Sharma Chai Point</p>
                          <p className="text-[11px] text-[#F5F0E6]/60 truncate">Hill Road, Bandra West</p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono-num text-lg font-extrabold text-[#D6B46A]">₹15</p>
                        <p className="text-[9px] text-[#F5F0E6]/50 uppercase tracking-wider">Per Cup</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tilted Smartphone Owner Dashboard */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                  <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
                    <div className="p-3.5 rounded-2xl bg-white/[0.06] border border-[#D6B46A]/22 min-w-0">
                      <p className="text-[9px] uppercase tracking-wider text-[#F5F0E6]/55 font-bold">Upfront Capital</p>
                      <p className="font-mono-num text-lg sm:text-xl font-extrabold text-[#F0DFB0] mt-1 break-words">₹48,600</p>
                      <p className="text-[10px] text-emerald-300 font-semibold flex items-center gap-1 mt-0.5">
                        <TrendingUp className="w-3 h-3 shrink-0" /> +28% MoM
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white/[0.06] border border-white/10 min-w-0">
                      <p className="text-[9px] uppercase tracking-wider text-[#F5F0E6]/55 font-bold">Active Passes</p>
                      <p className="font-mono-num text-lg sm:text-xl font-extrabold text-[#F5F0E6] mt-1">64</p>
                      <p className="text-[10px] text-[#F5F0E6]/55">Recurring regulars</p>
                    </div>
                  </div>

                  {/* Mini smartphone frame */}
                  <div className="sm:col-span-7 rounded-[28px] p-2 bg-gradient-to-b from-[#2E3835] to-[#0A0F0D] border border-[#D6B46A]/45 shadow-2xl min-w-0">
                    <div className="rounded-[22px] bg-[#FAF7F0] text-[#141917] p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold text-[#063C32]">TeaPass Owner POS</span>
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                      <div className="p-2.5 rounded-xl bg-[#063C32] text-[#F5F0E6] flex items-center justify-between">
                        <div>
                          <p className="text-[8px] uppercase tracking-wider text-[#D6B46A]">Today’s Cups</p>
                          <p className="font-mono-num text-lg font-extrabold leading-tight">118</p>
                        </div>
                        <div className="w-9 h-9 rounded-xl bg-[#D6B46A] text-[#031F1A] flex items-center justify-center">
                          <QrCode className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="space-y-1.5 text-[10px]">
                        <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-[#F5F0E6]">
                          <span className="font-bold text-[#031F1A]">Rahul S.</span>
                          <span className="font-mono text-emerald-700 font-bold">−1 Cup</span>
                        </div>
                        <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-[#F5F0E6]">
                          <span className="font-bold text-[#031F1A]">Ananya K.</span>
                          <span className="font-mono text-emerald-700 font-bold">−2 Cups</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
};
