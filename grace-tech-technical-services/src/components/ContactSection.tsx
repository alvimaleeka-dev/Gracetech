import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/gracetechData';

export function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'AC Repairing',
    message: '',
  });
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    const code = `GT-INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#050B18] bg-blueprint-dark text-white py-20 sm:py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 85% 25%, rgba(37,99,235,0.22), transparent 65%), radial-gradient(ellipse 40% 35% at 15% 85%, rgba(250,204,21,0.12), transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
            Contact Us • Free Consultation
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight">
            Ready to Start?{' '}
            <span className="text-yellow-400">Let&apos;s Talk.</span>
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base">
            Contact center open 7 days a week. Reach our Dubai head office or management team directly, or submit the form for rapid confirmation.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* HQ Address Card */}
            <div className="p-6 rounded-2xl bg-[#0B162C]/90 border border-blue-500/25 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-600/25 border border-blue-400/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-blue-300">
                    Head Office &amp; Steel Workshop
                  </div>
                  <div className="font-display font-bold text-lg text-white mt-0.5">
                    GRACETECH TECHNICAL SERVICES LLC
                  </div>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {COMPANY_INFO.hours}
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Lines */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href={`tel:${COMPANY_INFO.officeTel}`}
                className="group p-4 rounded-2xl bg-[#0B162C]/90 border border-blue-500/20 hover:border-yellow-400 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-yellow-400/15 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400">Office Desk</div>
                  <div className="font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {COMPANY_INFO.officePhone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="group p-4 rounded-2xl bg-[#0B162C]/90 border border-blue-500/20 hover:border-yellow-400 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400">Email</div>
                  <div className="font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            {/* Leadership Direct Contacts */}
            <div className="p-5 rounded-2xl bg-[#0B162C]/90 border border-blue-500/25 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-yellow-400">
                Direct Management Contacts
              </div>

              {[COMPANY_INFO.director, COMPANY_INFO.admin].map((person) => (
                <div
                  key={person.name}
                  className="flex flex-wrap items-center justify-between gap-3 pb-3.5 last:pb-0 border-b last:border-b-0 border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-blue-300" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{person.name}</div>
                      <div className="text-[11px] text-slate-400">{person.title}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${person.tel}`}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-blue-600 text-xs font-mono font-semibold text-white transition-colors"
                    >
                      {person.phone}
                    </a>
                    <a
                      href={`https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
                        `Hello ${person.name}, I would like to inquire about Grace Tech Technical Services in Dubai.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${person.name}`}
                      className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white text-slate-900 rounded-3xl p-6 sm:p-9 shadow-2xl border-2 border-blue-500/20"
          >
            {submittedRef ? (
              <div className="py-12 text-center">
                <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#050B18]">
                  Message Received!
                </h3>
                <p className="mt-2 text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  Thank you, <strong>{form.name}</strong>. Our Dubai dispatch team has logged your request for{' '}
                  <strong>{form.service}</strong> and will call you back shortly at{' '}
                  <strong className="font-mono">{form.phone}</strong>.
                </p>
                <div className="mt-5 inline-block px-4 py-2 rounded-xl bg-[#050B18] text-yellow-400 font-mono font-bold text-sm">
                  Reference ID: {submittedRef}
                </div>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm({
                        name: '',
                        phone: '',
                        email: '',
                        service: 'AC Repairing',
                        message: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.officeTel}`}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#050B18] font-semibold text-sm"
                  >
                    Call {COMPANY_INFO.officePhone}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="mb-2">
                  <h3 className="font-display font-bold text-2xl text-[#050B18]">
                    Request a Free Consultation
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Fill out your details below and we will confirm schedule &amp; quotation promptly.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+971 5X XXX XXXX"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.ae"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Service Needed *
                    </label>
                    <select
                      id="c-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm font-medium cursor-pointer"
                    >
                      <option value="Annual Maintenance Contract (AMC)">
                        Annual Maintenance Contract (AMC)
                      </option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.name}>
                          {svc.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message / Project Details
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your home, villa, office, or warehouse requirement, location in Dubai, and preferred timing..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 focus:border-blue-600 focus:outline-none text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-blue-600 hover:bg-[#050B18] text-white font-bold text-sm sm:text-base shadow-lg transition-all active:scale-[0.99] cursor-pointer"
                >
                  <Send className="w-4 h-4 text-yellow-400" />
                  Submit Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
