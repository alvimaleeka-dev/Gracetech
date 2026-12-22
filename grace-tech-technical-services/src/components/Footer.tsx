import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICES, type ServiceItem } from '../data/gracetechData';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export function Footer({ onSelectService, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#030712] text-slate-300 border-t border-blue-500/20 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center font-display font-bold text-white text-lg">
                GT
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white tracking-wide">
                  GRACE<span className="text-yellow-400">TECH</span>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-blue-300">
                  GTTS • Since 1981
                </div>
              </div>
            </div>

            <p className="text-xs font-mono text-yellow-400/90 leading-relaxed">
              {COMPANY_INFO.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed">
              Grace Tech Technical Services LLC (GTTS) serves residential and corporate environments in Dubai with dependable, in-house technical maintenance and Annual Maintenance Contracts (AMC).
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'WhatsApp', href: `https://wa.me/${COMPANY_INFO.director.whatsapp}`, icon: MessageCircle },
                { label: 'Email', href: `mailto:${COMPANY_INFO.email}`, icon: Mail },
                { label: 'Website', href: '#home', icon: Globe },
                { label: 'Call', href: `tel:${COMPANY_INFO.officeTel}`, icon: Phone },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/8 hover:bg-yellow-400 text-slate-200 hover:text-[#050B18] border border-white/10 flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* All 24 Services Links */}
          <div className="md:col-span-5">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-4">
              All 24 Services
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onSelectService(svc)}
                  className="text-left text-slate-400 hover:text-yellow-400 transition-colors cursor-pointer truncate"
                >
                  {svc.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact & Quick Action */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-4">
              Contact Info
            </h4>
            <div className="flex items-start gap-2.5 text-slate-400">
              <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <a href={`tel:${COMPANY_INFO.officeTel}`} className="hover:text-yellow-400">
                Office: {COMPANY_INFO.officePhone}
              </a>
            </div>
            <div className="text-slate-400 pl-6 space-y-1">
              <div>
                {COMPANY_INFO.director.name} ({COMPANY_INFO.director.title}):{' '}
                <a href={`tel:${COMPANY_INFO.director.tel}`} className="text-slate-200 hover:text-yellow-400">
                  {COMPANY_INFO.director.phone}
                </a>
              </div>
              <div>
                {COMPANY_INFO.admin.name} ({COMPANY_INFO.admin.title}):{' '}
                <a href={`tel:${COMPANY_INFO.admin.tel}`} className="text-slate-200 hover:text-yellow-400">
                  {COMPANY_INFO.admin.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-yellow-400">
                {COMPANY_INFO.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-emerald-400">
              <Clock className="w-4 h-4 shrink-0" />
              <span>{COMPANY_INFO.hours}</span>
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-3 w-full py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-xs transition-colors cursor-pointer"
            >
              Book Service Online
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Grace Tech Technical Services LLC (GTTS), Dubai, UAE. All rights reserved.
          </div>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About Us</a>
            <a href="#services" className="hover:text-white transition-colors">Our Services</a>
            <a href="#blog" className="hover:text-white transition-colors">Blog</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
