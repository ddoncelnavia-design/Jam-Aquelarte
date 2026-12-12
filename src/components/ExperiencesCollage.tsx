import React from 'react';
import { ExperienceItem } from '../types';
import { EditableExperience } from '../types/cms';
import { BotanicalTwig } from './MysticAccents';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

interface ExperiencesCollageProps {
  onSelectExperience: (item: ExperienceItem) => void;
  onOpenContractExperience: (item: ExperienceItem) => void;
}

const THEME_STYLES: Record<
  EditableExperience['themeColor'],
  {
    card: string;
    tag: string;
    title: string;
    body: string;
    detailBtn: string;
    ctaBtn: string;
    imageBorder: string;
    imageBg: string;
  }
> = {
  verde: {
    card: 'bg-[#003909] text-[#FFEFE0] border border-[#D8982A]/30',
    tag: 'text-[#D8982A]',
    title: 'text-[#FFEFE0]',
    body: 'text-[#FFEFE0]/90',
    detailBtn: 'text-[#D8982A]',
    ctaBtn: 'bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0]',
    imageBorder: 'border-[#FFEFE0]/20',
    imageBg: 'bg-[#003909]',
  },
  crema: {
    card: 'bg-[#FFEFE0] text-[#1c1a24] border border-[#303069]/25',
    tag: 'text-[#893B68]',
    title: 'text-[#303069]',
    body: 'text-[#303069]/85',
    detailBtn: 'text-[#893B68]',
    ctaBtn: 'bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68]',
    imageBorder: 'border-[#303069]/20',
    imageBg: 'bg-[#303069]/5',
  },
  violeta: {
    card: 'bg-[#303069] text-[#FFEFE0] border border-[#303069]/25',
    tag: 'text-[#D8982A]',
    title: 'text-[#FFEFE0]',
    body: 'text-[#FFEFE0]/85',
    detailBtn: 'text-[#D8982A]',
    ctaBtn: 'bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0]',
    imageBorder: 'border-[#FFEFE0]/20',
    imageBg: 'bg-[#303069]',
  },
  rosa: {
    card: 'bg-[#893B68] text-[#FFEFE0] border border-[#FFEFE0]/20',
    tag: 'text-[#D8982A]',
    title: 'text-[#FFEFE0]',
    body: 'text-[#FFEFE0]/90',
    detailBtn: 'text-[#D8982A]',
    ctaBtn: 'bg-[#303069] text-[#FFEFE0] hover:bg-[#FFEFE0] hover:text-[#303069]',
    imageBorder: 'border-[#FFEFE0]/25',
    imageBg: 'bg-[#303069]',
  },
};

