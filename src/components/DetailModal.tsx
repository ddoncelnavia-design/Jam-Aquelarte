import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { ExperienceItem, WorkLine, ActionRouteType } from '../types';
import { ACTION_ROUTES } from '../data/aquelarteData';
import { MoonPhaseIcon } from './MysticAccents';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  experience?: ExperienceItem | null;
  workLine?: WorkLine | null;
  mode: 'experience' | 'workLine' | 'workTogether';
  onNavigateToRoute: (route: ActionRouteType) => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({
  isOpen,
  onClose,
  experience,
  workLine,
  mode,
  onNavigateToRoute
}) => {
  // Bloquear el scroll de la página de fondo y mantener al usuario en la misma posición al cerrar
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
        window.scrollTo({ top: scrollY });
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative bg-[#FFEFE0] text-[#1c1a24] w-full max-w-2xl rounded-sm border border-[#D8982A]/40 shadow-2xl p-6 sm:p-8 animate-fadeIn">
        
        {/* Botón Cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#303069] hover:bg-[#303069]/10 rounded-full transition-colors cursor-pointer"
          aria-label="Cerrar ventana modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal de Experiencia */}
        {mode === 'experience' && experience && (
          <div className="space-y-6">
            
            {/* Retorno natural */}
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-xs font-sans text-[#303069] hover:text-[#893B68] transition-colors cursor-pointer border-b border-transparent hover:border-[#893B68]"
            >
              <span>← Volver a experiencias</span>
            </button>

            <div className="space-y-1 pr-8">
              <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#893B68]">
                {experience.lineName} · Cali
              </span>
              <h3 className="text-3xl font-serif font-bold text-[#303069]">
                {experience.name}
              </h3>
            </div>

            <p className="text-base font-serif italic text-[#303069]/90 border-l-2 border-[#D8982A] pl-3 py-1">
              "{experience.formatDescription}"
            </p>

            <div className="space-y-4 text-xs font-sans text-[#1c1a24]/90 bg-[#EEEDED]/70 p-4 rounded-sm border border-[#303069]/10">
              <div>
                <strong className="text-[#003909] block uppercase tracking-wider text-[10px] mb-0.5">
                  Para quiénes es:
                </strong>
                <p>{experience.targetAudience}</p>
              </div>

              <div>
                <strong className="text-[#893B68] block uppercase tracking-wider text-[10px] mb-0.5">
                  Dónde suele suceder:
                </strong>
                <p>{experience.potentialHosts.join(' · ')}</p>
              </div>

              <div>
                <strong className="text-[#303069] block uppercase tracking-wider text-[10px] mb-0.5">
                  Cómo sumarte:
                </strong>
                <p>
                  Puedes asistir libremente a las convocatorias abiertas de nuestra comunidad o coordinar con nosotrxs para llevarla a tu biblioteca, colegio o espacio cultural.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#303069]/10 pt-4">
              <button
                onClick={onClose}
                className="text-xs font-sans text-[#303069] hover:text-[#893B68] underline cursor-pointer"
              >
                ← Volver a experiencias
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigateToRoute('contrata');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68] px-5 py-2.5 rounded-sm text-xs font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Hagamos algo así juntxs</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D8982A]" />
              </button>
            </div>
          </div>
        )}

        {/* Modal de Línea de Trabajo */}
        {mode === 'workLine' && workLine && (
          <div className="space-y-6">
            <div className="space-y-1 pr-8">
              <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#893B68]">
                Línea {workLine.number} · {workLine.badgeText}
              </span>
              <h3 className="text-3xl font-serif font-bold text-[#303069]">
                {workLine.title}
              </h3>
            </div>

            <p className="text-base font-serif text-[#303069]/90">
              {workLine.shortDesc}
            </p>

            <div className="space-y-3">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#003909] block">
                Lo que hacemos en esta línea:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans text-[#1c1a24]/90">
                {workLine.includes.map((item, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#893B68] font-bold">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#303069] text-[#FFEFE0] rounded-sm text-xs font-sans space-y-2">
              <span className="text-[10px] uppercase tracking-wider text-[#D8982A] font-bold block">
                Con quiénes nos encontramos:
              </span>
              <p className="text-[#FFEFE0]/80">
                {workLine.developedWith.join(' · ')}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={onClose}
                className="text-xs font-sans text-[#303069] underline cursor-pointer"
              >
                Cerrar
              </button>

              <button
                onClick={() => {
                  onClose();
                  onNavigateToRoute('aliado');
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#893B68] text-[#FFEFE0] hover:bg-[#303069] px-5 py-2.5 rounded-sm text-xs font-sans font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <span>Creemos algo en esta línea</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D8982A]" />
              </button>
            </div>
          </div>
        )}

        {/* Modal Trabajemos Juntxs */}
        {mode === 'workTogether' && (
          <div className="space-y-6">
            <div className="space-y-2 pr-8">
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#893B68] font-semibold">
                <MoonPhaseIcon className="w-4 h-4 text-[#D8982A]" />
                <span>Caminos de Encuentro</span>
              </div>
              <h3 className="text-3xl font-serif font-bold text-[#303069]">
                Trabajemos Juntxs
              </h3>
              <p className="text-sm font-sans text-[#303069]/80">
                Elige cómo te gustaría encontrarnos o sumarte:
              </p>
            </div>

            <div className="space-y-2.5">
              {ACTION_ROUTES.map((route) => (
                <button
                  key={route.id}
                  onClick={() => {
                    onClose();
                    onNavigateToRoute(route.id);
                  }}
                  className="w-full text-left p-4 rounded-sm border border-[#303069]/15 hover:border-[#893B68] hover:bg-[#EEEDED]/60 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-sans uppercase tracking-wider font-bold text-[#893B68]">
                      {route.subtitle}
                    </span>
                    <div className="text-base font-serif font-bold text-[#303069] group-hover:text-[#893B68]">
                      {route.title}
                    </div>
                    <div className="text-xs font-sans text-[#303069]/70 line-clamp-1">
                      {route.description}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#893B68] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 ml-3" />
                </button>
              ))}
            </div>

            <div className="pt-2 text-center text-xs font-sans text-[#303069]/60">
              Fundación Cultural Aquelarte · Cali, Colombia
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
