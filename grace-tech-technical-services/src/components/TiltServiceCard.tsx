import { useRef, useState } from 'react';
import { ArrowUpRight, CalendarCheck, ShieldCheck } from 'lucide-react';
import type { ServiceItem } from '../data/gracetechData';

interface TiltServiceCardProps {
  service: ServiceItem;
  onSelectDetails: (service: ServiceItem) => void;
  onBookService: (serviceName: string) => void;
}

export function TiltServiceCard({
  service,
  onSelectDetails,
  onBookService,
}: TiltServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 11;
    const rotateY = (px - 0.5) * 11;
    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 0.22 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: glare.opacity === 0 ? 'transform 0.45s ease' : 'transform 0.08s ease-out' }}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#0A162E] border border-blue-500/20 hover:border-yellow-400/70 shadow-[0_14px_38px_rgba(0,0,0,0.35)] will-change-transform"
    >
      {/* Dynamic 3D Specular Glare */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.45), transparent 55%)`,
        }}
      />

      {/* Individual Real Photo */}
      <button
        type="button"
        onClick={() => onSelectDetails(service)}
        className="relative block h-48 w-full overflow-hidden text-left cursor-pointer"
        aria-label={`View details for ${service.name}`}
      >
        <img
          src={service.image}
          alt={`${service.name} — Grace Tech Technical Services Dubai`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A162E] via-[#0A162E]/25 to-transparent" />

        {/* Service Number & Category Badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-lg bg-[#050B18]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-semibold text-yellow-400 tracking-wider uppercase">
            #{String(service.id).padStart(2, '0')} • {service.category}
          </span>
          {service.amcAvailable && (
            <span
              title="Available under Annual Maintenance Contract"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-600/90 backdrop-blur-md text-[10px] font-bold text-white"
            >
              <ShieldCheck className="w-3 h-3" />
              AMC
            </span>
          )}
        </div>

        {/* Starting Price Chip */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[#050B18] text-[11px] font-bold shadow">
          From AED {service.basePriceAED.toLocaleString()}
        </div>
      </button>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5">
        <button
          type="button"
          onClick={() => onSelectDetails(service)}
          className="text-left group/title cursor-pointer"
        >
          <h3 className="font-display font-bold text-lg text-white group-hover/title:text-yellow-400 transition-colors flex items-center justify-between gap-2">
            <span>{service.name}</span>
            <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover/title:text-yellow-400 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform shrink-0" />
          </h3>
        </button>

        <p className="mt-2 text-xs sm:text-[13px] text-slate-300 leading-relaxed flex-1">
          {service.shortDesc}
        </p>

        {/* Actions */}
        <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onBookService(service.name)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-[#050B18] font-bold text-xs transition-all active:scale-95 cursor-pointer"
          >
            <CalendarCheck className="w-3.5 h-3.5" />
            Book This Service
          </button>
          <button
            type="button"
            onClick={() => onSelectDetails(service)}
            className="px-3 py-2.5 rounded-xl bg-white/8 hover:bg-blue-600/40 border border-white/15 text-xs font-semibold text-slate-100 transition-colors cursor-pointer"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}
