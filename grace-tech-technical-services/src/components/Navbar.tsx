import { useEffect, useState } from 'react';
import { CalendarCheck, Clock, Mail, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { COMPANY_INFO } from '../data/gracetechData';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'OUR SERVICES', href: '#services' },
  { label: 'BLOG', href: '#blog' },
  { label: 'CONTACT US', href: '#contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#050B18]/92 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] border-b border-blue-500/20'
          : 'bg-gradient-to-b from-[#050B18]/90 via-[#050B18]/55 to-transparent'
      }`}
    >
      {/* Top Info Strip (desktop only) */}
      <div
        className={`hidden lg:block border-b border-white/10 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between text-[11px] font-medium text-slate-300">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-yellow-400">
              <Clock className="w-3.5 h-3.5" />
              {COMPANY_INFO.hours}
            </span>
            <span className="text-slate-500">|</span>
            <span>Ras Al Khor, Dubai, UAE — Since {COMPANY_INFO.since}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.officeTel}`}
              className="inline-flex items-center gap-1.5 hover:text-yellow-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              Office: {COMPANY_INFO.officePhone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-yellow-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Emblem */}
        <a href="#home" className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink">
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 border border-blue-400/40 flex items-center justify-center shadow-[0_0_24px_rgba(37,99,235,0.45)] group-hover:scale-105 transition-transform shrink-0">
            <span className="font-display font-bold text-white text-base sm:text-lg tracking-tight">GT</span>
            <span className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm bg-yellow-400 border-2 border-[#050B18]" />
          </div>
          <div className="leading-none truncate">
            <div className="font-display font-bold text-base sm:text-xl tracking-wide text-white flex items-center gap-0.5">
              GRACE<span className="text-yellow-400">TECH</span>
            </div>
            <div className="hidden xs:block sm:block text-[9px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.2em] uppercase text-blue-300/90 mt-0.5 font-mono truncate">
              GTTS • Dubai 1981
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wider text-slate-200 hover:text-yellow-400 hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Always-Visible Book Service CTA + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-[11px] sm:text-sm tracking-wide shadow-[0_6px_24px_rgba(250,204,21,0.35)] hover:shadow-[0_10px_28px_rgba(250,204,21,0.5)] transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>Book Service</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#050B18]/98 border-t border-blue-500/20 backdrop-blur-xl"
          >
            <div className="px-5 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-xl text-sm font-semibold tracking-wider text-slate-100 hover:bg-blue-600/20 hover:text-yellow-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 pt-4 border-t border-white/10 flex flex-col gap-2.5 text-sm text-slate-300">
                <a
                  href={`tel:${COMPANY_INFO.officeTel}`}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  <span>Office: {COMPANY_INFO.officePhone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10"
                >
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