export const ExperiencesCollage: React.FC<ExperiencesCollageProps> = ({
  onSelectExperience,
  onOpenContractExperience
}) => {
  const { experiences } = useSiteContent();
  const activeExperiences = experiences.filter((e) => e.active);

  const featuredItems = activeExperiences.filter((e) => e.layoutSlot === 'featured');
  const spotlightItems = activeExperiences.filter((e) => e.layoutSlot === 'spotlight');
  const cardItems = activeExperiences.filter((e) => e.layoutSlot === 'card');
  const wideItems = activeExperiences.filter((e) => e.layoutSlot === 'wide');
  const bottomItems = activeExperiences.filter((e) => e.layoutSlot === 'bottom');

  const featuredExp = featuredItems[0];
  const spotlightExp = spotlightItems[0];
  const extraFeaturedOrSpotlight = [
    ...featuredItems.slice(1),
    ...spotlightItems.slice(1),
  ];
  const allGridCards = [...cardItems, ...extraFeaturedOrSpotlight];

  return (
    <section id="experiencias" className="w-full bg-[#FFEFE0] text-[#1c1a24] py-16 sm:py-24 lg:py-28 px-5 sm:px-10 lg:px-16 paper-grain relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 relative z-10">
        
        {/* Cabecera Editorial */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-1">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#893B68] font-semibold">
              <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
              <span>Experiencias Vivas</span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-[#303069] leading-[0.92]">
              Momentos de tarima, <br />
              <span className="italic font-semibold text-[#893B68]">calle y encuentro</span>.
            </h2>
          </div>

          <p className="text-base sm:text-lg font-serif text-[#303069]/85 max-w-sm font-light leading-relaxed">
            Puedes sumarte a vivirlos en Cali o llevarlos a tu biblioteca, escuela, universidad o espacio cultural.
          </p>
        </div>

        {/* Composición estética nivelada */}
        <div className="space-y-6">
          
          {/* Fila 1: Encuentro Insignia + Artes Vivas */}
          {(featuredExp || spotlightExp) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {featuredExp && (
                <div
                  className={`${
                    spotlightExp ? 'lg:col-span-7' : 'lg:col-span-12'
                  } relative border border-[#303069]/30 shadow-xl overflow-hidden group min-h-[360px] sm:min-h-[420px] lg:min-h-0 rounded-xl bg-[#303069]`}
                >
                  <SmartImage
                    src={featuredExp.photoUrl}
                    alt={featuredExp.photoAlt || featuredExp.name}
                    fallbackLabel={featuredExp.name}
                    className="absolute inset-0 w-full h-full object-cover object-center filter saturate-[0.95] group-hover:scale-102 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#303069] via-[#303069]/55 to-transparent p-5 sm:p-8 flex flex-col justify-end text-[#FFEFE0]">
                    {featuredExp.categoryTag && (
                      <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold">
                        {featuredExp.categoryTag}
                      </span>
                    )}
                    <h3 className="text-3xl sm:text-5xl font-serif font-normal text-[#FFEFE0] leading-none pt-1.5">
                      {featuredExp.name}
                    </h3>
                    <p className="text-sm sm:text-base font-serif italic text-[#FFEFE0]/95 max-w-lg pt-2 font-light leading-relaxed">
                      {featuredExp.formatDescription}
                    </p>
                    {(featuredExp.hasDetailModal || featuredExp.ctaLabel) && (
                      <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-sans">
                        {featuredExp.hasDetailModal && (
                          <button
                            onClick={() => onSelectExperience(featuredExp)}
                            className="text-[#D8982A] hover:underline font-semibold cursor-pointer py-1"
                          >
                            Cómo sucede →
                          </button>
                        )}
                        {featuredExp.ctaLabel && (
                          <button
                            onClick={() => onOpenContractExperience(featuredExp)}
                            className="bg-[#D8982A] text-[#003909] px-5 py-2.5 font-bold uppercase tracking-wider cursor-pointer rounded-full hover:bg-[#FFEFE0] transition-colors"
                          >
                            {featuredExp.ctaLabel}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {spotlightExp && (
                <div
                  className={`${
                    featuredExp ? 'lg:col-span-5' : 'lg:col-span-12'
                  } ${THEME_STYLES[spotlightExp.themeColor].card} p-5 sm:p-6 flex flex-col justify-between gap-4 rounded-xl shadow-lg`}
                >
                  <div className="space-y-3">
                    {spotlightExp.categoryTag && (
                      <span className={`text-xs sm:text-sm font-sans uppercase tracking-[0.2em] ${THEME_STYLES[spotlightExp.themeColor].tag} font-bold block`}>
                        {spotlightExp.categoryTag}
                      </span>
                    )}
                    <div className={`aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden border ${THEME_STYLES[spotlightExp.themeColor].imageBorder} rounded-lg ${THEME_STYLES[spotlightExp.themeColor].imageBg}`}>
                      <SmartImage
                        src={spotlightExp.photoUrl}
                        alt={spotlightExp.photoAlt || spotlightExp.name}
                        fallbackLabel={spotlightExp.name}
                        className="w-full h-full object-cover object-center filter saturate-[0.95]"
                        loading="lazy"
                      />
                    </div>
                    <h4 className={`text-2xl sm:text-3xl font-serif ${THEME_STYLES[spotlightExp.themeColor].title} leading-tight`}>
                      {spotlightExp.name}
                    </h4>
                    <p className={`text-sm font-serif italic ${THEME_STYLES[spotlightExp.themeColor].body} leading-relaxed font-light`}>
                      {spotlightExp.formatDescription}
                    </p>
                  </div>

                  {(spotlightExp.hasDetailModal || spotlightExp.ctaLabel) && (
                    <div className="pt-1 flex flex-col items-start gap-2.5 text-xs sm:text-sm font-sans">
                      {spotlightExp.hasDetailModal && (
                        <button
                          onClick={() => onSelectExperience(spotlightExp)}
                          className={`${THEME_STYLES[spotlightExp.themeColor].detailBtn} hover:underline cursor-pointer font-semibold py-0.5 text-left`}
                        >
                          Cómo sucede →
                        </button>
                      )}
                      {spotlightExp.ctaLabel && (
                        <button
                          onClick={() => onOpenContractExperience(spotlightExp)}
                          className={`w-full sm:w-auto ${THEME_STYLES[spotlightExp.themeColor].ctaBtn} px-5 py-2.5 uppercase font-bold cursor-pointer rounded-full transition-colors text-center`}
                        >
                          {spotlightExp.ctaLabel}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Fila 2 y 3: Retícula uniforme de tarjetas */}
          {allGridCards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {allGridCards.map((exp) => {
                const palette = THEME_STYLES[exp.themeColor] || THEME_STYLES.verde;
                const hasDualPhotos = Boolean(exp.secondaryPhotoUrl);
                return (
                  <div
                    key={exp.id}
                    className={`${palette.card} p-5 sm:p-6 rounded-xl shadow-md flex flex-col justify-between gap-4`}
                  >
                    <div className="space-y-3">
                      <div className="lg:min-h-[82px] space-y-1.5">
                        {exp.categoryTag && (
                          <span className={`text-xs font-sans uppercase tracking-[0.2em] ${palette.tag} font-bold block`}>
                            {exp.categoryTag}
                          </span>
                        )}
                        <h4 className={`text-xl sm:text-2xl font-serif ${palette.title} leading-snug`}>
                          {exp.name}
                        </h4>
                      </div>

                      {hasDualPhotos ? (
                        <div className="aspect-[16/10] sm:aspect-[4/3] w-full grid grid-cols-2 gap-2">
                          <div className={`w-full h-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                            <SmartImage
                              src={exp.photoUrl}
                              alt={exp.photoAlt || exp.name}
                              className="w-full h-full object-cover object-[center_45%] filter saturate-[0.95]"
                              loading="lazy"
                            />
                          </div>
                          <div className={`w-full h-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                            <SmartImage
                              src={exp.secondaryPhotoUrl}
                              alt={exp.name}
                              className="w-full h-full object-cover object-top filter saturate-[0.95]"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className={`aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                          <SmartImage
                            src={exp.photoUrl}
                            alt={exp.photoAlt || exp.name}
                            fallbackLabel={exp.name}
                            className="w-full h-full object-cover object-center filter saturate-[0.95]"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <p className={`text-sm font-serif ${palette.body} leading-relaxed font-light`}>
                        {exp.formatDescription}
                      </p>
                    </div>

                    {(exp.hasDetailModal || exp.ctaLabel) && (
                      <div className="pt-1 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-sans">
                        {exp.hasDetailModal && (
                          <button
                            onClick={() => onSelectExperience(exp)}
                            className={`${palette.detailBtn} hover:underline cursor-pointer font-semibold py-1 text-left whitespace-nowrap`}
                          >
                            Cómo sucede →
                          </button>
                        )}
                        {exp.ctaLabel && (
                          <button
                            type="button"
                            onClick={() => onOpenContractExperience(exp)}
                            className={`w-full sm:w-auto ${palette.ctaBtn} px-4 py-2.5 uppercase font-bold tracking-wider cursor-pointer rounded-full transition-colors text-center`}
                          >
                            {exp.ctaLabel}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Fila 4: Franja horizontal ancha */}
          {wideItems.map((exp) => {
            const palette = THEME_STYLES[exp.themeColor] || THEME_STYLES.crema;
            return (
              <div key={exp.id} className={`${palette.card} p-5 sm:p-6 rounded-xl shadow-md`}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
                  <div className={`lg:col-span-7 overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                    <SmartImage
                      src={exp.photoUrl}
                      alt={exp.photoAlt || exp.name}
                      fallbackLabel={exp.name}
                      className="w-full h-auto max-h-[420px] object-cover object-center filter saturate-[0.95] block"
                      loading="lazy"
                    />
                  </div>

                  <div className="lg:col-span-5 space-y-2.5">
                    {exp.categoryTag && (
                      <span className={`text-xs font-sans uppercase tracking-[0.2em] ${palette.tag} font-bold block`}>
                        {exp.categoryTag}
                      </span>
                    )}
                    <h4 className={`text-xl sm:text-2xl font-serif ${palette.title} leading-snug`}>
                      {exp.name}
                    </h4>
                    <p className={`text-sm font-serif ${palette.body} leading-relaxed font-light`}>
                      {exp.formatDescription}
                    </p>
                    {(exp.hasDetailModal || exp.ctaLabel) && (
                      <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-sans">
                        {exp.hasDetailModal && (
                          <button
                            onClick={() => onSelectExperience(exp)}
                            className={`${palette.detailBtn} hover:underline cursor-pointer font-semibold py-1`}
                          >
                            Cómo sucede →
                          </button>
                        )}
                        {exp.ctaLabel && (
                          <button
                            type="button"
                            onClick={() => onOpenContractExperience(exp)}
                            className={`${palette.ctaBtn} px-4 py-2 uppercase font-bold tracking-wider cursor-pointer rounded-full transition-colors`}
                          >
                            {exp.ctaLabel}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Fila 5: Aulas, Personas Mayores y Prospectiva */}
          {bottomItems.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {bottomItems.map((exp) => {
                const palette = THEME_STYLES[exp.themeColor] || THEME_STYLES.verde;
                const hasDualPhotos = Boolean(exp.secondaryPhotoUrl);
                return (
                  <div
                    key={exp.id}
                    className={`${palette.card} p-5 sm:p-6 rounded-xl shadow-md flex flex-col justify-between gap-3.5`}
                  >
                    <div className="flex flex-col gap-3.5">
                      {hasDualPhotos ? (
                        <div className="aspect-[16/10] sm:aspect-[4/3] w-full grid grid-cols-2 gap-2">
                          <div className={`w-full h-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                            <SmartImage
                              src={exp.photoUrl}
                              alt={exp.photoAlt || exp.name}
                              className="w-full h-full object-cover object-[center_45%] filter saturate-[0.95]"
                              loading="lazy"
                            />
                          </div>
                          <div className={`w-full h-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                            <SmartImage
                              src={exp.secondaryPhotoUrl}
                              alt={`${exp.name} · segunda vista`}
                              className="w-full h-full object-cover object-top filter saturate-[0.95]"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className={`aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden border ${palette.imageBorder} rounded-lg ${palette.imageBg}`}>
                          <SmartImage
                            src={exp.photoUrl}
                            alt={exp.photoAlt || exp.name}
                            fallbackLabel={exp.name}
                            className="w-full h-full object-cover object-[center_48%] filter saturate-[0.95]"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="space-y-1.5">
                        {exp.categoryTag && (
                          <span className={`text-xs font-sans uppercase tracking-[0.2em] ${palette.tag} font-bold block`}>
                            {exp.categoryTag}
                          </span>
                        )}
                        <h4 className={`text-xl sm:text-2xl font-serif ${palette.title} leading-snug`}>
                          {exp.name}
                        </h4>
                      </div>

                      <p className={`text-sm font-serif ${palette.body} leading-relaxed font-light`}>
                        {exp.formatDescription}
                      </p>
                    </div>

                    {(exp.hasDetailModal || exp.ctaLabel) && (
                      <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm font-sans">
                        {exp.hasDetailModal && (
                          <button
                            onClick={() => onSelectExperience(exp)}
                            className={`${palette.detailBtn} hover:underline cursor-pointer font-semibold py-1`}
                          >
                            Cómo sucede →
                          </button>
                        )}
                        {exp.ctaLabel && (
                          <button
                            type="button"
                            onClick={() => onOpenContractExperience(exp)}
                            className={`${palette.ctaBtn} px-4 py-2 uppercase font-bold tracking-wider cursor-pointer rounded-full transition-colors`}
                          >
                            {exp.ctaLabel}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </section>
  );
};

