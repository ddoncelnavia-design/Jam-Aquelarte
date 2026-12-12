import React, { useState } from 'react';
import { ArrowUpRight, Send, CheckCircle2, X } from 'lucide-react';
import { BotanicalTwig } from './MysticAccents';
import { MailIcon, WhatsAppIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from './ContactIcons';
import { useSiteContent } from '../context/SiteContentContext';
import { SmartImage } from './SmartImage';

interface AficheCTAProps {
  initialRoute?: string;
}

export const AficheCTA: React.FC<AficheCTAProps> = ({ initialRoute = '' }) => {
  const { afiche, contact } = useSiteContent();
  const [selectedRoute, setSelectedRoute] = useState<string | null>(initialRoute || null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  const emailUrl = `mailto:${contact.email}`;
  const whatsappDigits = (() => {
    try {
      const parsed = new URL(contact.whatsappUrl);
      const p = parsed.searchParams.get('phone');
      if (p) return p.replace(/\D/g, '');
    } catch {
      // fallback al número visible
    }
    return contact.whatsappNumber.replace(/\D/g, '') || '573226614958';
  })();

  const [formData, setFormData] = useState({
    nombre: '',
    entidad: '',
    contacto: '',
    lugar: '',
    mensaje: ''
  });

  const routes = [
    {
      id: 'participar',
      label: 'Quiero participar en los encuentros.',
      subtitle: 'Jams poéticos, micrófonos abiertos, talleres y clubes de lectura en Cali.'
    },
    {
      id: 'trabajar',
      label: 'Quiero trabajar con Aquelarte.',
      subtitle: 'Llevar un Jam, taller o Borondo a tu biblioteca, colegio, universidad o espacio.'
    },
    {
      id: 'alianza',
      label: 'Quiero proponer una alianza.',
      subtitle: 'Coedición editorial, proyectos colaborativos o circuitos culturales en común.'
    },
    {
      id: 'voluntariado',
      label: 'Quiero hacer voluntariado.',
      subtitle: 'Sumar tu voz y tus manos al montaje, producción de fanzines o cuidado comunitario.'
    },
    {
      id: 'apoyar',
      label: 'Quiero apoyar a Aquelarte.',
      subtitle: 'Contribuir a que las lecturas y talleres barriales sigan siendo libres y accesibles.'
    }
  ];

  const [submittedEmailData, setSubmittedEmailData] = useState<{
    subject: string;
    body: string;
    mailtoUrl: string;
    gmailWebUrl: string;
    whatsappUrl: string;
  } | null>(null);

  const handleSelectRoute = (id: string) => {
    setSelectedRoute(selectedRoute === id ? null : id);
    setIsSubmitted(false);
    setSubmittedEmailData(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent, routeLabel: string) => {
    e.preventDefault();
    setSubmittedName(formData.nombre || 'amigx');

    const subject = `[Aquelarte Web] ${routeLabel} - ${formData.nombre || 'Contacto'}`;
    const body = 
`Hola Fundación Cultural Aquelarte,

He completado el formulario en su sitio web ("¿Hacemos algo juntxs?") con los siguientes datos:

• Ruta de interés: ${routeLabel}
• Nombre / Persona de contacto: ${formData.nombre}
• Colectivo / Espacio / Biblioteca: ${formData.entidad || 'No especificado'}
• Datos de contacto (Correo / WhatsApp): ${formData.contacto}
• Ubicación / Territorio: ${formData.lugar || 'Cali, Colombia'}

Mensaje o propuesta:
${formData.mensaje}

---
Enviado a ${contact.email} desde la sección "¿Hacemos algo juntxs?" de Aquelarte`;

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappDigits}&text=${encodeURIComponent(`Hola Aquelarte, soy ${formData.nombre}. Te escribo desde la web sobre: ${routeLabel}. Mensaje: ${formData.mensaje}`)}`;

    setSubmittedEmailData({
      subject,
      body,
      mailtoUrl,
      gmailWebUrl,
      whatsappUrl
    });
    setIsSubmitted(true);

    // Abrir automáticamente el cliente de correo dirigido al correo institucional
    window.location.href = mailtoUrl;
  };

  return (
    <section id="conectemos" className="w-full bg-[#003909] text-[#FFEFE0] py-28 sm:py-40 px-6 sm:px-12 lg:px-16 relative overflow-hidden paper-grain-dark">
      
      {/* Geometría de fondo */}
      <div className="absolute top-1/2 -left-40 -translate-y-1/2 opacity-15 pointer-events-none select-none">
        <img
          src="/images/aquelarte/graphics/mystic_sun_700.svg"
          alt=""
          className="w-[700px] h-[700px] text-[#D8982A]"
          aria-hidden="true"
        />
      </div>
      <div className="absolute top-10 right-10 w-[550px] h-[550px] rounded-full halo-mostaza filter blur-3xl opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Cabecera Tipo Afiche (Sin línea divisoria hacia los contenidos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.25em] text-[#D8982A] font-semibold">
              <BotanicalTwig className="w-8 h-4 text-[#D8982A]" />
              <span>{afiche.eyebrow}</span>
            </div>

            <h2 className="text-poster font-serif font-normal text-[#FFEFE0] leading-[0.88] tracking-tight">
              {afiche.titleLine1} <br />
              <span className="italic font-semibold text-[#D8982A]">{afiche.titleLine2}</span> <br />
              {afiche.titleLine3}
            </h2>

            <p className="text-sm sm:text-base font-serif text-[#FFEFE0]/80 font-light max-w-xl pt-2">
              {afiche.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="border-2 border-[#D8982A]/40 shadow-2xl overflow-hidden aspect-square max-w-[360px] mx-auto rounded-2xl bg-[#303069]">
              <SmartImage
                src={afiche.teamPhotoUrl}
                alt={afiche.teamPhotoAlt}
                className="w-full h-full object-cover object-center filter saturate-[0.95]"
                loading="lazy"
              />
            </div>
            <span className="text-xs sm:text-sm font-sans text-[#FFEFE0]/70 italic mt-2.5 block text-center">
              {afiche.teamPhotoCaption}
            </span>
          </div>
        </div>

        {/* Las 5 Rutas Directas y Conversacionales (Sin líneas divisorias artificiales) */}
        <div className="space-y-2">
          {routes.map((r, idx) => {
            const isSelected = selectedRoute === r.id;
            return (
              <div key={r.id} className="py-2">
                <button
                  onClick={() => handleSelectRoute(r.id)}
                  className={`w-full py-5 sm:py-6 text-left flex items-baseline justify-between gap-4 transition-all duration-300 cursor-pointer group ${
                    isSelected ? 'text-[#D8982A] pl-4 sm:pl-6 bg-[#FFEFE0]/5' : 'text-[#FFEFE0] hover:text-[#D8982A] hover:pl-2'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-[#D8982A] tracking-widest">
                        0{idx + 1}
                      </span>
                      <span className="text-2xl sm:text-4xl lg:text-5xl font-serif leading-none tracking-tight">
                        {r.label}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-sans text-[#FFEFE0]/80 font-light pl-8 sm:pl-10">
                      {r.subtitle}
                    </p>
                  </div>

                  <ArrowUpRight className={`w-5 h-5 sm:w-7 sm:h-7 transition-transform shrink-0 ${
                    isSelected ? 'rotate-90 text-[#D8982A]' : 'group-hover:translate-x-1 group-hover:-translate-y-1'
                  }`} />
                </button>

                {/* Formulario Conversacional Integrado in situ */}
                {isSelected && (
                  <div className="my-6 p-6 sm:p-10 border border-[#D8982A]/40 bg-[#FFEFE0] text-[#1c1a24] animate-fadeIn shadow-2xl">
                    <div className="flex items-center justify-between border-b border-[#303069]/20 pb-4 mb-6">
                      <div className="space-y-1">
                        <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#893B68] font-bold">
                          Ruta 0{idx + 1}
                        </span>
                        <h4 className="text-2xl font-serif text-[#303069]">
                          {r.label}
                        </h4>
                      </div>
                      <button
                        onClick={() => setSelectedRoute(null)}
                        className="p-1 text-[#303069] hover:text-[#893B68] cursor-pointer"
                        aria-label="Cerrar formulario"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {isSubmitted && submittedEmailData ? (
                      <div className="py-6 text-center space-y-4">
                        <CheckCircle2 className="w-10 h-10 text-[#003909] mx-auto" />
                        
                        <div className="space-y-1">
                          <h5 className="text-2xl font-serif text-[#303069]">
                            ¡Mensaje listo para enviar!
                          </h5>
                          <p className="text-sm font-sans text-[#303069]/90 max-w-lg mx-auto">
                            Gracias, <strong>{submittedName}</strong>. Tu mensaje ha sido estructurado para dirigirse directamente al correo oficial de Aquelarte:
                          </p>
                          <div className="font-mono text-sm font-bold text-[#893B68] pt-1">
                            {contact.email}
                          </div>
                        </div>

                        {/* Botones de acción directa */}
                        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                          <a
                            href={submittedEmailData.mailtoUrl}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#003909] text-[#FFEFE0] hover:bg-[#893B68] text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors shadow-sm"
                          >
                            <MailIcon className="w-4 h-4 text-[#D8982A]" />
                            <span>Abrir mi correo</span>
                          </a>

                          <a
                            href={submittedEmailData.gmailWebUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#303069] text-[#FFEFE0] hover:bg-[#893B68] text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors shadow-sm"
                          >
                            <span>Abrir en Gmail Web</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#D8982A]" />
                          </a>

                          <a
                            href={submittedEmailData.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D8982A] text-[#003909] hover:bg-[#FFEFE0] text-xs font-sans font-bold uppercase tracking-wider rounded-full transition-colors shadow-sm"
                          >
                            <WhatsAppIcon className="w-4 h-4 text-[#003909]" />
                            <span>Enviar por WhatsApp</span>
                          </a>
                        </div>

                        <div className="pt-3">
                          <button
                            onClick={() => setIsSubmitted(false)}
                            className="text-xs font-sans text-[#303069]/70 hover:text-[#893B68] underline cursor-pointer"
                          >
                            ← Volver a editar el mensaje
                          </button>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={(e) => handleSubmit(e, r.label)} className="space-y-5 text-xs font-sans">
                        
                        <div className="space-y-1">
                          <label className="font-bold text-[#303069] block text-sm">
                            ¿Qué tienes en mente o cómo te gustaría sumarte? *
                          </label>
                          <textarea
                            name="mensaje"
                            required
                            rows={3}
                            value={formData.mensaje}
                            onChange={handleInputChange}
                            placeholder="Cuéntanos brevemente tu idea, las fechas que imaginas o cómo te gustaría encontrarnos..."
                            className="w-full px-3 py-2 bg-transparent border-b border-[#303069]/40 focus:outline-none focus:border-[#893B68] text-sm resize-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="space-y-1">
                            <label className="font-bold text-[#303069] block">
                              ¿Tu nombre o persona de contacto? *
                            </label>
                            <input
                              type="text"
                              name="nombre"
                              required
                              value={formData.nombre}
                              onChange={handleInputChange}
                              placeholder="Ej. Camila Morales"
                              className="w-full px-3 py-2 bg-transparent border-b border-[#303069]/40 focus:outline-none focus:border-[#893B68] text-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-bold text-[#303069] block">
                              ¿Colectivo, espacio o biblioteca? (opcional)
                            </label>
                            <input
                              type="text"
                              name="entidad"
                              value={formData.entidad}
                              onChange={handleInputChange}
                              placeholder="Ej. Colectivo barrial o independiente"
                              className="w-full px-3 py-2 bg-transparent border-b border-[#303069]/40 focus:outline-none focus:border-[#893B68] text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div className="space-y-1">
                            <label className="font-bold text-[#303069] block">
                              ¿Cómo te contactamos? (Correo o WhatsApp) *
                            </label>
                            <input
                              type="text"
                              name="contacto"
                              required
                              value={formData.contacto}
                              onChange={handleInputChange}
                              placeholder="contacto@correo.com o +57 300 000 0000"
                              className="w-full px-3 py-2 bg-transparent border-b border-[#303069]/40 focus:outline-none focus:border-[#893B68] text-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="font-bold text-[#303069] block">
                              ¿Dónde sería? (Barrio, ciudad o virtual)
                            </label>
                            <input
                              type="text"
                              name="lugar"
                              value={formData.lugar}
                              onChange={handleInputChange}
                              placeholder="Ej. Cali (San Antonio) o Valle del Cauca"
                              className="w-full px-3 py-2 bg-transparent border-b border-[#303069]/40 focus:outline-none focus:border-[#893B68] text-sm"
                            />
                          </div>
                        </div>

                        {/* Aviso de destino claro */}
                        <div className="flex items-center gap-2 text-xs font-sans text-[#303069]/80 pt-1">
                          <MailIcon className="w-4 h-4 text-[#893B68] shrink-0" />
                          <span>
                            Este mensaje se enviará directamente a <strong>{contact.email}</strong>
                          </span>
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            className="w-full py-4 bg-[#003909] text-[#FFEFE0] hover:bg-[#893B68] font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md rounded-full"
                          >
                            <span>Enviar mensaje a {contact.email}</span>
                            <Send className="w-3.5 h-3.5 text-[#D8982A]" />
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Canales Directos y Redes Oficiales (Sin marcos corporativos, visual y directo) */}
        <div className="pt-12 space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Canales Directos (Correo y WhatsApp) */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold block">
                Canales Directos
              </span>
              
              <div className="space-y-3">
                <a
                  href={emailUrl}
                  className="group inline-flex items-center gap-3 text-base sm:text-lg font-serif text-[#FFEFE0] hover:text-[#D8982A] transition-colors"
                >
                  <span className="text-[#D8982A] group-hover:scale-110 transition-transform">
                    <MailIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                  <span className="underline underline-offset-4 decoration-[#D8982A]/40 group-hover:decoration-[#D8982A]">
                    {contact.email}
                  </span>
                </a>

                <div>
                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-base sm:text-lg font-serif text-[#FFEFE0] hover:text-[#D8982A] transition-colors"
                  >
                    <span className="text-[#D8982A] group-hover:scale-110 transition-transform">
                      <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </span>
                    <span className="underline underline-offset-4 decoration-[#D8982A]/40 group-hover:decoration-[#D8982A]">
                      WhatsApp · {contact.whatsappNumber}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Redes Oficiales (Instagram, TikTok, YouTube) */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs sm:text-sm font-sans uppercase tracking-[0.25em] text-[#D8982A] font-bold block">
                Redes Oficiales
              </span>

              <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-3 text-sm sm:text-base font-serif text-[#FFEFE0]">
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-[#D8982A] transition-colors"
                >
                  <span className="text-[#D8982A] group-hover:scale-110 transition-transform">
                    <InstagramIcon className="w-5 h-5" />
                  </span>
                  <span className="underline underline-offset-4 decoration-transparent group-hover:decoration-[#D8982A]">
                    {contact.instagramHandle}
                  </span>
                </a>

                <a
                  href={contact.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-[#D8982A] transition-colors"
                >
                  <span className="text-[#D8982A] group-hover:scale-110 transition-transform">
                    <TikTokIcon className="w-5 h-5" />
                  </span>
                  <span className="underline underline-offset-4 decoration-transparent group-hover:decoration-[#D8982A]">
                    {contact.tiktokHandle}
                  </span>
                </a>

                <a
                  href={contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 hover:text-[#D8982A] transition-colors"
                >
                  <span className="text-[#D8982A] group-hover:scale-110 transition-transform">
                    <YouTubeIcon className="w-5 h-5" />
                  </span>
                  <span className="underline underline-offset-4 decoration-transparent group-hover:decoration-[#D8982A]">
                    {contact.youtubeHandle}
                  </span>
                </a>
              </div>
            </div>

          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm font-sans text-[#FFEFE0]/70 font-light">
            <span>Sede comunitaria y encuentros: {contact.location}</span>
            <span className="italic">Fundación Cultural Aquelarte · Cali, Colombia</span>
          </div>

        </div>

      </div>

    </section>
  );
};
