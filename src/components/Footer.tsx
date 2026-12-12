import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { MoonPhaseIcon } from './MysticAccents';
import { MailIcon, WhatsAppIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from './ContactIcons';
import { PrivacyModal } from './PrivacyModal';
import { useSiteContent } from '../context/SiteContentContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenWorkTogether: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWorkTogether, onOpenAdmin }) => {
  const { contact } = useSiteContent();
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const emailUrl = `mailto:${contact.email}`;

  return (
    <footer className="w-full bg-[#003909] text-[#FFEFE0] pt-20 pb-12 px-6 sm:px-12 lg:px-16 paper-grain-dark overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Fila Superior (Sin línea divisoria) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8">
          
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
              <MoonPhaseIcon className="w-4 h-4 text-[#D8982A]" />
              <span>Fundación Cultural Aquelarte · Cali, Colombia</span>
            </div>
            
            <h3 className="text-2xl sm:text-3xl font-serif text-[#FFEFE0] leading-tight">
              Prácticas situadas de literatura, oralidad, <br />
              <span className="italic font-semibold text-[#D8982A]">cuerpo, mediación y memoria</span>.
            </h3>
          </div>

          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D8982A] font-bold block">
              Índice
            </span>
            <ul className="text-xs sm:text-sm font-sans text-[#FFEFE0]/80 space-y-1.5 font-light">
              {[
                { id: 'inicio', label: 'Inicio' },
                { id: 'somos', label: 'Somos' },
                { id: 'que-hacemos', label: 'Qué hacemos' },
                { id: 'huella', label: 'Huella' },
                { id: 'experiencias', label: 'Experiencias' },
                { id: 'actualidad', label: 'Convocatorias' },
                { id: 'aliados', label: 'Aliados' },
                { id: 'transparencia', label: 'Transparencia' },
                { id: 'conectemos', label: 'Conectemos' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#D8982A] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D8982A] font-bold block">
              Contacto
            </span>
            <div className="text-xs sm:text-sm font-sans text-[#FFEFE0]/80 space-y-2 font-light">
              <p>{contact.location || 'Cali, Valle del Cauca, Colombia'}</p>
              <div>
                <a
                  href={emailUrl}
                  className="inline-flex items-center gap-2 hover:text-[#D8982A] transition-colors"
                >
                  <MailIcon className="w-4 h-4 text-[#D8982A] shrink-0" />
                  <span className="truncate">{contact.email}</span>
                </a>
              </div>
              <div>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#D8982A] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#D8982A] shrink-0" />
                  <span>WhatsApp · {contact.whatsappNumber}</span>
                </a>
              </div>
            </div>

            {/* Redes Oficiales en Footer */}
            <div className="pt-2 flex items-center gap-3.5 text-[#FFEFE0]/80">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D8982A] transition-colors"
                aria-label="Instagram de Aquelarte"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D8982A] transition-colors"
                aria-label="TikTok de Aquelarte"
                title="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href={contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D8982A] transition-colors"
                aria-label="YouTube de Aquelarte"
                title="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-1">
              <button
                onClick={onOpenWorkTogether}
                className="bg-[#D8982A] text-[#003909] px-4 py-2 text-xs sm:text-sm font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer rounded-full hover:bg-[#FFEFE0]"
              >
                Trabajemos juntxs →
              </button>
            </div>
          </div>

        </div>

        {/* AQUELARTE MONUMENTAL: SVG responsive para que NUNCA quede cortado en ninguna pantalla */}
        <div className="py-4 select-none flex items-center justify-center w-full">
          <svg
            viewBox="0 0 1000 135"
            className="w-full h-auto max-h-[160px] text-[#FFEFE0]/15 hover:text-[#D8982A]/35 transition-colors duration-700"
            fill="currentColor"
            role="img"
            aria-label="AQUELARTE"
          >
            <text
              x="500"
              y="105"
              textAnchor="middle"
              className="font-serif font-normal"
              style={{ fontSize: '118px', letterSpacing: '0.04em' }}
            >
              AQUELARTE
            </text>
          </svg>
        </div>

        {/* Colofón Legal (Sin línea divisoria) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm font-sans text-[#FFEFE0]/60 pt-4 font-light">
          <div>
            © 2020 — 2026 Fundación Cultural Aquelarte · ESAL en Cali, Colombia.
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button onClick={() => onNavigate('transparencia')} className="hover:text-[#D8982A] cursor-pointer underline">
              Transparencia Institucional
            </button>
            <span>·</span>
            <button onClick={() => setIsPrivacyOpen(true)} className="hover:text-[#D8982A] cursor-pointer underline">
              Tratamiento de Datos
            </button>
            {onOpenAdmin && (
              <>
                <span>·</span>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1 hover:text-[#D8982A] cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
                  title="Acceso privado exclusivo para cuentas Gmail autorizadas"
                  aria-label="Acceso privado del equipo (solo correos Gmail autorizados)"
                >
                  <Lock className="w-3 h-3" />
                  <span>Acceso equipo</span>
                </button>
              </>
            )}
          </div>
        </div>

      </div>

      {/* Modal de Tratamiento de Datos y Privacidad */}
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </footer>
  );
};
