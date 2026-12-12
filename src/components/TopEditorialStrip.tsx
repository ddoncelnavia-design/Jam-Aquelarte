import React from 'react';

export const TopEditorialStrip: React.FC = () => {
  return (
    <div className="bg-[#D8982A] text-[#003909] py-2 px-6 border-b border-[#003909]/15 font-sans font-bold text-[11px] uppercase tracking-[0.25em] select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5 sm:gap-4 flex-wrap sm:flex-nowrap">
          <span>CALI, COLOMBIA</span>
          <span className="opacity-60">✦</span>
          <span>DESDE 2020</span>
          <span className="opacity-60 hidden sm:inline">✦</span>
          <span className="hidden sm:inline">6+ AÑOS CREANDO COMUNIDAD</span>
        </div>
        <div className="text-[10px] tracking-[0.2em] opacity-90 hidden md:block">
          FUNDACIÓN CULTURAL
        </div>
      </div>
    </div>
  );
};
