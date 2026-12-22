import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_ROTATING_SPECIALTIES,
  HERO_STATS,
} from '../data/gracetechData';
import { HeroScene3D } from './HeroScene3D';

interface HeroProps {
  onOpenBooking: (serviceName?: string) => void;
}

function CountUpStat({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function Hero({ onOpenBooking }: HeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_ROTATING_SPECIALTIES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#050B18] bg-blueprint-dark text-white overflow-hidden pt-24 sm:pt-32"
    >
      {/* Ambient Radial Lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 72% 45%, rgba(37, 99, 235, 0.28), transparent 65%), radial-gradient(ellipse 40% 35% at 88% 72%, rgba(250, 204, 21, 0.14), transparent 60%), radial-gradient(ellipse 50% 45% at 15% 20%, rgba(29, 78, 216, 0.2), transparent 60%)',
        }}
      />

      {/* Interactive Three.js 3D Scene */}
      <HeroScene3D />

      {/* Readability gradient overlay behind left copy */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#050B18]/92 via-[#050B18]/65 to-transparent lg:w-[68%]" />

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 flex-1 flex flex-col justify-center py-8 sm:py-12">
        <div className="max-w-3xl">
          {/* Heritage Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/35 backdrop-blur-md text-xs sm:text-sm font-medium text-blue-200 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span>Grace Tech Technical Services LLC (GTTS) • Dubai, UAE Since {COMPANY_INFO.since}</span>
          </motion.div>

          {/* 3D Animated Rotating Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display font-bold tracking-tight text-4xl sm:text-5xl lg:text-[3.9rem] leading-[1.08] text-3d-hero"
          >
            <span className="block text-white">Engineering Excellence</span>
            <span className="flex flex-wrap items-center gap-x-3 mt-1">
              <span className="text-white leading-[1.16]">in</span>
              <span className="relative inline-block min-w-[260px] sm:min-w-[440px] h-[1.16em] overflow-hidden">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={HERO_ROTATING_SPECIALTIES[index]}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-105%', opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0 leading-[1.16] whitespace-nowrap bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-400 bg-clip-text text-transparent text-3d-yellow"
                  >
                    {HERO_ROTATING_SPECIALTIES[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-5 font-mono text-[11px] sm:text-xs tracking-[0.18em] text-blue-300/95 uppercase"
          >
            {COMPANY_INFO.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
          >
            Serving residential and corporate environments in Dubai since 1981 with Innovation, Perfection, and in-house capability across 24 technical maintenance divisions — available on Annual Maintenance Contract (AMC) basis, 7 days a week.
          </motion.p>

          {/* CTAs: Book Service, Free Consultation, Call Now */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-sm sm:text-base shadow-[0_12px_34px_rgba(250,204,21,0.35)] hover:shadow-[0_16px_40px_rgba(250,204,21,0.5)] transition-all active:scale-95 cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Book Service</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-xl bg-blue-600/25 hover:bg-blue-600/40 border border-blue-400/50 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-yellow-400" />
              <span>Free Consultation</span>
            </a>

            <a
              href={`tel:${COMPANY_INFO.officeTel}`}
              className="inline-flex items-center gap-2.5 px-5 py-3.5 sm:py-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm sm:text-base backdrop-blur-md transition-all"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>Call Now</span>
            </a>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300"
          >
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-yellow-400" />
              Annual Maintenance Contracts (AMC)
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
              Third-Party Verified Technicians
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Open 7 Days a Week
            </span>
          </motion.div>
        </div>
      </div>

          {/* Hero Padding tightening so full stats dock sits comfortably above fold on 1440x900 */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pb-6 sm:pb-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-[#0B162C]/80 backdrop-blur-xl border border-blue-500/25 shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-3 sm:px-4 py-2 ${
                idx < HERO_STATS.length - 1 ? 'lg:border-r lg:border-white/10' : ''
              }`}
            >
              <div className="font-display font-bold text-3xl sm:text-4xl text-yellow-400 tracking-tight">
                <CountUpStat target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] sm:text-xs text-blue-300/80 font-mono mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="hidden sm:flex justify-center mt-5">
          <a
            href="#about"
            className="inline-flex flex-col items-center text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400 hover:text-yellow-400 transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="w-4 h-4 mt-1 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
