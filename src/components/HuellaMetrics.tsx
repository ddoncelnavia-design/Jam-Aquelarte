import React from 'react';
import { BotanicalTwig } from './MysticAccents';
import { Sparkles, Users, Mic, Compass } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

const METRIC_ICONS = [Users, Sparkles, Mic, Compass];

export const HuellaMetrics: React.FC = () => {
  const { huella } = useSiteContent();

  return (
    <section id="huella" className="w-full bg-[#303069] text-[#FFEFE0] py-20 sm:py-32 px-6 sm:px-12 lg:px-16 border-b border-[#D8982A]/30 relative overflow-hidden paper-grain-dark">
      
      {/* Halos de Luz Difuminados */}
      <div className="absolute top-10 left-10 w-[600px] h-[600px] rounded-full halo-violeta filter blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full halo-mostaza filter blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        
        <div className="flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
          <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
          <span>{huella.eyebrow}</span>
        </div>

        {/* 6+ AÑOS CREANDO COMUNIDAD & TRAYECTORIA CULTURAL */}
        <div className="pb-6 sm:pb-8">
          <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-10">
            {/* Cifra Monumental */}
            <div className="text-7xl sm:text-9xl lg:text-[11rem] font-serif font-light text-[#FFEFE0] tracking-tighter leading-none shrink-0 flex items-baseline select-none">
              {huella.yearsNumber}<span className="text-[#D8982A] font-serif font-normal -ml-1 sm:-ml-2">+</span>
            </div>

            {/* Texto Directamente Integrado al Número */}
            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-serif font-normal text-[#FFEFE0] leading-[0.95] tracking-tight">
                {huella.headlineLine1} <br />
                <span className="italic font-semibold text-[#D8982A]">{huella.headlineLine2}</span>.
              </h2>

              <div className="text-sm sm:text-base font-sans uppercase tracking-[0.2em] text-[#D8982A] font-semibold pt-1">
                {huella.timelineLabel}
              </div>

              <p className="text-base sm:text-lg font-serif text-[#FFEFE0]/80 font-light max-w-xl leading-relaxed">
                {huella.description}
              </p>
            </div>
          </div>
        </div>

        {/* Fotografía Real y Cifras Definitivas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Fotografía de comunidad */}
          <div className="lg:col-span-5">
            <div className="border border-[#FFEFE0]/30 shadow-2xl overflow-hidden aspect-[3/4] max-h-[480px] max-w-[400px] mx-auto rounded-2xl bg-[#003909]">
              <SmartImage
                src={huella.photoUrl}
                alt={huella.photoAlt}
                fallbackLabel={huella.photoCaption}
                className="w-full h-full object-cover object-center filter saturate-[0.95]"
                loading="lazy"
              />
            </div>
            <span className="text-xs sm:text-sm font-sans text-[#FFEFE0]/70 italic mt-2.5 block text-center">
              {huella.photoCaption}
            </span>
          </div>

          {/* Cifras Definitivas */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pl-0">
            {huella.metrics.map((metric, idx) => {
              const IconComp = METRIC_ICONS[idx % METRIC_ICONS.length];
              const isTextMetric = metric.value.length > 10;
              return (
                <div key={idx} className="space-y-2 p-5 rounded-xl bg-[#FFEFE0]/5 border border-[#FFEFE0]/10 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[#D8982A]">
                      <span className="text-xs font-sans uppercase tracking-[0.2em] font-bold">
                        {metric.label}
                      </span>
                      <IconComp className="w-4 h-4 opacity-80 shrink-0" />
                    </div>
                    <div
                      className={`${
                        isTextMetric
                          ? 'text-2xl sm:text-3xl leading-snug'
                          : 'text-3xl sm:text-4xl lg:text-5xl'
                      } font-serif text-[#FFEFE0] font-normal pt-1`}
                    >
                      {metric.value}
                      {metric.accentSuffix && <span className="text-[#D8982A]">{metric.accentSuffix}</span>}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-sans text-[#FFEFE0]/80 font-light leading-relaxed pt-1.5">
                    {metric.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
};

