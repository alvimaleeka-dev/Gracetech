import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Calculator,
  CalendarCheck,
  Check,
  Home,
  Sparkles,
  Warehouse,
  Zap,
} from 'lucide-react';
import { SERVICES } from '../data/gracetechData';

interface QuoteCalculatorProps {
  onBookEstimate: (serviceName: string, note: string) => void;
}

const PROPERTY_TYPES = [
  { id: 'apartment', label: 'Apartment', mult: 1.0, icon: Home },
  { id: 'villa', label: 'Villa', mult: 1.25, icon: Home },
  { id: 'office', label: 'Office / Retail', mult: 1.4, icon: Building2 },
  { id: 'warehouse', label: 'Warehouse', mult: 1.7, icon: Warehouse },
];

const URGENCY_OPTIONS = [
  { id: 'standard', label: 'Standard (24–48h)', add: 0 },
  { id: 'same-day', label: 'Same-Day Priority', add: 120 },
  { id: 'emergency', label: '2-Hour Emergency', add: 240 },
];

export function QuoteCalculator({ onBookEstimate }: QuoteCalculatorProps) {
  const [selectedId, setSelectedId] = useState<number>(SERVICES[0].id);
  const [propertyId, setPropertyId] = useState<string>('villa');
  const [units, setUnits] = useState<number>(3);
  const [urgencyId, setUrgencyId] = useState<string>('standard');
  const [amcPlan, setAmcPlan] = useState<boolean>(true);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedId) || SERVICES[0],
    [selectedId]
  );

  const calculation = useMemo(() => {
    const prop = PROPERTY_TYPES.find((p) => p.id === propertyId) || PROPERTY_TYPES[0];
    const urg = URGENCY_OPTIONS.find((u) => u.id === urgencyId) || URGENCY_OPTIONS[0];
    const raw = selectedService.basePriceAED * units * prop.mult + urg.add;
    const discount = amcPlan ? raw * 0.2 : 0;
    const finalLow = Math.round((raw - discount) * 0.92);
    const finalHigh = Math.round((raw - discount) * 1.12);
    return {
      prop,
      urg,
      subtotal: Math.round(raw),
      discount: Math.round(discount),
      finalLow,
      finalHigh,
    };
  }, [selectedService, propertyId, units, urgencyId, amcPlan]);

  const handleBook = () => {
    const note = `Instant Estimate: ${calculation.prop.label} | ${units} × ${selectedService.unitLabel} | ${calculation.urg.label}${
      amcPlan ? ' | AMC 20% Discount Plan' : ''
    } | Est. AED ${calculation.finalLow.toLocaleString()} – ${calculation.finalHigh.toLocaleString()}`;
    onBookEstimate(selectedService.name, note);
  };

  return (
    <section
      id="calculator"
      className="relative bg-slate-50 bg-blueprint-light py-20 sm:py-28 text-slate-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Live Service Calculator
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#050B18] tracking-tight">
            Instant <span className="text-blue-600">Quote Estimator</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Configure your service, property type, and quantity to get an instant ballpark estimate in AED — and lock in up to 20% savings with an Annual Maintenance Contract (AMC).
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-7 items-stretch">
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-7">
            {/* Service Selector */}
            <div>
              <label
                htmlFor="calc-service"
                className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2"
              >
                1. Select Service (All 24 Divisions)
              </label>
              <select
                id="calc-service"
                value={selectedId}
                onChange={(e) => setSelectedId(Number(e.target.value))}
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border-2 border-slate-200 focus:border-blue-600 focus:outline-none text-sm sm:text-base font-semibold text-[#050B18] cursor-pointer"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {String(svc.id).padStart(2, '0')}. {svc.name} — Base AED {svc.basePriceAED}/{svc.unitLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type */}
            <div>
              <span className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                2. Property Environment
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PROPERTY_TYPES.map((pt) => {
                  const Icon = pt.icon;
                  const active = propertyId === pt.id;
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => setPropertyId(pt.id)}
                      className={`p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-900 shadow-sm'
                          : 'border-slate-200 hover:border-blue-300 text-slate-700'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-1.5 ${active ? 'text-blue-600' : 'text-slate-400'}`} />
                      <div className="text-xs font-bold leading-tight">{pt.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Units / Scale Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
                  3. Quantity / Scope ({selectedService.unitLabel})
                </span>
                <span className="px-3 py-1 rounded-lg bg-[#050B18] text-yellow-400 font-mono font-bold text-sm">
                  {units} {units === 1 ? 'Unit' : 'Units'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                value={units}
                onChange={(e) => setUnits(Number(e.target.value))}
                className="w-full gt-slider cursor-pointer"
                aria-label="Number of units"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5">
                <span>1</span>
                <span>4</span>
                <span>8</span>
                <span>12+</span>
              </div>
            </div>

            {/* Urgency */}
            <div>
              <span className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                4. Response Speed
              </span>
              <div className="grid sm:grid-cols-3 gap-2.5">
                {URGENCY_OPTIONS.map((urg) => {
                  const active = urgencyId === urg.id;
                  return (
                    <button
                      key={urg.id}
                      type="button"
                      onClick={() => setUrgencyId(urg.id)}
                      className={`px-3.5 py-3 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#050B18] bg-[#050B18] text-yellow-400'
                          : 'border-slate-200 hover:border-slate-400 text-slate-700'
                      }`}
                    >
                      <span>{urg.label}</span>
                      {urg.add > 0 && (
                        <span className={`font-mono text-[10px] ${active ? 'text-white' : 'text-slate-400'}`}>
                          +{urg.add}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AMC Toggle */}
            <button
              type="button"
              onClick={() => setAmcPlan((prev) => !prev)}
              className={`w-full p-4 rounded-2xl border-2 flex items-center justify-between gap-4 text-left transition-all cursor-pointer ${
                amcPlan
                  ? 'border-yellow-400 bg-yellow-50'
                  : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                    amcPlan ? 'bg-yellow-400 text-[#050B18]' : 'bg-white border border-slate-300'
                  }`}
                >
                  {amcPlan && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#050B18] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Bundle with Annual Maintenance Contract (AMC)
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    Save 20% instantly + get priority 7-day support &amp; scheduled preventative checkups.
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#050B18] text-yellow-400 text-[11px] font-mono font-bold shrink-0">
                -20%
              </span>
            </button>
          </div>

          {/* Live Summary Readout Panel */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#050B18] via-[#0B1B3B] to-[#050B18] text-white p-6 sm:p-8 shadow-2xl border border-blue-500/30 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-white/10">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-blue-300">
                  Estimated Range
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold uppercase">
                  <Zap className="w-3 h-3" /> Live
                </span>
              </div>

              <div className="mt-6">
                <div className="text-sm text-blue-200 font-medium">
                  {selectedService.name}
                </div>
                <div className="mt-1 font-display font-bold text-4xl sm:text-5xl text-yellow-400 tracking-tight">
                  AED {calculation.finalLow.toLocaleString()}
                  <span className="text-2xl text-slate-400 font-normal"> – </span>
                  {calculation.finalHigh.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 mt-2">
                  Indicative ballpark for Dubai. Final fixed price confirmed after free consultation or site survey.
                </div>
              </div>

              {/* Line-Item Breakdown */}
              <div className="mt-7 space-y-3 bg-white/5 rounded-2xl p-4 border border-white/10 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-300">
                    Base ({units} × {selectedService.unitLabel})
                  </span>
                  <span className="font-mono text-white">
                    AED {(selectedService.basePriceAED * units).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Property ({calculation.prop.label})</span>
                  <span className="font-mono text-white">× {calculation.prop.mult.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Response ({calculation.urg.label})</span>
                  <span className="font-mono text-white">
                    {calculation.urg.add > 0 ? `+AED ${calculation.urg.add}` : 'Included'}
                  </span>
                </div>
                {amcPlan && (
                  <div className="flex justify-between text-yellow-400 font-semibold pt-2 border-t border-white/10">
                    <span>AMC Member Discount (20%)</span>
                    <span className="font-mono">-AED {calculation.discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-slate-300 font-mono">
                <span>Warranty: {selectedService.warranty}</span>
                <span>SLA: {selectedService.sla}</span>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleBook}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(250,204,21,0.35)] transition-all active:scale-95 cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                Book This Estimate Now
              </button>
              <p className="text-[11px] text-center text-slate-400 mt-3">
                Zero obligation • Contact center open 7 days a week
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
