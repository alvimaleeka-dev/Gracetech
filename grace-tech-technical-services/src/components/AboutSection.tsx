import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { COMPANY_INFO, VALUES_LIST } from '../data/gracetechData';

interface AboutSectionProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function AboutSection({ onOpenBooking }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-white bg-blueprint-light text-slate-900 py-20 sm:py-28 overflow-hidden"
    >
      {/* Top diagonal accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-yellow-400 to-blue-600" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main About Split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase tracking-widest mb-4">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              About Company • Established {COMPANY_INFO.since}
            </div>

            <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#050B18] tracking-tight leading-[1.08]">
              YOU&apos;RE IN THE{' '}
              <span className="relative inline-block text-blue-600">
                RIGHT PLACE!
                <span className="absolute left-0 -bottom-1 w-full h-2 bg-yellow-400/70 -z-10 rounded-sm" />
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-slate-600 text-[15px] sm:text-base leading-relaxed">
              <p className="font-medium text-slate-800">
                Grace Tech Technical Services (GTTS) has served residential and corporate environments of Dubai since 1981 and we are proud of our reputation with <strong className="text-blue-700">Innovation, Perfection</strong> and in-house capability to provide all technical maintenance needs.
              </p>
              <p>
                Established in Dubai for 30 years, GTTS is familiar with maintenance of all sort of Air conditioners, Refrigeration, Electrical, Plumbing, Garage Doors, Steel works, Gypsum and ceiling works, Fabrication works, Duct works and Cleaning Services, all kinds of General Maintenance works.
              </p>
              <p>
                We assure you our services are most <strong className="text-slate-900">Dependable</strong>, well trained and capable of providing customers with quality products and Services that meet or exceed customer requirements and expectations. We provide our services on <strong className="text-blue-700">Annual Maintenance Contract (AMC)</strong> basis.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 bg-slate-50 border-l-4 border-yellow-400 px-4 py-3 rounded-r-xl">
                Contact center open 7 days a week. We make it easy to get help for your home in one place, measure and manage service partners on service quality, and take customer service seriously.
              </p>
            </div>

            {/* Key Quick Badges */}
            <div className="mt-7 grid sm:grid-cols-3 gap-3">
              {[
                { label: 'In-House Experts', val: '24 Divisions' },
                { label: 'Contract Basis', val: 'AMC & On-Demand' },
                { label: 'Dubai Coverage', val: '7 Days / Week' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    {item.label}
                  </div>
                  <div className="font-display font-bold text-base text-[#050B18] mt-0.5">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Layered 3D Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 relative perspective-1200"
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(5,11,24,0.22)] border-4 border-white transform hover:rotate-y-3 transition-transform duration-500">
                <img
                  src="/images/about-dubai.jpg"
                  alt="Dubai skyline served by Grace Tech Technical Services since 1981"
                  className="w-full h-[340px] sm:h-[400px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 sm:left-48 right-5 text-white">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-yellow-400">
                    Ras Al Khor, Dubai • UAE
                  </div>
                  <div className="font-display font-bold text-lg sm:text-xl leading-snug mt-0.5">
                    Powering Dubai&apos;s Homes &amp; Landmarks Since 1981
                  </div>
                </div>
              </div>

              {/* Floating Secondary Team Photo Card */}
              <div className="hidden sm:block absolute -bottom-10 -left-10 w-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img
                  src="/images/about-team.jpg"
                  alt="GraceTech engineering team inspecting project site"
                  className="w-full h-28 object-cover"
                  loading="lazy"
                />
                <div className="p-2.5 flex items-center gap-2 bg-[#050B18] text-white">
                  <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span className="text-[11px] font-semibold leading-tight">
                    3rd-Party Verified Engineering Crew
                  </span>
                </div>
              </div>

              {/* Floating Heritage Stamp */}
              <div className="absolute -top-6 -right-3 sm:-right-6 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-yellow-400 text-[#050B18] shadow-[0_14px_34px_rgba(250,204,21,0.45)] flex flex-col items-center justify-center rotate-6 border-4 border-white">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider">Since</span>
                <span className="font-display font-bold text-2xl sm:text-3xl leading-none">1981</span>
                <span className="text-[10px] font-bold uppercase mt-0.5">30+ Years</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mission / Vision / Our Values 3D Cards */}
        <div className="mt-20 sm:mt-24 grid md:grid-cols-3 gap-6">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group relative p-7 rounded-2xl bg-[#050B18] text-white border border-blue-500/25 shadow-xl hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/25 border border-blue-400/40 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6 text-yellow-400" />
            </div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-blue-300">01 / Purpose</div>
            <h3 className="font-display font-bold text-2xl mt-1">Our Mission</h3>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
              Our mission is to continue to grow by delivering high-quality, effective and innovative services to meet our client&apos;s needs. We strive to exceed client expectations in every aspect of our business.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group relative p-7 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-900 text-white border border-blue-400/30 shadow-xl hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6 text-yellow-400" />
            </div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-blue-200">02 / Direction</div>
            <h3 className="font-display font-bold text-2xl mt-1">Our Vision</h3>
            <p className="mt-3 text-sm sm:text-[15px] text-blue-50/90 leading-relaxed">
              To be Dubai&apos;s most trusted, single-source technical services and Annual Maintenance Contract (AMC) partner — setting the benchmark for engineering precision, safety, rapid response, and lifelong customer relationships.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative p-7 rounded-2xl bg-white border-2 border-slate-200 hover:border-yellow-400 shadow-lg hover:-translate-y-1.5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/60 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <HeartHandshake className="w-6 h-6 text-[#050B18]" />
            </div>
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">03 / Principles</div>
            <h3 className="font-display font-bold text-2xl text-[#050B18] mt-1">Our Values</h3>
            <ul className="mt-3 space-y-2">
              {VALUES_LIST.map((val) => (
                <li key={val} className="flex items-center gap-2.5 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{val}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* AMC & Home Maintenance Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-3xl bg-gradient-to-r from-[#050B18] via-[#0B1E45] to-[#050B18] border border-blue-500/30 p-7 sm:p-10 text-white shadow-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-7"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-yellow-400 mb-2">
              <Compass className="w-4 h-4" />
              Dubai&apos;s Top Home Maintenance Services — Annual Maintenance Contract (AMC)
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
              Get Cost Effective &amp; Quality Building and Home Maintenance Services in Dubai by Gracetech Technical Services LLC at Your Doorstep.
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2.5">
              Contact Us Now For Free Consultation and Booking Home Maintenance Services Dubai.
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking('Annual Maintenance Contract (AMC)')}
              className="px-6 py-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-sm shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              Request AMC Quote
            </button>
            <a
              href={`tel:${COMPANY_INFO.officeTel}`}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-yellow-400" />
              {COMPANY_INFO.officePhone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
