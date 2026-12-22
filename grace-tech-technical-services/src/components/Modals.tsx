import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CLIENTS,
  COMPANY_INFO,
  SERVICES,
  type BlogArticle,
  type ServiceItem,
} from '../data/gracetechData';

/* 1. LIVE BOOKING MODAL */
interface BookingModalProps {
  open: boolean;
  initialService?: string;
  initialNote?: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  '08:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 02:00 PM',
  '02:00 PM – 04:00 PM',
  '04:00 PM – 06:00 PM',
  '06:00 PM – 08:00 PM',
];

export function BookingModal({
  open,
  initialService,
  initialNote,
  onClose,
}: BookingModalProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [service, setService] = useState(initialService || SERVICES[0].name);
  const [date, setDate] = useState(todayStr);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('Ras Al Khor / Dubai');
  const [amc, setAmc] = useState(false);
  const [notes, setNotes] = useState(initialNote || '');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setService(initialService || SERVICES[0].name);
      setNotes(initialNote || '');
      setBookingCode(null);
    }
  }, [open, initialService, initialNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setBookingCode(`GT-2026-${Math.floor(10000 + Math.random() * 89999)}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050B18]/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl border border-blue-500/30"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#050B18] text-white px-6 py-4 flex items-center justify-between border-b border-blue-500/30">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yellow-400 text-[#050B18] flex items-center justify-center">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg leading-tight">
                    Book a GraceTech Service
                  </h3>
                  <p className="text-[11px] font-mono text-blue-300">
                    Instant Confirmation • Open 7 Days a Week
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingCode ? (
              <div className="p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-display font-bold text-2xl sm:text-3xl text-[#050B18]">
                  Booking Confirmed!
                </h4>
                <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-md mx-auto">
                  Our certified Dubai technician team has received your booking for{' '}
                  <strong>{service}</strong>.
                </p>

                <div className="mt-6 max-w-md mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-5 text-left text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Booking ID</span>
                    <span className="font-mono font-bold text-blue-700">{bookingCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Service</span>
                    <span className="font-semibold text-[#050B18]">{service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date &amp; Slot</span>
                    <span className="font-semibold text-[#050B18]">
                      {date} • {timeSlot}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Location</span>
                    <span className="font-semibold text-[#050B18]">{area}</span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.director.whatsapp}?text=${encodeURIComponent(
                      `Hi GraceTech, my booking ref is ${bookingCode} for ${service} on ${date} (${timeSlot}). Name: ${name}, Area: ${area}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-3 rounded-xl bg-[#050B18] hover:bg-blue-700 text-white font-bold text-sm cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Select Service *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm font-semibold cursor-pointer"
                  >
                    <option value="Annual Maintenance Contract (AMC)">
                      Annual Maintenance Contract (AMC)
                    </option>
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.name}>
                        {String(svc.id).padStart(2, '0')}. {svc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      <Calendar className="w-3.5 h-3.5 inline mr-1" />
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={todayStr}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      <Clock className="w-3.5 h-3.5 inline mr-1" />
                      Preferred Time Slot *
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm font-medium cursor-pointer"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 5X XXX XXXX"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Dubai Area / Building
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g., Marina, Jumeirah, Al Quoz, Ras Al Khor, Downtown"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    Notes / Estimate Details
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any specific instructions or issues..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm resize-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 p-3 rounded-xl bg-yellow-50 border border-yellow-300 cursor-pointer text-xs sm:text-sm font-medium text-[#050B18]">
                  <input
                    type="checkbox"
                    checked={amc}
                    onChange={(e) => setAmc(e.target.checked)}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span>Also send me Annual Maintenance Contract (AMC) pricing</span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
                >
                  Confirm Booking Now
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 2. SERVICE DETAIL POPUP MODAL */
interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceName: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050B18]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0A162E] text-white border border-blue-500/35 shadow-2xl"
          >
            <div className="relative h-60 sm:h-72 overflow-hidden">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/40 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#050B18]/80 hover:bg-yellow-400 hover:text-[#050B18] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-yellow-400 text-[#050B18] text-[10px] font-mono font-bold uppercase tracking-wider">
                    Service #{String(service.id).padStart(2, '0')}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-blue-600/90 text-white text-[10px] font-semibold uppercase">
                    {service.category}
                  </span>
                  {service.amcAvailable && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600/90 text-white text-[10px] font-semibold">
                      <ShieldCheck className="w-3 h-3" /> AMC Available
                    </span>
                  )}
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-white">
                  {service.name}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {service.fullDesc}
              </p>

              {/* Spec Strip */}
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-blue-300">Starting From</div>
                  <div className="font-display font-bold text-lg text-yellow-400 mt-0.5">
                    AED {service.basePriceAED.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-slate-400">per {service.unitLabel}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-blue-300">Response SLA</div>
                  <div className="font-display font-bold text-base text-white mt-0.5">
                    {service.sla}
                  </div>
                  <div className="text-[11px] text-slate-400">7 days a week</div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[10px] font-mono uppercase text-blue-300">Warranty</div>
                  <div className="font-display font-bold text-base text-emerald-400 mt-0.5">
                    {service.warranty}
                  </div>
                  <div className="text-[11px] text-slate-400">Insured crew</div>
                </div>
              </div>

              {/* Scope of Work */}
              <div>
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-yellow-400 mb-3">
                  Included Scope of Work
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {service.highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#050B18]/70 border border-white/10 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const name = service.name;
                    onClose();
                    onBookService(name);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-sm cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book This Service
                </button>
                <a
                  href={`tel:${COMPANY_INFO.officeTel}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.director.whatsapp}?text=${encodeURIComponent(
                    `Hello GraceTech, I would like a quote for ${service.name} in Dubai.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 3. VIEW ALL CLIENTS MODAL */
export function ClientsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050B18]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#0B162C] text-white border border-blue-500/35 shadow-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl">
                  Our Valued <span className="text-yellow-400">Clients</span>
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Trusted by leading corporate, automotive, printing, industrial &amp; residential brands across Dubai.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
                aria-label="Close clients modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {CLIENTS.map((c) => (
                <div
                  key={c.name}
                  className="p-4 rounded-2xl bg-[#050B18] border border-white/10 hover:border-yellow-400/60 transition-colors text-center"
                >
                  <div
                    className="w-8 h-1 rounded-full mx-auto mb-2.5"
                    style={{ backgroundColor: c.accent }}
                  />
                  <div className="font-display font-bold text-sm sm:text-base text-white">
                    {c.name}
                  </div>
                  <div className="text-[11px] text-blue-300 mt-0.5">{c.subtitle}</div>
                  <div className="text-[9px] font-mono uppercase text-slate-500 mt-1">
                    {c.sector}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 4. BLOG ARTICLE READER MODAL */
export function BlogModal({
  article,
  onClose,
  onOpenBooking,
}: {
  article: BlogArticle | null;
  onClose: () => void;
  onOpenBooking: (serviceName?: string) => void;
}) {
  return (
    <AnimatePresence>
      {article && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#050B18]/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl"
          >
            <div className="relative h-60 overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/90 text-[#050B18] cursor-pointer"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="px-2.5 py-1 rounded bg-yellow-400 text-[#050B18] text-[10px] font-mono font-bold uppercase">
                  {article.category}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl mt-2 leading-tight">
                  {article.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="text-xs font-mono text-slate-500">
                {article.date} • {article.readTime} • Grace Tech Engineering Team
              </div>
              {article.content.map((para, i) => (
                <p key={i} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="pt-5 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBooking(article.category);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm cursor-pointer"
                >
                  Book Related Service
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* 5. FLOATING WHATSAPP CHAT WIDGET */
export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            className="w-72 rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-sm">GraceTech WhatsApp Desk</div>
                <div className="text-[11px] text-emerald-100">Typically replies within minutes</div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded hover:bg-white/20 cursor-pointer"
                aria-label="Close WhatsApp widget"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3 bg-slate-50">
              <div className="bg-white rounded-xl p-3 text-xs text-slate-700 shadow-sm border border-slate-200">
                Hello! Need AC repair, MEP, steel fabrication, gate barrier, or an AMC quote in Dubai? Chat directly with our team!
              </div>
              <a
                href={`https://wa.me/${COMPANY_INFO.director.whatsapp}?text=${encodeURIComponent(
                  'Hello Grace Tech Technical Services! I would like to book a service / get a quote in Dubai.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat with {COMPANY_INFO.director.name}
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.admin.whatsapp}?text=${encodeURIComponent(
                  'Hello Lijo Mathew (GraceTech), I have a service inquiry in Dubai.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold text-xs transition-colors"
              >
                Message {COMPANY_INFO.admin.name} (Admin)
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp chat"
        className="relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-[0_10px_28px_rgba(16,185,129,0.5)] flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-gt-pulse -z-10" />
        <MessageCircle className="w-7 h-7 fill-white/15" />
      </button>
    </div>
  );
}
