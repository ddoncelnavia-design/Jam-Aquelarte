import React from 'react';

interface EditorialPauseProps {
  variant?: 'marquee' | 'photoQuote' | 'words';
  text?: string;
  author?: string;
  imageSrc?: string;
}

export const EditorialPause: React.FC<EditorialPauseProps> = ({
  variant = 'marquee',
  text = 'La palabra no es un monumento quieto, es fuego compartido que despierta comunidad.',
  author = 'Fundación Cultural Aquelarte · Cali',
  imageSrc = '/images/aquelarte/literatura/spoken_word.webp'
}) => {
  if (variant === 'marquee') {
    return (
      <div className="relative py-12 sm:py-16 bg-[#003909] text-[#FFEFE0] overflow-hidden border-y border-[#D8982A]/30 paper-grain-dark select-none">
        
        {/* Halo difuminado que cruza los extremos */}
        <div className="absolute -top-20 left-1/3 w-[500px] h-[300px] halo-mostaza filter blur-3xl opacity-30 pointer-events-none" />

        {/* Marquee Tipográfico Editorial Continuo */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="flex items-center gap-8 text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight shrink-0 animate-marquee">
            <span className="text-[#FFEFE0]">LITERATURA</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#D8982A]">CUERPO</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#FFEFE0]">ORALIDAD</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#FFEFE0]/90">MEMORIA</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#D8982A]">TERRITORIO</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#FFEFE0]">CREACIÓN</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#FFEFE0]">ENCUENTRO</span>
            <span className="text-[#D8982A] font-light">✦</span>
          </div>

          <div className="flex items-center gap-8 text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight shrink-0 animate-marquee ml-8">
            <span className="text-[#FFEFE0]">LITERATURA</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#D8982A]">CUERPO</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#FFEFE0]">ORALIDAD</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#FFEFE0]/90">MEMORIA</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#D8982A]">TERRITORIO</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="italic text-[#FFEFE0]">CREACIÓN</span>
            <span className="text-[#D8982A] font-light">✦</span>
            <span className="text-[#FFEFE0]">ENCUENTRO</span>
            <span className="text-[#D8982A] font-light">✦</span>
          </div>
        </div>

      </div>
    );
  }

  // Photo Quote Interlude with blur depth layer
  return (
    <div className="relative py-28 sm:py-36 bg-[#893B68] text-[#FFEFE0] overflow-hidden">
      
      {/* Fondo fotográfico con blur y tinte */}
      <div 
        className="absolute inset-0 scale-110 filter blur-2xl opacity-40 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      
      <div className="absolute inset-0 bg-[#893B68]/85 mix-blend-multiply" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] halo-rosa filter blur-3xl opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-12 text-center space-y-6">
        <blockquote className="text-3xl sm:text-5xl font-serif italic font-light leading-snug text-[#FFEFE0]">
          "{text}"
        </blockquote>
        <div className="text-xs font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
          — {author}
        </div>
      </div>
    </div>
  );
};
