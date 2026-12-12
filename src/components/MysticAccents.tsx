import React from 'react';

export const MoonPhaseIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6 text-[#D8982A]" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" />
    <path d="M12 3a9 9 0 0 0 0 18 6.5 6.5 0 0 1 0-18z" fill="currentColor" fillOpacity="0.25" />
  </svg>
);

export const MysticSunBranch: React.FC<{ className?: string }> = ({ className = "w-8 h-8 text-[#D8982A]" }) => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="6" stroke="currentColor" strokeDasharray="2 2" />
    <circle cx="16" cy="16" r="2" fill="currentColor" />
    <line x1="16" y1="4" x2="16" y2="8" stroke="currentColor" />
    <line x1="16" y1="24" x2="16" y2="28" stroke="currentColor" />
    <line x1="4" y1="16" x2="8" y2="16" stroke="currentColor" />
    <line x1="24" y1="16" x2="28" y2="16" stroke="currentColor" />
    <line x1="7.5" y1="7.5" x2="10.5" y2="10.5" stroke="currentColor" />
    <line x1="21.5" y1="21.5" x2="24.5" y2="24.5" stroke="currentColor" />
    <line x1="7.5" y1="24.5" x2="10.5" y2="21.5" stroke="currentColor" />
    <line x1="21.5" y1="10.5" x2="24.5" y2="7.5" stroke="currentColor" />
  </svg>
);

export const BotanicalTwig: React.FC<{ className?: string }> = ({ className = "w-12 h-6 text-[#D8982A]" }) => (
  <svg viewBox="0 0 48 24" fill="none" stroke="currentColor" strokeWidth="1.2" className={className} aria-hidden="true">
    <path d="M2 12c12-3 24 3 44-2" stroke="currentColor" strokeLinecap="round" />
    <path d="M12 11c-2-3-1-6 2-7 1 3 0 6-2 7z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" />
    <path d="M22 13c2 3 5 4 6 1-1-3-4-3-6-1z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" />
    <path d="M32 11c-1-4 1-7 4-6 0 4-2 6-4 6z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" />
    <path d="M40 12c1 3 4 3 5 0-1-2-3-2-5 0z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" />
  </svg>
);

export const SacredGeometryDivider: React.FC<{ className?: string; tone?: 'light' | 'dark' | 'gold' }> = ({
  className = "w-full my-8",
  tone = 'gold'
}) => {
  const strokeColor = tone === 'gold' ? '#D8982A' : tone === 'light' ? 'rgba(255, 239, 224, 0.4)' : 'rgba(48, 48, 105, 0.2)';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-[1px] flex-1 max-w-xs" style={{ backgroundColor: strokeColor }} />
      <div className="flex items-center gap-1.5 opacity-80">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: strokeColor }} />
        <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" stroke={strokeColor} strokeWidth="1">
          <circle cx="8" cy="8" r="6" />
          <circle cx="8" cy="8" r="2" fill={strokeColor} />
        </svg>
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: strokeColor }} />
      </div>
      <div className="h-[1px] flex-1 max-w-xs" style={{ backgroundColor: strokeColor }} />
    </div>
  );
};
