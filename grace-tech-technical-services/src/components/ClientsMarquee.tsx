import { Building2, Eye } from 'lucide-react';
import { CLIENTS, type ClientBrand } from '../data/gracetechData';

interface ClientsMarqueeProps {
  onOpenAllClients: () => void;
}

function ClientLogoBadge({ client }: { client: ClientBrand }) {
  const fontClass =
    client.style === 'serif'
      ? 'font-serif tracking-[0.14em] uppercase'
      : client.style === 'mono'
      ? 'font-mono tracking-wider uppercase'
      : client.style === 'italic'
      ? 'font-display italic tracking-tight'
      : 'font-display tracking-tight';

  return (
    <div
      className="group relative mx-3 w-56 sm:w-64 h-28 rounded-2xl bg-gradient-to-br from-[#0B1730] to-[#071022] border border-blue-500/20 hover:border-yellow-400/70 px-5 flex flex-col items-center justify-center text-center shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.03] shrink-0"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="w-8 h-1 rounded-full mb-3 transition-all group-hover:w-14"
        style={{ backgroundColor: client.accent }}
      />
      <div className={`text-lg sm:text-xl font-bold text-white leading-tight ${fontClass}`}>
        {client.name}
      </div>
      <div className="text-[11px] text-blue-300/90 font-medium mt-1 tracking-wide">
        {client.subtitle}
      </div>
      <div className="text-[9px] font-mono uppercase tracking-[0.18em] text-slate-500 mt-1">
        {client.sector}
      </div>
    </div>
  );
}

export function ClientsMarquee({ onOpenAllClients }: ClientsMarqueeProps) {
  const row1 = [...CLIENTS.slice(0, 9), ...CLIENTS.slice(0, 9)];

  return (
    <section
      id="clients"
      className="relative bg-[#071024] text-white py-20 overflow-hidden border-y border-blue-500/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/35 text-xs font-mono uppercase tracking-[0.2em] text-yellow-400 mb-3">
            <Building2 className="w-3.5 h-3.5" />
            Trusted Across Dubai &amp; UAE
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight">
            Our <span className="text-yellow-400">Clients</span>
          </h2>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl">
            From global automotive brands and industrial printers to luxury residences, leading enterprises trust GTTS for ongoing technical excellence.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAllClients}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-yellow-400 hover:text-[#050B18] border border-white/20 hover:border-yellow-400 font-bold text-sm transition-all cursor-pointer shrink-0 self-start sm:self-auto"
        >
          <Eye className="w-4 h-4" />
          View All Clients ({CLIENTS.length}+)
        </button>
      </div>

      {/* Infinite Scrolling 3D Slider */}
      <div className="relative overflow-hidden perspective-1200">
        {/* Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#071024] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#071024] to-transparent z-10" />

        <div className="animate-gt-marquee py-4">
          {row1.map((client, idx) => (
            <ClientLogoBadge key={`${client.name}-${idx}`} client={client} />
          ))}
        </div>
      </div>

      <p className="text-center text-xs font-mono text-slate-500 mt-4">
        Hover over any client card to pause • Serving corporate AMC partners since 1981
      </p>
    </section>
  );
}
