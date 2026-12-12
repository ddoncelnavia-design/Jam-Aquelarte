import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Calendar,
  ArrowUpRight,
  ChevronRight,
  X,
  Mail,
  BellRing,
  CheckCircle2,
  Send,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { NoticiaItem } from '../data/noticiasData';
import { BotanicalTwig } from './MysticAccents';
import { useSiteContent } from '../context/SiteContentContext';
import { WhatsAppIcon } from './ContactIcons';

interface NoticiasSectionProps {
  onOpenContact: (reason?: string) => void;
}

function getSafeExternalUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // URL inválida
  }
  return null;
}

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

export const NoticiasSection: React.FC<NoticiasSectionProps> = ({ onOpenContact }) => {
  const { noticias, contact, submitConvocatoriaRegistration } = useSiteContent();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'convocatoria' | 'novedad' | 'relevante'>('all');
  const [activeItem, setActiveItem] = useState<NoticiaItem | null>(null);

  // Modal de inscripción directa por convocatoria
  const [formItem, setFormItem] = useState<NoticiaItem | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    contactInfo: '',
    territory: '',
    collective: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    savedInCloud: boolean;
    fullName: string;
    whatsappUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const publishedNoticias = noticias.filter((n) => n.published);
  const whatsappDigits = extractWhatsappDigits(contact.whatsappUrl, contact.whatsappNumber);

  useEffect(() => {
    if (activeItem || formItem) {
      const scrollY = window.scrollY;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
        window.scrollTo({ top: scrollY });
      };
    }
  }, [activeItem, formItem]);

  const filteredNoticias =
    selectedCategory === 'all'
      ? publishedNoticias
      : publishedNoticias.filter((n) => n.category === selectedCategory);

  const buildDirectWhatsappUrl = (item: NoticiaItem) => {
    const text = `Hola Fundación Cultural Aquelarte, me interesa participar o recibir información sobre la publicación: "${item.title}" (${item.date}).`;
    return `https://api.whatsapp.com/send?phone=${whatsappDigits}&text=${encodeURIComponent(text)}`;
  };

  const openRegistrationModal = (item: NoticiaItem) => {
    setActiveItem(null);
    setFormItem(item);
    setSubmitError(null);
    setSubmittedResult(null);
    setFormState({
      fullName: '',
      contactInfo: '',
      territory: '',
      collective: '',
      message: '',
    });
  };

  const handleOpenDetail = (item: NoticiaItem) => {
    setActiveItem(item);
  };

  const handleAction = (item: NoticiaItem) => {
    const mode = item.ctaAction || 'form';
    if (mode === 'contact') {
      setActiveItem(null);
      onOpenContact(`Convocatorias: ${item.title}`);
      return;
    }
    openRegistrationModal(item);
  };

  const handleSubmitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formItem) return;
    if (!formState.fullName.trim() || !formState.contactInfo.trim() || !formState.message.trim()) {
      setSubmitError('Por favor completa tu nombre, contacto y mensaje para continuar.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const whatsappText = [
      `Hola Fundación Cultural Aquelarte, me inscribo a: *${formItem.title}*`,
      ``,
      `• Nombre: ${formState.fullName.trim()}`,
      `• Contacto: ${formState.contactInfo.trim()}`,
      formState.territory.trim() ? `• Territorio / Barrio: ${formState.territory.trim()}` : null,
      formState.collective.trim() ? `• Colectivo / Espacio: ${formState.collective.trim()}` : null,
      `• Mensaje / Propuesta: ${formState.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappDigits}&text=${encodeURIComponent(whatsappText)}`;
    const subject = `[Convocatoria Aquelarte] ${formItem.title} - ${formState.fullName.trim()}`;
    const mailBody = `${whatsappText}\n\n---\nEnviado desde Convocatorias`;
    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    let savedInCloud = false;
    try {
      await submitConvocatoriaRegistration({
        noticiaId: formItem.id,
        noticiaTitle: formItem.title,
        fullName: formState.fullName,
        contactInfo: formState.contactInfo,
        territory: formState.territory,
        collective: formState.collective,
        message: formState.message,
      });
      savedInCloud = true;
    } catch {
      savedInCloud = false;
    } finally {
      setSubmitting(false);
    }

    setSubmittedResult({
      savedInCloud,
      fullName: formState.fullName.trim(),
      whatsappUrl,
      mailtoUrl,
    });
  };

  const renderCardCta = (item: NoticiaItem, inDetailModal = false) => {
    const mode = item.ctaAction || 'form';
    const label = item.ctaLabel || (mode === 'whatsapp' ? 'Escribir por WhatsApp' : 'Participar');
    const safeUrl = getSafeExternalUrl(item.ctaUrl);

    const cls = inDetailModal
      ? 'bg-[#003909] hover:bg-[#893B68] text-[#FFEFE0] px-6 py-3 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-2 cursor-pointer'
      : 'bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0] px-4 py-2 rounded-full font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer self-start sm:self-auto text-xs';

    if (mode === 'whatsapp') {
      return (
        <a
          href={buildDirectWhatsappUrl(item)}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
        >
          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      );
    }

    if (mode === 'link' && safeUrl) {
      return (
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cls}
        >
          <span>{label}</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </a>
      );
    }

    return (
      <button type="button" onClick={() => handleAction(item)} className={cls}>
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
      </button>
    );
  };

  return (
    <section
      id="actualidad"
      className="w-full bg-[#303069] text-[#FFEFE0] py-24 sm:py-36 px-6 sm:px-12 lg:px-16 relative overflow-hidden paper-grain-dark"
    >
      {/* Halos difusos */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full halo-mostaza filter blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full halo-rosa filter blur-3xl opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        {/* Cabecera Editorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
              <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
              <span>Convocatorias & Boletín</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-serif font-normal text-[#FFEFE0] leading-[0.95]">
              <span className="italic font-semibold text-[#D8982A]">Convocatorias</span>.
            </h2>
            <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/80 font-light leading-relaxed pt-1">
              Espacio oficial para la publicación de convocatorias abiertas, novedades institucionales y oportunidades culturales de la Fundación Cultural Aquelarte en Cali y sus territorios de circulación.
            </p>
          </div>

          {publishedNoticias.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 self-start md:self-auto shrink-0">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#D8982A] text-[#003909] font-bold shadow-sm'
                    : 'bg-[#FFEFE0]/10 text-[#FFEFE0] hover:bg-[#FFEFE0]/20'
                }`}
              >
                Todas
              </button>
              <button
                onClick={() => setSelectedCategory('convocatoria')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'convocatoria'
                    ? 'bg-[#893B68] text-[#FFEFE0] font-bold shadow-sm'
                    : 'bg-[#FFEFE0]/10 text-[#FFEFE0] hover:bg-[#FFEFE0]/20'
                }`}
              >
                Convocatorias
              </button>
              <button
                onClick={() => setSelectedCategory('novedad')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'novedad'
                    ? 'bg-[#003909] text-[#FFEFE0] font-bold shadow-sm'
                    : 'bg-[#FFEFE0]/10 text-[#FFEFE0] hover:bg-[#FFEFE0]/20'
                }`}
              >
                Novedades
              </button>
              <button
                onClick={() => setSelectedCategory('relevante')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-sans uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'relevante'
                    ? 'bg-[#D8982A] text-[#003909] font-bold shadow-sm'
                    : 'bg-[#FFEFE0]/10 text-[#FFEFE0] hover:bg-[#FFEFE0]/20'
                }`}
              >
                Información relevante
              </button>
            </div>
          )}
        </div>

        {/* Estado vacío vs publicaciones activas */}
        {publishedNoticias.length === 0 ? (
          <div className="bg-[#FFEFE0]/5 rounded-2xl p-8 sm:p-12 lg:p-16 border border-[#FFEFE0]/10 space-y-8 backdrop-blur-sm shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D8982A]/20 text-[#D8982A] text-xs font-sans uppercase tracking-widest font-bold">
                  <BellRing className="w-3.5 h-3.5" />
                  <span>Estado de convocatorias</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-serif text-[#FFEFE0] leading-tight">
                  Actualmente no hay convocatorias abiertas activas.
                </h3>

                <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/80 leading-relaxed font-light max-w-2xl">
                  Las próximas convocatorias a rondas de poesía, laboratorios pedagógicos comunitarios, publicación de fanzines y voluntariado cultural se publicarán directamente en este apartado con sus fechas, bases y requisitos oficiales tan pronto entren en vigencia.
                </p>

                <p className="text-xs sm:text-sm font-sans text-[#FFEFE0]/70 pt-1">
                  Para proponer una iniciativa conjunta, llevar una experiencia a tu espacio o solicitar información anticipada de nuevos ciclos, puedes ponerte en contacto con nuestro equipo.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                <a
                  href={`https://api.whatsapp.com/send?phone=${whatsappDigits}&text=${encodeURIComponent(
                    'Hola Fundación Cultural Aquelarte, me gustaría consultar por las próximas convocatorias y oportunidades.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D8982A] hover:bg-[#FFEFE0] text-[#003909] px-6 py-3.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Consultar por WhatsApp</span>
                </a>

                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent('[Aquelarte] Consulta de Convocatorias y Oportunidades')}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#FFEFE0]/10 hover:bg-[#FFEFE0]/20 text-[#FFEFE0] px-6 py-3 rounded-full font-sans text-xs uppercase tracking-wider transition-colors cursor-pointer border border-[#FFEFE0]/15"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D8982A]" />
                  <span>Escribir al correo institucional</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {filteredNoticias.map((item) => (
              <article
                key={item.id}
                className="bg-[#FFEFE0]/5 border border-[#FFEFE0]/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group relative backdrop-blur-sm"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#D8982A]/20 text-[#D8982A]">
                      {item.statusLabel || item.categoryLabel}
                    </span>

                    <div className="flex items-center gap-1.5 text-[#FFEFE0]/70 font-mono text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-[#D8982A]" />
                      <span>{item.date}</span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#FFEFE0] group-hover:text-[#D8982A] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/80 leading-relaxed font-light">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm font-sans">
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="text-[#D8982A] hover:underline font-bold inline-flex items-center gap-1 cursor-pointer py-1 text-left"
                  >
                    <span>Leer información completa</span>
                    <ChevronRight className="w-4 h-4 text-[#D8982A]" />
                  </button>

                  {renderCardCta(item, false)}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Lectura de Publicación */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="relative bg-[#FFEFE0] text-[#1c1a24] w-full max-w-2xl rounded-2xl border border-[#D8982A]/40 shadow-2xl p-6 sm:p-10 animate-fadeIn max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-5 right-5 p-2 text-[#303069] hover:bg-[#303069]/10 rounded-full transition-colors cursor-pointer"
              aria-label="Cerrar ventana"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="space-y-2 border-b border-[#303069]/15 pb-5 pr-8">
                <div className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#893B68] font-bold">
                  <Sparkles className="w-4 h-4 text-[#D8982A]" />
                  <span>
                    {activeItem.categoryLabel} · {activeItem.date}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#303069] leading-tight">
                  {activeItem.title}
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base font-serif text-[#1c1a24]/90 leading-relaxed font-light">
                <p className="font-medium text-base sm:text-lg text-[#303069]">{activeItem.summary}</p>
                {activeItem.content.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#303069]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="text-xs font-sans text-[#303069]/70 hover:text-[#303069] cursor-pointer"
                >
                  ← Cerrar
                </button>

                {renderCardCta(activeItem, true)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Inscripción / Postulación in situ con guardado + envío directo por WhatsApp */}
      {formItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div className="relative bg-[#FFEFE0] text-[#1c1a24] w-full max-w-2xl rounded-2xl border border-[#D8982A]/50 shadow-2xl p-6 sm:p-10 animate-fadeIn max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setFormItem(null)}
              className="absolute top-5 right-5 p-2 text-[#303069] hover:bg-[#303069]/10 rounded-full transition-colors cursor-pointer"
              aria-label="Cerrar formulario"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="space-y-1.5 border-b border-[#303069]/15 pb-4 pr-8">
                <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#893B68] font-bold block">
                  {formItem.categoryLabel} · {formItem.date}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#303069] leading-tight">
                  {formItem.title}
                </h3>
                <p className="text-xs sm:text-sm font-sans text-[#303069]/75 pt-0.5">
                  Completa tus datos para quedar registradx en esta oportunidad. Al finalizar podrás enviar el comprobante directo al WhatsApp de Aquelarte.
                </p>
              </div>

              {submittedResult ? (
                <div className="py-4 text-center space-y-5">
                  <CheckCircle2 className="w-12 h-12 text-[#003909] mx-auto" />

                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif font-bold text-[#303069]">
                      {submittedResult.savedInCloud
                        ? '¡Inscripción registrada!'
                        : '¡Tus datos están listos para enviar!'}
                    </h4>
                    <p className="text-sm font-sans text-[#303069]/85 max-w-md mx-auto leading-relaxed">
                      Gracias, <strong>{submittedResult.fullName}</strong>.{' '}
                      {submittedResult.savedInCloud
                        ? 'Tu registro ya quedó guardado para el equipo de Aquelarte. Si deseas confirmación rápida o adjuntar algo más, envíalo por WhatsApp en un clic:'
                        : 'Presiona el botón de abajo para enviarnos tu inscripción directamente por WhatsApp:'}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                    <a
                      href={submittedResult.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#003909] hover:bg-[#893B68] text-[#FFEFE0] text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors shadow-md"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#D8982A]" />
                      <span>Enviar datos por WhatsApp →</span>
                    </a>

                    <a
                      href={submittedResult.mailtoUrl}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-[#303069]/10 text-[#303069] border border-[#303069]/20 text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#893B68]" />
                      <span>Enviar por correo</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setFormItem(null)}
                      className="text-xs font-sans text-[#303069]/70 hover:text-[#303069] underline cursor-pointer"
                    >
                      Cerrar y volver a Convocatorias
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitForm} className="space-y-4 text-xs sm:text-sm font-sans">
                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-[#303069] block text-xs">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={formState.fullName}
                        onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                        placeholder="Ej. Camila Morales"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#893B68] text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-[#303069] block text-xs">
                        WhatsApp o correo electrónico *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={160}
                        value={formState.contactInfo}
                        onChange={(e) => setFormState({ ...formState, contactInfo: e.target.value })}
                        placeholder="Ej. +57 300 000 0000 o correo"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#893B68] text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-[#303069] block text-xs">
                        Barrio, comuna o ciudad (opcional)
                      </label>
                      <input
                        type="text"
                        maxLength={120}
                        value={formState.territory}
                        onChange={(e) => setFormState({ ...formState, territory: e.target.value })}
                        placeholder="Ej. Cali · San Antonio"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#893B68] text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-[#303069] block text-xs">
                        Colectivo, espacio o institución (opcional)
                      </label>
                      <input
                        type="text"
                        maxLength={120}
                        value={formState.collective}
                        onChange={(e) => setFormState({ ...formState, collective: e.target.value })}
                        placeholder="Ej. Independiente o biblioteca"
                        className="w-full px-3.5 py-2.5 bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#893B68] text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-[#303069] block text-xs">
                      Cuéntanos sobre tu participación o propuesta *
                    </label>
                    <textarea
                      required
                      rows={3}
                      maxLength={1500}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Escribe tu interés, disponibilidad o inquietudes sobre esta convocatoria..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#893B68] text-sm resize-none"
                    />
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 bg-[#003909] hover:bg-[#893B68] text-[#FFEFE0] font-bold text-xs uppercase tracking-widest rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-[#D8982A]" />
                          <span>Guardando inscripción...</span>
                        </>
                      ) : (
                        <>
                          <span>Enviar inscripción</span>
                          <Send className="w-3.5 h-3.5 text-[#D8982A]" />
                        </>
                      )}
                    </button>

                    <div className="text-center">
                      <a
                        href={buildDirectWhatsappUrl(formItem)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#303069]/80 hover:text-[#893B68] underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#003909]" />
                        <span>¿Prefieres escribir de una vez por WhatsApp? Abrir chat directo</span>
                      </a>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

