import React from 'react';
import { Quote, Play } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

export const VocesMonumental: React.FC = () => {
  const { voces } = useSiteContent();

  return (
    <section id="voces" className="w-full bg-[#893B68] text-[#FFEFE0] py-24 sm:py-36 px-6 sm:px-12 lg:px-16 border-b border-[#FFEFE0]/20 relative overflow-hidden paper-grain-dark">
      
      {/* Halo de luz suave de fondo */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full halo-rosa filter blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full halo-mostaza filter blur-3xl opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Cabecera de la Sección */}
        <div className="flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
          <Quote className="w-4 h-4 text-[#D8982A]" />
          <span>{voces.eyebrow}</span>
        </div>

        {/* Composición Humana y Editorial: Gran Cita + Fotografía */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Lado Izquierdo: Cita Monumental y Enlace de Video */}
          <div className="lg:col-span-7 space-y-8">
            <blockquote className="text-2xl sm:text-4xl lg:text-[2.65rem] font-serif font-light text-[#FFEFE0] leading-[1.25] tracking-tight">
              {voces.quote}
            </blockquote>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="text-xl sm:text-2xl font-serif font-bold text-[#FFEFE0]">
                  {voces.authorName}
                </div>
                <div className="text-xs sm:text-sm font-sans uppercase tracking-[0.2em] text-[#D8982A] font-semibold">
                  {voces.authorRole}
                </div>
              </div>

              {voces.videoUrl && (
                <a
                  href={voces.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0] hover:text-[#003909] px-6 py-3.5 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider rounded-full transition-all duration-300 shadow-lg hover:shadow-xl self-start sm:self-auto group cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                  <span>{voces.ctaLabel}</span>
                </a>
              )}
            </div>
          </div>

          {/* Lado Derecho: Fotografía Real */}
          <div className="lg:col-span-5">
            <div className="relative border-2 border-[#D8982A]/30 shadow-2xl overflow-hidden aspect-[3/4] max-h-[520px] max-w-[420px] mx-auto rounded-2xl bg-[#303069] group">
              <SmartImage
                src={voces.photoUrl}
                alt={voces.photoAlt}
                fallbackLabel={voces.authorName}
                className="w-full h-full object-cover object-center filter saturate-[0.95] contrast-[1.05] group-hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#893B68]/85 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-sans text-[#FFEFE0] flex items-center justify-between">
                <span className="font-serif italic text-[#FFEFE0]/95">
                  {voces.photoCaption}
                </span>
                <span className="text-[#D8982A] font-mono text-xs">
                  {voces.locationLabel}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

