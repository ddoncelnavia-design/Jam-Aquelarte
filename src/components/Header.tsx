import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenWorkTogether: () => void;
  activeSection?: string;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  onOpenWorkTogether,
  activeSection = 'inicio'
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'somos', label: 'Somos' },
    { id: 'que-hacemos', label: 'Qué hacemos' },
    { id: 'huella', label: 'Huella' },
    { id: 'experiencias', label: 'Experiencias' },
    { id: 'actualidad', label: 'Convocatorias' },
    { id: 'aliados', label: 'Aliados' },
    { id: 'transparencia', label: 'Transparencia' },
    { id: 'conectemos', label: 'Conectemos' },
  ];

  const skipScrollRestoreRef = useRef(false);
  const pendingActionRef = useRef<(() => void) | null>(null);

  // Bloqueo de scroll cuando el menú está abierto y ejecución limpia tras cerrar
  useEffect(() => {
    if (isMobileMenuOpen) {
      skipScrollRestoreRef.current = false;
      const scrollY = window.scrollY;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      const prevBodyOverflow = document.body.style.overflow;

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsMobileMenuOpen(false);
        }
      };
      const handleResize = () => {
        if (window.innerWidth >= 1024) {
          setIsMobileMenuOpen(false);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;

        if (!skipScrollRestoreRef.current) {
          window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
        }
      };
    } else if (pendingActionRef.current) {
      const action = pendingActionRef.current;
      pendingActionRef.current = null;
      requestAnimationFrame(() => {
        action();
      });
    }
  }, [isMobileMenuOpen]);

  const handleLinkClick = (id: string) => {
    if (isMobileMenuOpen) {
      skipScrollRestoreRef.current = true;
      pendingActionRef.current = () => onNavigate(id);
      setIsMobileMenuOpen(false);
    } else {
      onNavigate(id);
    }
  };

  const handleMobileWorkTogether = () => {
    if (isMobileMenuOpen) {
      skipScrollRestoreRef.current = true;
      pendingActionRef.current = () => onOpenWorkTogether();
      setIsMobileMenuOpen(false);
    } else {
      onOpenWorkTogether();
    }
  };

  const mobileMenuOverlay = isMobileMenuOpen
    ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación móvil"
          className="fixed inset-0 z-50 bg-[#FFEFE0] flex flex-col lg:hidden"
        >
          {/* Barra superior fija del menú móvil sincronizada con el header */}
          <div className="border-b border-[#303069]/15 h-16 px-4 sm:px-12 flex items-center justify-between gap-3 shrink-0 bg-[#FFEFE0]">
            <button
              type="button"
              onClick={() => handleLinkClick('inicio')}
              className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer focus-visible:outline-none shrink-0"
            >
              <img
                src="/images/aquelarte/graphics/logo.webp"
                alt="Logo Fundación Cultural Aquelarte"
                className="w-8 h-8 rounded-full object-cover border border-[#303069]/20"
              />
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-3xl font-serif font-normal text-[#303069] tracking-tight">
                  Aquelarte
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-semibold text-[#893B68] hidden sm:inline-block">
                  Fundación Cultural
                </span>
              </div>
            </button>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleMobileWorkTogether}
                className="inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-wider text-[#303069] hover:text-[#893B68] transition-colors cursor-pointer border-b border-[#303069]/40 pb-0.5 whitespace-nowrap"
              >
                <span>Trabajemos juntxs</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D8982A]" />
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 text-[#303069] cursor-pointer"
                aria-label="Cerrar menú"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Contenido completo del menú principal */}
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between gap-6">
            <nav className="space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`block w-full text-left py-2.5 text-2xl font-serif cursor-pointer border-b border-[#303069]/10 ${
                    activeSection === link.id ? 'text-[#893B68] font-bold' : 'text-[#303069]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#303069]/15 shrink-0">
              <button
                type="button"
                onClick={handleMobileWorkTogether}
                className="w-full py-3.5 bg-[#303069] text-[#FFEFE0] font-sans font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 cursor-pointer rounded-full"
              >
                <span>Trabajemos juntxs →</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-[#FFEFE0]/95 backdrop-blur-sm border-b border-[#303069]/15 h-16 sm:h-20 flex items-center transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-12 w-full flex items-center justify-between gap-3 sm:gap-6">
          
          {/* Logo / Wordmark con presencia editorial limpia */}
          <button
            type="button"
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer focus-visible:outline-none shrink-0"
          >
            <img
              src="/images/aquelarte/graphics/logo.webp"
              alt="Logo Fundación Cultural Aquelarte"
              className="w-8 h-8 rounded-full object-cover border border-[#303069]/20 group-hover:scale-105 transition-transform"
            />
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-3xl font-serif font-normal text-[#303069] tracking-tight">
                Aquelarte
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-semibold text-[#893B68] hidden sm:inline-block">
                Fundación Cultural
              </span>
            </div>
          </button>

          {/* Menú de Navegación Limpio (Sin subtítulos ni adornos corporativos) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-sans uppercase tracking-widest text-[#303069]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors py-1 cursor-pointer whitespace-nowrap relative ${
                  activeSection === link.id
                    ? 'text-[#893B68] font-bold'
                    : 'text-[#303069]/75 hover:text-[#303069]'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D8982A]" />
                )}
              </button>
            ))}
          </nav>

          {/* CTA Principal Limpio: Texto + Flecha */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenWorkTogether}
              className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-sans font-bold uppercase tracking-wider text-[#303069] hover:text-[#893B68] transition-colors cursor-pointer border-b border-[#303069]/40 hover:border-[#893B68] pb-0.5 whitespace-nowrap"
            >
              <span>Trabajemos juntxs</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D8982A]" />
            </button>

            {/* Disparador Menú Móvil */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-1.5 text-[#303069] cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {mobileMenuOverlay}
    </>
  );
};
