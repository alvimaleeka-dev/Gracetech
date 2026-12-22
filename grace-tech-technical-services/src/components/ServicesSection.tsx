import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Search, X } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/gracetechData';
import { TiltServiceCard } from './TiltServiceCard';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({
  onSelectService,
  onBookService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((svc) => {
      const matchCat = activeCategory === 'All' || svc.category === activeCategory;
      const matchSearch =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.shortDesc.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="services"
      className="relative bg-[#050B18] bg-blueprint-dark text-white py-20 sm:py-28 overflow-hidden"
    >
      {/* Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 20% 15%, rgba(37,99,235,0.2), transparent 65%), radial-gradient(ellipse 50% 40% at 85% 80%, rgba(250,204,21,0.1), transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/35 text-xs font-mono uppercase tracking-[0.2em] text-yellow-400 mb-3">
              <Layers className="w-3.5 h-3.5" />
              All 24 In-House Technical Divisions
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight">
              Our Complete{' '}
              <span className="bg-gradient-to-r from-yellow-300 to-amber-400 bg-clip-text text-transparent">
                Services
              </span>
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Every service features real certified specialists, transparent Dubai pricing, and interactive 3D cards. Click any card for full technical specifications, scope of work, SLA, and instant booking.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 24 services (e.g. AC, Steel)..."
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#0B162C] border border-blue-500/30 focus:border-yellow-400 focus:outline-none text-sm text-white placeholder-slate-400 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {SERVICE_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? SERVICES.length
                : SERVICES.filter((s) => s.category === category).length;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-yellow-400 text-[#050B18] border-yellow-400 shadow-[0_6px_22px_rgba(250,204,21,0.35)]'
                    : 'bg-[#0B162C] text-slate-200 border-white/10 hover:border-blue-400/60 hover:text-white'
                }`}
              >
                {category}{' '}
                <span
                  className={`ml-1 text-[11px] font-mono ${
                    active ? 'text-[#050B18]/75' : 'text-blue-300'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="py-16 text-center rounded-2xl border border-white/10 bg-[#0B162C]/60">
            <p className="text-slate-300 text-base">
              No services matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold cursor-pointer"
            >
              Show All 24 Services
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredServices.map((service) => (
              <TiltServiceCard
                key={service.id}
                service={service}
                onSelectDetails={onSelectService}
                onBookService={onBookService}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
