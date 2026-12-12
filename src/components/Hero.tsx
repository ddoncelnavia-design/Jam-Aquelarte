import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

interface HeroProps {
  onExploreLines: () => void;
  onOpenWorkTogether: () => void;
  onExploreAbout: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenWorkTogether,
  onExploreAbout
}) => {
  const { hero } = useSiteContent();

  return (
    <section className="relative w-full min-h-[82vh] lg:min-h-[88vh] bg-[#303069] text-[#FFEFE0] overflow-hidden flex flex-col justify-center py-16 sm:py-20">
      
      {/* Fondo Atmosférico con Halos de Luz Difusos */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <SmartImage
          src={hero.photoUrl}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-125 filter blur-3xl opacity-25"
        />
        <div className="absolute -top-32 -left-32 w-[650px] h-[650px] rounded-full halo-violeta filter blur-3xl opacity-80" />
        <div className="absolute bottom-0 right-0 w-[550px] h-[550px] rounded-full halo-mostaza filter blur-3xl opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#303069] via-[#303069]/60 to-transparent" />
      </div>

      {/* Geometría Mística en Segundo Plano */}
      <div className="absolute -bottom-24 -right-24 w-[600px] h-[600px] opacity-15 pointer-events-none select-none z-10">
        <img
          src="/images/aquelarte/graphics/mystic_sun_700.svg"
          alt=""
          className="w-full h-full text-[#D8982A]"
          aria-hidden="true"
        />
      </div>

      {/* Composición Principal: Texto Monumental + Fotografía Centrada sin Cortes */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Lado Izquierdo: Titular y Llamados a la Acción */}
          <div className="lg:col-span-7 space-y-8">
            <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.3em] text-[#D8982A] font-semibold block">
              {hero.eyebrow}
            </span>

            <h1 className="text-poster font-serif font-normal text-[#FFEFE0] leading-[0.88] tracking-tight">
              <span className="block">{hero.titleLine1}</span>
              <span className="block italic text-[#D8982A] pt-2">{hero.titleLine2}</span>
            </h1>

            <p className="text-base sm:text-xl font-serif text-[#FFEFE0]/90 font-light leading-relaxed max-w-xl">
              {hero.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5 sm:gap-6 text-xs sm:text-sm font-sans uppercase tracking-widest">
              <button
                onClick={onOpenWorkTogether}
                className="bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0] px-8 py-4 font-bold transition-all duration-300 cursor-pointer flex items-center gap-2.5 rounded-full shadow-xl hover:scale-102 active:scale-98"
              >
                <span>{hero.ctaPrimaryLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreAbout}
                className="text-[#FFEFE0] hover:text-[#D8982A] border-b border-[#FFEFE0]/50 hover:border-[#D8982A] py-3.5 font-semibold transition-colors cursor-pointer"
              >
                {hero.ctaSecondaryLabel}
              </button>
            </div>
          </div>

          {/* Lado Derecho: Fotografía en Proporción Nativa (3:4) con Personaje Completamente Centrado */}
          <div className="lg:col-span-5 relative">
            <div className="relative border-2 border-[#D8982A]/40 shadow-2xl rounded-2xl overflow-hidden aspect-[3/4] max-h-[560px] mx-auto bg-[#1c1a24]">
              <SmartImage
                src={hero.photoUrl}
                alt={hero.photoAlt}
                fallbackLabel={hero.photoBadge}
                className="w-full h-full object-cover object-[center_22%] filter saturate-[0.95] contrast-[1.05]"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#303069]/80 via-transparent to-transparent opacity-60" />
              {hero.photoBadge && (
                <div className="absolute bottom-4 left-5 text-xs sm:text-sm font-sans uppercase tracking-widest text-[#D8982A] font-bold bg-black/60 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  {hero.photoBadge}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

