import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarClock, CheckCircle2, ClipboardCheck, Search } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/gracetechData';

const STEP_ICONS = [Search, CalendarClock, ClipboardCheck, CheckCircle2];

interface HowItWorksProps {
  onOpenBooking: () => void;
}

export function HowItWorks({ onOpenBooking }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative bg-white py-20 sm:py-28 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
            Simple 4-Step Process
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#050B18] tracking-tight">
            How It <span className="text-blue-600">Works</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Getting dependable technical help anywhere in Dubai takes less than 60 seconds. Click any step to inspect our workflow.
          </p>
        </div>

        {/* Interactive Progress Line */}
        <div className="relative hidden lg:block mb-6 px-12">
          <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-600 to-yellow-400"
              initial={false}
              animate={{ width: `${((activeStep + 1) / HOW_IT_WORKS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeStep === idx;
            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group text-left p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer flex flex-col ${
                  isActive
                    ? 'bg-[#050B18] text-white border-yellow-400 shadow-[0_20px_50px_rgba(5,11,24,0.28)] -translate-y-2'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? 'bg-yellow-400 text-[#050B18]'
                        : 'bg-blue-600/10 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span
                    className={`font-display font-bold text-3xl ${
                      isActive ? 'text-yellow-400/90' : 'text-slate-300'
                    }`}
                  >
                    {item.step}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl mb-2.5">{item.title}</h3>
                <p
                  className={`text-sm leading-relaxed flex-1 ${
                    isActive ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {item.description}
                </p>

                <div
                  className={`mt-5 pt-4 border-t text-xs font-mono font-semibold uppercase tracking-wider ${
                    isActive
                      ? 'border-white/15 text-yellow-400'
                      : 'border-slate-200 text-blue-600'
                  }`}
                >
                  {isActive ? 'Active Stage →' : 'View Stage'}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg transition-all cursor-pointer"
          >
            Start Step 3 — Book Your Service Today
          </button>
        </div>
      </div>
    </section>
  );
}
