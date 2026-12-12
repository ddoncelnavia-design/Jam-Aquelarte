import React, { useState, useRef } from 'react';
import { FileText, ArrowLeft, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

export const ArchivoSection: React.FC = () => {
  const { archiveItems } = useSiteContent();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (archiveItems.length === 0) return null;

  const safeIndex = Math.min(currentIndex, archiveItems.length - 1);
  const currentItem = archiveItems[safeIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? archiveItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= archiveItems.length - 1 ? 0 : prev + 1));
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
    <section className="w-full bg-[#FFEFE0] text-[#1c1a24] py-20 sm:py-32 px-6 sm:px-12 lg:px-16 paper-grain overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-14">
        
        {/* Cabecera con Contador Dinámico */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#893B68] font-semibold">
              <FileText className="w-4 h-4 text-[#D8982A]" />
              <span>Memoria Viva · Archivo Fotográfico</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-serif font-normal text-[#303069] leading-[0.95]">
              El archivo vivo: <br />
              <span className="italic font-semibold text-[#893B68]">momentos, papel y comunidad</span>.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-full bg-white/80 border border-[#303069]/15 shadow-sm text-xs sm:text-sm font-mono font-bold text-[#893B68]">
              {String(safeIndex + 1).padStart(2, '0')} / {String(archiveItems.length).padStart(2, '0')}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white text-[#303069] hover:bg-[#893B68] hover:text-white border border-[#303069]/15 shadow-sm flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
                aria-label="Fotografía anterior"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white text-[#303069] hover:bg-[#893B68] hover:text-white border border-[#303069]/15 shadow-sm flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
                aria-label="Siguiente fotografía"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Visor Dinámico Principal */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          
          <div className="lg:col-span-8">
            <div className="border border-[#303069]/25 shadow-2xl overflow-hidden bg-[#1c1a24] aspect-[4/3] sm:aspect-[16/10] rounded-2xl relative group">
              <SmartImage
                key={currentItem.id}
                src={currentItem.src}
                alt={currentItem.caption}
                fallbackLabel={currentItem.place}
                className="w-full h-full object-cover object-center filter saturate-[0.95] animate-fadeIn transition-transform duration-700 group-hover:scale-102"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#303069]/90 via-[#303069]/20 to-transparent opacity-85" />
              
              <div className="absolute bottom-5 left-6 right-6 text-[#FFEFE0] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.2em] text-[#D8982A] font-bold block">
                    {currentItem.place}
                  </span>
                  <p className="font-serif italic text-lg sm:text-2xl text-[#FFEFE0] leading-snug">
                    "{currentItem.caption}"
                  </p>
                </div>
                <span className="font-mono text-xs sm:text-sm text-[#FFEFE0]/80 shrink-0 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm self-start sm:self-auto">
                  {currentItem.year}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="border-l-3 border-[#D8982A] pl-5 space-y-2">
              <span className="text-xs sm:text-sm font-sans uppercase tracking-widest text-[#893B68] font-bold block">
                Memoria Colectiva
              </span>
              <p className="text-lg sm:text-xl font-serif italic text-[#303069] leading-relaxed">
                "Editar y registrar es abrir un territorio físico para que las historias de los barrios y las nuevas voces no se pierdan en el tiempo."
              </p>
            </div>

            {/* Tira de Miniaturas Moderna */}
            <div className="space-y-2.5 pt-2">
              <span className="text-xs sm:text-sm font-sans uppercase tracking-wider text-[#303069]/70 font-semibold block">
                Explorar el archivo fotográfico:
              </span>
              <div className="grid grid-cols-4 gap-2.5">
                {archiveItems.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`aspect-square overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                      idx === safeIndex
                        ? 'border-[#893B68] scale-105 shadow-md ring-2 ring-[#893B68]/30'
                        : 'border-transparent opacity-65 hover:opacity-100 hover:scale-102'
                    }`}
                  >
                    <SmartImage
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

