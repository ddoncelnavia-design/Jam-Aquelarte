import React, { useState, useRef } from 'react';
import { BotanicalTwig } from './MysticAccents';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

export const Manifesto: React.FC = () => {
  const { manifesto } = useSiteContent();
  const [activeConceptIndex, setActiveConceptIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const principles = manifesto.principles;
  const safeIndex = principles.length > 0 ? Math.min(activeConceptIndex, principles.length - 1) : 0;
  const activeConcept = principles[safeIndex];

  const handlePrev = () => {
    if (principles.length === 0) return;
    setActiveConceptIndex((prev) => (prev === 0 ? principles.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (principles.length === 0) return;
    setActiveConceptIndex((prev) => (prev >= principles.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <section id="somos" className="relative bg-[#003909] text-[#FFEFE0] py-20 sm:py-32 overflow-hidden paper-grain-dark border-b border-[#D8982A]/30">
      
      {/* Atmósfera difusa */}
      <SmartImage
        src={manifesto.photoUrl}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-125 filter blur-3xl opacity-20 pointer-events-none"
      />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full halo-verde filter blur-3xl opacity-60 pointer-events-none" />

      {/* Geometría mística */}
      <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] opacity-15 pointer-events-none select-none z-0">
        <img
          src="/images/aquelarte/graphics/mystic_sun_700.svg"
          alt=""
          className="w-full h-full text-[#D8982A]"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10 space-y-12 sm:space-y-16">
        
        {/* Doble Página Editorial: Foto + Declaración */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Lado Izquierdo: Fotografía Real con encuadre object-center para Personajes Íntegros */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-[#D8982A]/40 shadow-2xl overflow-hidden aspect-[3/4] rounded-xl bg-[#003909]">
              <SmartImage
                src={manifesto.photoUrl}
                alt={manifesto.photoAlt}
                fallbackLabel={manifesto.photoCaption}
                className="w-full h-full object-cover object-center filter saturate-[0.95] contrast-[1.05]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#003909]/90 via-transparent to-transparent opacity-75" />
              <div className="absolute bottom-5 left-5 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold">
                {manifesto.photoCaption}
              </div>
            </div>
          </div>

          {/* Lado Derecho: Titular y Sentido con Tipografía Amplia */}
          <div className="lg:col-span-7 space-y-6 lg:pl-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
                <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
                <span>{manifesto.eyebrow}</span>
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#FFEFE0] leading-[0.92] tracking-tight">
                <span className="block">{manifesto.titleLine1}</span>
                <span className="block italic text-[#D8982A]">{manifesto.titleLine2}</span>
                <span className="block text-3xl sm:text-5xl font-light text-[#FFEFE0]/90 pt-1 font-serif">
                  {manifesto.titleLine3}
                </span>
              </h2>

              <p className="text-lg sm:text-xl font-serif text-[#FFEFE0]/90 font-light leading-relaxed max-w-xl">
                {manifesto.introText}
              </p>
            </div>
          </div>

        </div>

        {/* VISUALIZACIÓN DINÁMICA DE PRINCIPIOS MODERNA */}
        {activeConcept && (
          <div className="pt-4 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold block">
                  Principios que nos guían
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-[#D8982A]/90">
                  Principio 0{safeIndex + 1} de 0{principles.length} · {activeConcept.title}
                </span>
              </div>

              {/* Controles Modernos Circulares */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full bg-[#FFEFE0]/10 border border-[#D8982A]/40 text-[#FFEFE0] hover:bg-[#D8982A] hover:text-[#003909] transition-all flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95"
                  aria-label="Principio anterior"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="h-10 px-4 rounded-full bg-[#D8982A] text-[#003909] font-sans font-bold text-xs sm:text-sm hover:bg-[#FFEFE0] transition-all flex items-center gap-2 cursor-pointer hover:scale-105 active:scale-95"
                  aria-label="Siguiente principio"
                >
                  <span>Siguiente</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tarjeta Dinámica Enfocada con Swipe en Móviles */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="bg-[#FFEFE0]/10 border border-[#D8982A]/40 p-6 sm:p-10 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-xl backdrop-blur-sm"
            >
              
              <div className="md:col-span-5 pb-2 md:pb-0 md:pr-6 space-y-2">
                <span className="font-mono text-xs sm:text-sm text-[#D8982A] tracking-widest font-bold block">
                  PRINCIPIO 0{safeIndex + 1}
                </span>
                <h3 className="text-3xl sm:text-5xl font-serif font-bold text-[#FFEFE0] leading-none">
                  {activeConcept.title}
                </h3>
                <div className="text-base sm:text-lg font-serif italic text-[#D8982A] pt-1">
                  "{activeConcept.description}"
                </div>
              </div>

              <div className="md:col-span-7 md:pl-4">
                <p className="text-base sm:text-xl font-serif text-[#FFEFE0] leading-relaxed font-light">
                  {activeConcept.detail}
                </p>
              </div>

            </div>

            {/* Navegación simple sin repetir títulos */}
            <div className="flex items-center justify-center sm:justify-start gap-2 pt-2 flex-wrap">
              {principles.map((c, i) => (
                <React.Fragment key={c.id || i}>
                  {i > 0 && <span className="text-[#FFEFE0]/30 select-none text-xs">·</span>}
                  <button
                    type="button"
                    onClick={() => setActiveConceptIndex(i)}
                    className={`w-9 h-9 rounded-full font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
                      i === safeIndex
                        ? 'bg-[#D8982A] text-[#003909] shadow-md scale-105'
                        : 'bg-[#FFEFE0]/10 text-[#FFEFE0]/75 hover:bg-[#FFEFE0]/20 hover:text-[#FFEFE0]'
                    }`}
                    aria-label={`Ir al principio ${i + 1}`}
                  >
                    {i + 1}
                  </button>
                </React.Fragment>
              ))}
            </div>

          </div>
        )}

        {/* ELEMENTOS INSTITUCIONALES: MISIÓN, VISIÓN Y MANIFIESTO */}
        <div className="space-y-8 pt-4">
          
          {/* Misión y Visión 2040 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 bg-[#FFEFE0]/5 rounded-2xl border border-[#D8982A]/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#D8982A] font-bold">
                <span>{manifesto.missionTitle}</span>
              </div>
              <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/90 leading-relaxed font-light">
                {manifesto.missionText}
              </p>
            </div>

            <div className="p-6 sm:p-8 bg-[#FFEFE0]/5 rounded-2xl border border-[#D8982A]/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#D8982A] font-bold">
                <span>{manifesto.visionTitle}</span>
              </div>
              <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/90 leading-relaxed font-light">
                {manifesto.visionText}
              </p>
            </div>
          </div>

          {/* Tercer Elemento: Manifiesto Aquelarte */}
          <div className="p-8 sm:p-12 bg-[#003909]/60 rounded-2xl border border-[#D8982A]/40 space-y-6 shadow-2xl relative overflow-hidden paper-grain">
            <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold">
              <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
              <span>{manifesto.manifestoTitle}</span>
            </div>

            <h3 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FFEFE0] leading-[1.05]">
              {manifesto.manifestoHeadlineStart} <span className="italic font-semibold text-[#D8982A]">{manifesto.manifestoHeadlineHighlight}</span>.
            </h3>

            <div className="space-y-4 text-base sm:text-lg lg:text-xl font-serif text-[#FFEFE0]/95 font-light leading-relaxed max-w-4xl">
              {manifesto.manifestoParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-lg sm:text-2xl font-serif italic font-semibold text-[#D8982A]">
                {manifesto.manifestoClosing}
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

