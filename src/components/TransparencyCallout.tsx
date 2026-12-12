import React, { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Mail, Check } from 'lucide-react';
import { BotanicalTwig } from './MysticAccents';
import { PrivacyModal } from './PrivacyModal';
import { WhatsAppIcon } from './ContactIcons';
import { useSiteContent } from '../context/SiteContentContext';

function extractWhatsappDigits(whatsappUrl: string, whatsappNumber: string): string {
  try {
    const parsed = new URL(whatsappUrl);
    const p = parsed.searchParams.get('phone');
    if (p) {
      const digits = p.replace(/\D/g, '');
      if (digits) return digits;
    }
  } catch {
    // fallback al número visible
  }
  return whatsappNumber.replace(/\D/g, '') || '573226614958';
}

export const TransparencyCallout: React.FC = () => {
  const { transparency, contact } = useSiteContent();
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [selectedDocTitles, setSelectedDocTitles] = useState<string[]>([]);

  const whatsappDigits = extractWhatsappDigits(contact.whatsappUrl, contact.whatsappNumber);

  const requestableDocs = transparency.documents.filter((d) => d.actionType !== 'view_privacy');
  const privacyDoc = transparency.documents.find((d) => d.actionType === 'view_privacy');

  const toggleDocSelection = (title: string) => {
    setSelectedDocTitles((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const buildRequestMessage = () => {
    if (selectedDocTitles.length > 0) {
      return (
        'Hola Fundación Cultural Aquelarte, me comunico desde la sección de Transparencia para solicitar los siguientes documentos institucionales:\n' +
        selectedDocTitles.map((title) => `• ${title}`).join('\n')
      );
    }
    return 'Hola Fundación Cultural Aquelarte, me comunico desde la sección de Transparencia para conocer más sobre su institución y solicitar documentación de soporte.';
  };

  const requestMessage = buildRequestMessage();
  const whatsappRequestUrl = `https://api.whatsapp.com/send?phone=${whatsappDigits}&text=${encodeURIComponent(requestMessage)}`;
  const emailRequestUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
    selectedDocTitles.length > 0
      ? `[Aquelarte Transparencia] Solicitud de documentos (${selectedDocTitles.length})`
      : '[Aquelarte Transparencia] Solicitud de información institucional'
  )}&body=${encodeURIComponent(requestMessage)}`;

  const ctaLabel =
    selectedDocTitles.length > 0
      ? `Solicitar ${selectedDocTitles.length === 1 ? 'documento' : `${selectedDocTitles.length} documentos`} por WhatsApp`
      : !transparency.bannerCtaLabel || transparency.bannerCtaLabel.includes('@')
      ? 'Solicitar documentación por WhatsApp'
      : transparency.bannerCtaLabel;

  return (
    <section
      id="transparencia"
      className="bg-[#303069] text-[#FFEFE0] py-16 sm:py-24 overflow-hidden paper-grain-dark border-b border-[#D8982A]/25"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna Izquierda: Resumen institucional compacto */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
                <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
                <span>{transparency.eyebrow}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#FFEFE0] leading-[1.05]">
                {transparency.titleLine1}{' '}
                <span className="italic font-semibold text-[#D8982A]">{transparency.titleLine2}</span>.
              </h2>

              <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/80 leading-relaxed font-light max-w-xl">
                {transparency.intro}
              </p>
            </div>

            {/* Datos clave de registro en formato ficha compacta (sin cajas repetidas) */}
            <dl className="divide-y divide-[#FFEFE0]/12 border-t border-b border-[#FFEFE0]/12 text-xs sm:text-sm font-sans">
              {transparency.infoCards.map((card, idx) => (
                <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <dt className="text-[11px] uppercase tracking-wider text-[#D8982A] font-semibold shrink-0">
                    {card.label}
                  </dt>
                  <dd className="text-[#FFEFE0]/90 sm:text-right font-medium truncate">
                    {card.isEmail ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="font-mono text-xs text-[#D8982A] underline hover:text-[#FFEFE0] transition-colors"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      card.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Columna Derecha: Dossier interactivo (sin lista vertical larga) */}
          <div className="lg:col-span-7 bg-[#003909]/65 rounded-2xl border border-[#D8982A]/35 p-6 sm:p-8 lg:p-10 space-y-6 shadow-xl">
            <div className="space-y-2">
              <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#D8982A] font-bold block">
                {transparency.bannerEyebrow}
              </span>
              <h3 className="text-xl sm:text-2xl font-serif text-[#FFEFE0] leading-snug">
                ¿Necesitas conocer nuestros soportes institucionales o formalizar una alianza?
              </h3>
              <p className="text-xs sm:text-sm font-sans text-[#FFEFE0]/80 leading-relaxed font-light">
                {transparency.bannerText} Selecciona los documentos que requieras y envíanos tu solicitud en un clic:
              </p>
            </div>

            {/* Cuadrícula compacta de documentos seleccionables */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {requestableDocs.map((doc, idx) => {
                const isSelected = selectedDocTitles.includes(doc.title);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleDocSelection(doc.title)}
                    aria-pressed={isSelected}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#FFEFE0] text-[#1c1a24] border-[#D8982A] shadow-md'
                        : 'bg-[#FFEFE0]/5 text-[#FFEFE0] border-[#FFEFE0]/15 hover:bg-[#FFEFE0]/10 hover:border-[#D8982A]/50'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border transition-colors ${
                        isSelected
                          ? 'bg-[#003909] border-[#003909] text-[#D8982A]'
                          : 'border-[#D8982A]/60 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3" />
                    </span>
                    <div className="space-y-1 min-w-0">
                      <div
                        className={`text-sm font-serif font-bold leading-snug ${
                          isSelected ? 'text-[#303069]' : 'text-[#FFEFE0]'
                        }`}
                      >
                        {doc.title}
                      </div>
                      <p
                        className={`text-xs font-sans leading-relaxed font-light ${
                          isSelected ? 'text-[#1c1a24]/75' : 'text-[#FFEFE0]/65'
                        }`}
                      >
                        {doc.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Acciones de solicitud y enlace a Habeas Data */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#FFEFE0]/12">
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={whatsappRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0] px-5 py-3 text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors cursor-pointer shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={emailRequestUrl}
                  className="inline-flex items-center gap-1.5 text-xs font-sans text-[#FFEFE0]/85 hover:text-[#D8982A] underline underline-offset-4 transition-colors py-1"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D8982A]" />
                  <span>Solicitar por correo</span>
                </a>
              </div>

              {privacyDoc && (
                <button
                  type="button"
                  onClick={() => setIsPrivacyOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-sans text-[#D8982A] hover:text-[#FFEFE0] font-semibold transition-colors cursor-pointer underline underline-offset-4 pt-2 sm:pt-0 self-start sm:self-auto"
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>Tratamiento de Datos en línea</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </section>
  );
};

