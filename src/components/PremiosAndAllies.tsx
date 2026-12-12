import React, { useState } from 'react';
import { Award, Handshake, BookOpen, Calendar, ShieldCheck, Share2 } from 'lucide-react';
import { BotanicalTwig } from './MysticAccents';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

interface PremiosAndAlliesProps {
  onOpenBecomeAlly: () => void;
}

const PILLARS_CONFIG = {
  estimulos: {
    label: 'Estímulos & Convocatorias',
    badgeClass: 'bg-[#003909] text-[#D8982A] border-[#D8982A]/30',
    icon: Award
  },
  formacion: {
    label: 'Formación & Fortalecimiento',
    badgeClass: 'bg-[#303069] text-[#FFEFE0] border-[#FFEFE0]/20',
    icon: BookOpen
  },
  redes: {
    label: 'Redes & Articulación',
    badgeClass: 'bg-[#893B68] text-[#FFEFE0] border-[#FFEFE0]/20',
    icon: Share2
  },
  consolidacion: {
    label: 'Consolidación Institucional',
    badgeClass: 'bg-[#D8982A] text-[#003909] border-[#003909]/20',
    icon: ShieldCheck
  }
};

export const PremiosAndAllies: React.FC<PremiosAndAlliesProps> = ({ onOpenBecomeAlly }) => {
  const { allies, stimuli } = useSiteContent();
  const [selectedYear, setSelectedYear] = useState<'all' | number>('all');

  const activeAllies = allies.filter((a) => a.active);
  const availableYears = Array.from(new Set(stimuli.map((s) => s.year))).sort((a, b) => b - a);

  const filteredProjects = stimuli.filter((project) => {
    return selectedYear === 'all' || project.year === selectedYear;
  });

  const yearsToRender = selectedYear === 'all' ? availableYears : [selectedYear];

  const getYearHeaderInfo = (yr: number) => {
    if (yr === 2024) {
      return {
        title: 'Inicios de Circulación & Redes',
        subtitle: 'Apertura de estímulos distritales e integración a la red literaria nacional.',
      };
    }
    if (yr === 2025) {
      return {
        title: 'Cualificación & Territorio',
        subtitle: 'Formación artística comunitaria y pedagogía en el territorio.',
      };
    }
    if (yr === 2026) {
      return {
        title: 'Consolidación Institucional & Expansión',
        subtitle: 'Formalización institucional como ESAL, estímulos distritales, Festival Internacional de Poesía y aceleración comunitaria.',
      };
    }
    return {
      title: `Trayectoria & Reconocimientos ${yr}`,
      subtitle: 'Proyectos, alianzas y convocatorias seleccionadas.',
    };
  };

  return (
    <section id="aliados" className="w-full bg-[#FFEFE0] text-[#1c1a24] py-20 sm:py-32 px-6 sm:px-12 lg:px-16 border-b border-[#303069]/20 paper-grain overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* SECCIÓN 1: ALIADOS */}
        <div className="space-y-12 sm:space-y-16">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#003909] font-semibold">
                <Handshake className="w-4 h-4 text-[#D8982A]" />
                <span>Tejido Cultural</span>
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#303069] leading-none">
                Aliados
              </h2>
              <p className="text-base sm:text-lg font-serif text-[#303069]/80 font-light max-w-xl pt-1">
                Organizaciones, instituciones, proyectos editoriales y espacios culturales con los que Aquelarte ha trabajado y tejido procesos vivos en Cali y el país.
              </p>
            </div>

            <button
              onClick={onOpenBecomeAlly}
              className="bg-[#003909] text-[#FFEFE0] hover:bg-[#893B68] px-6 py-3.5 text-xs sm:text-sm font-sans font-bold uppercase tracking-widest rounded-full transition-all duration-300 cursor-pointer self-start lg:self-auto shrink-0 shadow-sm hover:shadow-md"
            >
              Proponer Alianza →
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-8 lg:gap-x-10 gap-y-8 sm:gap-y-12 py-6 max-w-6xl mx-auto">
            {activeAllies.map((logo) => (
              <div
                key={logo.id}
                className="flex items-center justify-center w-[148px] sm:w-[200px] lg:w-[215px] h-24 sm:h-[116px] p-1 group transition-transform duration-300 hover:scale-105"
                title={logo.name}
              >
                <SmartImage
                  src={logo.src}
                  alt={logo.alt || logo.name}
                  fallbackLabel={logo.name}
                  className={`${logo.maxClass || 'h-[70px] sm:h-[84px] w-auto max-w-full'} object-contain filter contrast-[1.08] opacity-90 group-hover:opacity-100 ${logo.noMultiply ? '' : 'mix-blend-multiply '}transition-all duration-300 select-none`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>

        {/* SECCIÓN 2: ESTÍMULOS, FORMACIÓN, REDES & CONSOLIDACIÓN */}
        <div className="space-y-10 pt-4">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold">
                <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
                <span>Trayectoria, Respaldo & Reconocimientos</span>
              </div>
              <h3 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#303069] leading-tight">
                Estímulos & Memorias
              </h3>
              <p className="text-sm sm:text-base font-serif text-[#303069]/80 font-light leading-relaxed pt-1">
                Proyectos seleccionados en convocatorias distritales, procesos de cualificación pedagógica comunitaria, articulación a redes nacionales e hito de consolidación jurídica tras seis años de labor continua.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto shrink-0 pt-2">
              <button
                onClick={() => { setSelectedYear('all'); }}
                className={`px-4 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                  selectedYear === 'all'
                    ? 'bg-[#303069] text-[#FFEFE0] font-bold shadow-sm'
                    : 'bg-white/70 text-[#303069] hover:bg-white border border-[#303069]/15'
                }`}
              >
                Cronología Completa
              </button>
              {availableYears.map((yr) => (
                <button
                  key={yr}
                  onClick={() => { setSelectedYear(yr); }}
                  className={`px-4 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                    selectedYear === yr
                      ? 'bg-[#D8982A] text-[#003909] font-bold shadow-sm'
                      : 'bg-white/70 text-[#303069] hover:bg-white border border-[#303069]/15'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-14">
            {yearsToRender.map((yr) => {
              const projectsInYear = filteredProjects.filter((p) => p.year === yr);
              if (projectsInYear.length === 0) return null;
              const info = getYearHeaderInfo(yr);

              return (
                <div key={yr} className="space-y-6">
                  
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-1">
                    <div className="flex items-center gap-3">
                      <div className="px-3.5 py-1 rounded-md bg-[#303069] text-[#D8982A] font-mono font-bold text-sm tracking-widest flex items-center gap-1.5 shadow-sm">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>AÑO {yr}</span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-serif text-[#303069] font-normal">
                        {info.title}
                      </h4>
                    </div>

                    <span className="text-xs sm:text-sm font-serif italic text-[#303069]/75 font-light">
                      {info.subtitle}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                    {projectsInYear.map((project) => {
                      const cfg = PILLARS_CONFIG[project.pillar] || PILLARS_CONFIG.estimulos;
                      const IconComponent = cfg.icon;

                      if (project.featured) {
                        return (
                          <div
                            key={project.id}
                            className="md:col-span-2 lg:col-span-3 p-6 sm:p-8 rounded-2xl bg-[#003909] text-[#FFEFE0] border-2 border-[#D8982A]/60 shadow-xl space-y-4 relative overflow-hidden"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-2">
                                <span className="px-3 py-1 rounded-full text-xs font-sans font-bold uppercase tracking-wider bg-[#D8982A] text-[#003909] flex items-center gap-1.5 shadow-sm">
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  <span>{project.pillarLabel || cfg.label}</span>
                                </span>
                                <span className="text-xs font-mono text-[#D8982A] uppercase tracking-widest">
                                  {project.program}
                                </span>
                              </div>
                              <span className="text-xs font-mono text-[#FFEFE0]/70 uppercase tracking-widest">
                                Personería Jurídica · ESAL
                              </span>
                            </div>

                            <div className="space-y-2">
                              <h5 className="text-2xl sm:text-3xl font-serif text-[#FFEFE0] leading-snug">
                                {project.title}
                              </h5>
                              <p className="text-base sm:text-lg font-serif text-[#FFEFE0]/90 leading-relaxed font-light max-w-4xl">
                                {project.description}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#FFEFE0]/15 flex flex-wrap items-center justify-between gap-3 text-xs font-sans text-[#D8982A]">
                              <span className="font-semibold uppercase tracking-wider">
                                Formalización legal tras seis años de labor cultural continua
                              </span>
                              <span className="font-mono text-[#FFEFE0]/80">
                                Cali, Valle del Cauca
                              </span>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={project.id}
                          className="p-5 sm:p-6 rounded-2xl bg-white/70 hover:bg-white border border-[#303069]/15 hover:border-[#D8982A] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4 group"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider border ${cfg.badgeClass} flex items-center gap-1`}>
                                <IconComponent className="w-3 h-3" />
                                <span>{project.pillarLabel || cfg.label}</span>
                              </span>
                              <span className="font-mono text-xs font-bold text-[#893B68]">
                                {project.year}
                              </span>
                            </div>

                            <div className="text-xs font-mono uppercase tracking-wider text-[#303069]/70 pt-0.5 font-semibold">
                              {project.program}
                            </div>

                            <h5 className="text-base sm:text-lg font-serif font-semibold text-[#303069] group-hover:text-[#893B68] transition-colors leading-snug">
                              {project.title}
                            </h5>

                            <p className="text-xs sm:text-sm font-serif text-[#303069]/85 leading-relaxed font-light">
                              {project.description}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-[#303069]/10 flex items-center justify-between text-[11px] font-mono text-[#303069]/60">
                            <span>Convocatoria oficial</span>
                            <span className="text-[#003909] font-sans font-bold uppercase tracking-wider">
                              Seleccionado
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

