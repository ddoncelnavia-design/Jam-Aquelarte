import React, { useState, useRef } from 'react';
import { WorkLine } from '../types';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { BotanicalTwig } from './MysticAccents';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

interface WorkLinesProps {
  onSelectLineForProposal: (line: WorkLine) => void;
}

const HALO_BY_ID: Record<string, string> = {
  creacion: 'halo-rosa',
  circulacion: 'halo-violeta',
  lectura: 'halo-verde',
  editorial: 'halo-mostaza',
  gestion: 'halo-verde',
};

export const WorkLines: React.FC<WorkLinesProps> = ({ onSelectLineForProposal }) => {
  const { workLines } = useSiteContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (workLines.length === 0) return null;

  const safeIndex = Math.min(currentIndex, workLines.length - 1);
  const currentLine = workLines[safeIndex];
  const currentHalo = HALO_BY_ID[currentLine.id] || 'halo-violeta';

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? workLines.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= workLines.length - 1 ? 0 : prev + 1));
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
    <section id="que-hacemos" className="w-full bg-[#FFEFE0] text-[#1c1a24] py-20 sm:py-32 px-6 sm:px-12 lg:px-16 border-b border-[#303069]/20 relative paper-grain overflow-hidden">
      
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-14 relative z-10">
        
        {/* Cabecera Principal con Tipografía Generosa */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#893B68] font-semibold">
              <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
              <span>Qué Hacemos · Cinco Líneas de Trabajo</span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#303069] leading-[0.92]">
              Cinco líneas de trabajo, <br />
              <span className="italic font-semibold text-[#893B68]">un mismo cuerpo vivo</span>.
            </h2>
          </div>

          <div className="space-y-1 text-left md:text-right">
            <span className="font-mono text-xs uppercase tracking-widest text-[#893B68] font-bold block">
              Línea 0{safeIndex + 1} de 0{workLines.length}
            </span>
            <p className="text-sm sm:text-base font-serif italic text-[#303069]/80 max-w-xs font-light">
              Procesos situados, creación y pedagogía comunitaria.
            </p>
          </div>
        </div>

        {/* NAVEGACIÓN SENCILLA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2 sm:gap-3">
            {workLines.map((line, idx) => (
              <React.Fragment key={line.id}>
                {idx > 0 && <span className="text-[#303069]/30 select-none text-xs">·</span>}
                <button
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-9 h-9 rounded-full font-mono text-xs sm:text-sm font-bold transition-all flex items-center justify-center cursor-pointer ${
                    idx === safeIndex
                      ? 'bg-[#893B68] text-[#FFEFE0] shadow-md scale-105'
                      : 'bg-white/80 text-[#303069]/80 hover:bg-white hover:text-[#303069] border border-[#303069]/15'
                  }`}
                  aria-label={`Ir a línea ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white text-[#303069] hover:bg-[#893B68] hover:text-white shadow-sm border border-[#303069]/15 transition-all flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Línea anterior"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="h-10 px-4 rounded-full bg-[#303069] text-white hover:bg-[#893B68] shadow-sm transition-all flex items-center gap-2 text-xs sm:text-sm font-sans font-bold cursor-pointer hover:scale-105 active:scale-95"
              aria-label="Siguiente línea"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-4 h-4 text-[#D8982A]" />
            </button>
          </div>
        </div>

        {/* CONTENEDOR MODERNO DEL SLIDER */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative bg-white/70 backdrop-blur-sm border border-[#303069]/20 rounded-2xl shadow-2xl p-6 sm:p-10 lg:p-14 transition-all duration-500 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Lado Contenido */}
            <div className="lg:col-span-6 space-y-6">
              
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-5xl sm:text-6xl text-[#893B68] font-light">
                    {currentLine.number}
                  </span>
                  <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] font-bold bg-[#303069] text-[#FFEFE0] px-3 py-1 rounded-full">
                    {currentLine.badgeText}
                  </span>
                </div>

                <h3 className="text-3xl sm:text-5xl font-serif text-[#303069] leading-tight">
                  {currentLine.title}
                </h3>
              </div>

              <p className="text-lg sm:text-2xl font-serif italic text-[#303069] leading-relaxed border-l-3 border-[#D8982A] pl-4 py-1">
                "{currentLine.shortDesc}"
              </p>

              {/* Lo que sucede en esta línea */}
              <div className="space-y-3 pt-2">
                <span className="text-xs sm:text-sm font-sans uppercase tracking-widest text-[#893B68] font-bold block">
                  Lo que sucede en esta línea:
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base font-sans text-[#1c1a24]/90">
                  {currentLine.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#D8982A] font-bold text-base leading-none">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => onSelectLineForProposal(currentLine)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68] px-7 py-3.5 text-sm font-sans font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg active:scale-98"
                >
                  <span>Creemos algo en esta línea</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D8982A]" />
                </button>
              </div>

            </div>

            {/* Lado Fotográfico */}
            <div className="lg:col-span-6 relative space-y-5">
              <div className={`absolute -inset-6 rounded-full ${currentHalo} filter blur-3xl opacity-40 pointer-events-none`} />

              <div className="relative border border-[#303069]/20 shadow-2xl overflow-hidden aspect-[3/4] max-h-[520px] max-w-[440px] mx-auto rounded-2xl bg-[#1c1a24] group">
                <SmartImage
                  key={currentLine.id}
                  src={currentLine.photoUrl}
                  alt={currentLine.photoCaption || currentLine.title}
                  fallbackLabel={currentLine.title}
                  className="w-full h-full object-cover object-center filter saturate-[0.95] animate-fadeIn transition-transform duration-700 group-hover:scale-102"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#303069]/85 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-4 left-5 right-5 text-[#FFEFE0] flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-serif italic text-sm sm:text-base text-[#FFEFE0] max-w-[80%] line-clamp-1">
                    {currentLine.photoCaption}
                  </span>
                  <span className="font-mono text-xs sm:text-sm text-[#D8982A] font-bold shrink-0">
                    0{safeIndex + 1} / 0{workLines.length}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

