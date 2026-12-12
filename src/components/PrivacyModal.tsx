import React, { useEffect } from 'react';
import { X, ShieldCheck, Mail } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  const { contact } = useSiteContent();
  const emailUrl = `mailto:${contact.email}`;

  // Bloquear scroll del fondo y mantener posición al cerrar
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
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
    >
      <div className="relative bg-[#FFEFE0] text-[#1c1a24] w-full max-w-3xl rounded-2xl border border-[#D8982A]/40 shadow-2xl p-6 sm:p-10 animate-fadeIn max-h-[90vh] overflow-y-auto">
        
        {/* Botón Cerrar */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#303069] hover:bg-[#303069]/10 rounded-full transition-colors cursor-pointer"
          aria-label="Cerrar política de privacidad"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          
          <div className="space-y-2 border-b border-[#303069]/15 pb-5 pr-8">
            <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.25em] text-[#893B68] font-bold">
              <ShieldCheck className="w-4 h-4 text-[#D8982A]" />
              <span>Transparencia Legal</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#303069]">
              Política de Tratamiento de Datos Personales y Privacidad
            </h3>
            <p className="text-xs font-sans text-[#303069]/70">
              Marco normativo: Ley 1581 de 2012 y Decreto Reglamentario 1377 de 2013 (República de Colombia).
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm font-sans text-[#1c1a24]/85 leading-relaxed">
            
            <section className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-[#303069]">
                1. Responsable del Tratamiento
              </h4>
              <p>
                <strong>Razón Social:</strong> Fundación Cultural Aquelarte<br />
                <strong>Naturaleza:</strong> Entidad Sin Ánimo de Lucro (ESAL)<br />
                <strong>Domicilio:</strong> Cali, Valle del Cauca, Colombia<br />
                <strong>Correo de contacto:</strong> {contact.email}
              </p>
            </section>

            <section className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-[#303069]">
                2. Finalidad de la Recolección de Datos
              </h4>
              <p>
                Los datos suministrados voluntariamente por participantes, autorxs, talleristas, voluntarixs y aliadxs a través de los formularios del sitio web (nombre, correo electrónico, teléfono, colectivo o territorio) son utilizados exclusivamente para:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Coordinar la participación en jams poéticos, micrófonos abiertos, clubes de lectura y talleres.</li>
                <li>Responder solicitudes de alianzas culturales, institucionales o proyectos comunitarios.</li>
                <li>Gestión de convocatorias de voluntariado y circulación editorial independiente.</li>
                <li>Contacto directo institucional sin fines comerciales ni cesión no autorizada a terceros.</li>
              </ul>
            </section>

            <section className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-[#303069]">
                3. Derechos de los Titulares (Habeas Data)
              </h4>
              <p>
                De conformidad con la legislación colombiana, todo titular tiene derecho a conocer, actualizar, rectificar y solicitar la supresión de sus datos personales de las bases de datos de la Fundación.
              </p>
            </section>

            <section className="space-y-1.5">
              <h4 className="font-serif text-base font-bold text-[#303069]">
                4. Canales para el Ejercicio de Derechos
              </h4>
              <p>
                Para cualquier consulta, actualización o retiro de información personal, el titular puede comunicarse directamente a nuestro canal oficial:
              </p>
              <div className="p-3 bg-[#EEEDED]/60 rounded-lg flex items-center gap-2 font-mono text-xs text-[#003909]">
                <Mail className="w-4 h-4 text-[#D8982A] shrink-0" />
                <a href={emailUrl} className="underline hover:text-[#893B68]">
                  {contact.email}
                </a>
              </div>
            </section>

          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68] px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Entendido / Cerrar
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
