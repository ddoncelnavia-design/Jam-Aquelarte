import React from 'react';
import { Compass } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

export const CartografiaSection: React.FC = () => {
  const { cartografia } = useSiteContent();
  const countLabel = `${String(cartografia.territories.length).padStart(2, '0')} Coordenadas`;

  return (
    <section className="w-full bg-[#003909] text-[#FFEFE0] py-24 sm:py-36 px-6 sm:px-12 lg:px-16 border-b border-[#D8982A]/30 relative overflow-hidden paper-grain-dark">
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Cabecera Concisa */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
              <Compass className="w-4 h-4 text-[#D8982A]" />
              <span>{cartografia.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#FFEFE0] leading-[0.95]">
              {cartografia.titleLine1} <br />
              <span className="italic font-semibold text-[#D8982A]">{cartografia.titleLine2}</span>.
            </h2>
          </div>

          <p className="text-sm font-serif italic text-[#FFEFE0]/80 max-w-xs font-light">
            {cartografia.quote}
          </p>
        </div>

        {/* Composición Fotográfica y Coordenadas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="relative border border-[#D8982A]/40 shadow-2xl overflow-hidden aspect-[4/3] max-h-[480px] rounded-xl bg-[#003909]">
              <SmartImage
                src={cartografia.photoUrl}
                alt={cartografia.photoAlt}
                fallbackLabel={cartografia.photoBadge}
                className="w-full h-full object-cover object-center filter saturate-[0.95]"
                loading="lazy"
              />
              {cartografia.photoBadge && (
                <div className="absolute bottom-3 left-4 text-xs font-sans uppercase tracking-widest text-[#D8982A] font-bold bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-sm border border-[#D8982A]/30">
                  {cartografia.photoBadge}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 lg:pl-4">
            <div className="flex items-center justify-between">
              <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold block">
                Estaciones & Nodos de Circulación
              </span>
              <span className="text-xs font-sans text-[#FFEFE0]/60">
                {countLabel}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-2">
              {cartografia.territories.map((t, idx) => (
                <div key={idx} className="py-2.5 px-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 hover:bg-[#FFEFE0]/5 rounded transition-colors">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D8982A] shrink-0" />
                    <h4 className="text-base sm:text-lg font-serif text-[#FFEFE0]">
                      {t.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto pl-4 sm:pl-0">
                    <span className="text-xs font-sans text-[#FFEFE0]/75 font-light">
                      {t.type}
                    </span>
                    <span className="text-[10px] font-mono text-[#D8982A]/80 uppercase tracking-wider hidden md:inline">
                      · {t.zone}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

