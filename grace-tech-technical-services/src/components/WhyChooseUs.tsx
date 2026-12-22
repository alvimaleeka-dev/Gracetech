import { motion } from 'framer-motion';
import { Award, CreditCard, ShieldAlert, UserCheck } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/gracetechData';

const ICONS = [UserCheck, ShieldAlert, Award, CreditCard];

export function WhyChooseUs() {
  return (
    <section className="relative bg-[#050B18] bg-blueprint-dark text-white py-20 sm:py-28 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 0%, rgba(37,99,235,0.28), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/40 text-yellow-400 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
              Why Choose Us — You&apos;re in the Right Place!
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight leading-tight">
              The GraceTech <span className="text-yellow-400">Promise</span> of Quality
            </h2>
          </div>
          <p className="lg:col-span-5 text-slate-300 text-sm sm:text-base leading-relaxed">
            We assure you our services deliver quality products and services that meet or exceed customer requirements and expectations — measuring and managing every team member on real service quality.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((feat, idx) => {
            const Icon = ICONS[idx];
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-7 rounded-2xl bg-[#0B162C]/90 border border-blue-500/25 hover:border-yellow-400/70 transition-all duration-300 hover:-translate-y-2 shadow-xl flex flex-col"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 border border-blue-400/40 flex items-center justify-center shadow-[0_8px_24px_rgba(37,99,235,0.4)] mb-6 group-hover:bg-yellow-400 group-hover:from-yellow-400 group-hover:to-amber-400 transition-all">
                  <Icon className="w-7 h-7 text-yellow-400 group-hover:text-[#050B18] transition-colors" />
                </div>

                <h3 className="font-display font-bold text-xl text-white">
                  {feat.title}
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed flex-1">
                  {feat.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-blue-600/20 text-blue-300 text-[11px] font-mono font-semibold">
                    {feat.metric}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
