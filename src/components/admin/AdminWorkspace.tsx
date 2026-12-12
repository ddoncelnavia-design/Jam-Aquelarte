import React, { useState } from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Megaphone,
  Handshake,
  BookOpen,
  Compass,
  Image as ImageIcon,
  Phone,
  Users,
  ArrowLeft,
  LogOut,
  CheckCircle2,
  AlertCircle,
  CloudUpload,
  Loader2,
  Menu,
  X,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  HeroAndAficheEditor,
  ManifestoEditor,
  WorkLinesEditor,
  HuellaAndCartografiaEditor,
  ArchivoAndVocesEditor,
  ContactAndTransparencyEditor,
} from './AdminSectionEditors';
import {
  ExperiencesEditor,
  NoticiasEditor,
  AlliesAndStimuliEditor,
  TeamAccessEditor,
} from './AdminCollectionEditors';

type AdminTab =
  | 'resumen'
  | 'portada'
  | 'somos'
  | 'lineas'
  | 'huella'
  | 'experiencias'
  | 'actualidad'
  | 'archivo'
  | 'aliados'
  | 'contacto'
  | 'equipo';

interface AdminWorkspaceProps {
  onExitAdmin: () => void;
}

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'resumen', label: 'Inicio', icon: LayoutDashboard },
  { id: 'actualidad', label: 'Convocatorias', icon: Megaphone },
  { id: 'experiencias', label: 'Experiencias', icon: Sparkles },
  { id: 'portada', label: 'Portada y Equipo', icon: ImageIcon },
  { id: 'somos', label: 'Somos', icon: BookOpen },
  { id: 'lineas', label: 'Líneas', icon: BookOpen },
  { id: 'huella', label: 'Huella y Mapa', icon: Compass },
  { id: 'archivo', label: 'Archivo y Voces', icon: ImageIcon },
  { id: 'aliados', label: 'Aliados y Estímulos', icon: Handshake },
  { id: 'contacto', label: 'Contacto', icon: Phone },
  { id: 'equipo', label: 'Equipo Editor', icon: Users },
];

export const AdminWorkspace: React.FC<AdminWorkspaceProps> = ({ onExitAdmin }) => {
  const {
    authReady,
    user,
    isAdmin,
    adminChecking,
    authError,
    deniedEmail,
    loginWithGoogle,
    logout,
    experiences,
    noticias,
    allies,
    submissions,
    seedInitialCloudContent,
  } = useSiteContent();

  const newSubmissionsCount = submissions.filter((s) => s.status === 'nueva').length;

  const [activeTab, setActiveTab] = useState<AdminTab>('resumen');
  const [toast, setToast] = useState<{ message: string; isError?: boolean } | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const notify = (message: string, isError = false) => {
    setToast({ message, isError });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3800);
  };

  /* 1. PANTALLA DE CARGA O INICIO DE SESIÓN */
  if (!authReady || adminChecking) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 text-[#303069] animate-spin mx-auto" />
          <p className="text-sm font-sans text-[#303069]">Cargando panel editorial...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    const rejectedEmail = deniedEmail || user?.email || null;
    return (
      <div className="min-h-screen bg-[#FFEFE0] text-[#1c1a24] flex flex-col justify-center items-center p-6 paper-grain">
        <div className="max-w-md w-full bg-white border border-[#303069]/15 rounded-2xl shadow-xl p-8 space-y-6">
          <div className="space-y-2.5 text-center">
            <img
              src="/images/aquelarte/graphics/logo.webp"
              alt="Aquelarte"
              className="w-14 h-14 rounded-full mx-auto object-cover border border-[#303069]/20"
            />
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 bg-[#303069]/8 border border-[#303069]/15 rounded-md text-[11px] font-sans uppercase tracking-[0.18em] text-[#893B68] font-bold">
              <Lock className="w-3 h-3" />
              <span>Acceso Privado · Equipo</span>
            </div>
            <h1 className="text-3xl font-serif font-bold text-[#303069]">
              Panel de Aquelarte
            </h1>
            <p className="text-sm text-[#303069]/75 leading-relaxed">
              Este espacio es privado. Únicamente pueden ingresar las cuentas de Google (Gmail) autorizadas previamente por la dirección de la fundación.
            </p>
          </div>

          {authError && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <div className="space-y-1">
                <p className="font-semibold">Ingreso no autorizado</p>
                <p className="text-red-800/90 leading-relaxed">{authError}</p>
                {rejectedEmail && (
                  <p className="font-mono text-[11px] text-red-700 pt-0.5">
                    Correo verificado: {rejectedEmail}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              onClick={loginWithGoogle}
              className="w-full py-3.5 px-5 bg-[#303069] hover:bg-[#893B68] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2.5 shadow-sm"
            >
              <ShieldCheck className="w-4 h-4 text-[#D8982A]" />
              <span>{authError ? 'Intentar con otro Gmail autorizado' : 'Entrar con Google (Gmail autorizado)'}</span>
            </button>

            {user && (
              <button
                type="button"
                onClick={logout}
                className="w-full py-2.5 px-4 bg-neutral-100 hover:bg-neutral-200 text-[#303069] text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Cerrar sesión actual
              </button>
            )}

            <button
              type="button"
              onClick={onExitAdmin}
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#303069]/80 hover:text-[#303069] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al sitio web público</span>
            </button>
          </div>

          <p className="text-[11px] text-center text-[#303069]/60 border-t border-[#303069]/10 pt-4 leading-relaxed">
            Cualquier correo de Google que no esté en la lista privada del equipo será bloqueado automáticamente.
          </p>
        </div>
      </div>
    );
  }

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  /* 2. ESPACIO DE TRABAJO EDITORIAL */
  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1c1a24] flex flex-col lg:flex-row">
      {/* Barra Lateral Escritorio */}
      <aside className="hidden lg:flex lg:w-[270px] bg-white border-r border-[#303069]/12 flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div className="p-5 space-y-6 overflow-y-auto">
          <div className="flex items-center gap-3 px-2">
            <img
              src="/images/aquelarte/graphics/logo.webp"
              alt="Aquelarte"
              className="w-9 h-9 rounded-full object-cover border border-[#303069]/20"
            />
            <div>
              <div className="font-serif font-bold text-lg text-[#303069] leading-none">Aquelarte</div>
              <div className="text-[11px] text-[#893B68] font-medium pt-0.5">Editor de contenido</div>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-[#303069] text-white shadow-sm'
                      : 'text-[#303069]/80 hover:bg-[#FFEFE0]/60 hover:text-[#303069]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate flex-1">{item.label}</span>
                  {item.id === 'actualidad' && newSubmissionsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#D8982A] text-[#003909]">
                      {newSubmissionsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#303069]/10 space-y-2.5">
          <div className="px-2">
            <div className="text-xs font-semibold text-[#303069] truncate">{user.displayName || 'Editorx'}</div>
            <div className="text-[11px] text-[#303069]/65 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      {/* Columna Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Cabecera Superior */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#303069]/12 px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#303069] hover:bg-neutral-100 cursor-pointer"
              aria-label="Abrir menú del panel"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="text-[11px] text-[#303069]/60 font-medium hidden sm:block">Panel de Administración</div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-[#303069] truncate">
                {currentNav.label}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFEFE0] hover:bg-[#D8982A] text-[#303069] hover:text-[#003909] border border-[#303069]/20 text-xs font-bold rounded-full transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ver web pública</span>
          </button>
        </header>

        {/* Menú Móvil del Panel */}
        {mobileNavOpen && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 lg:hidden flex">
            <div className="w-72 max-w-[85vw] bg-white h-full flex flex-col justify-between p-5 shadow-2xl">
              <div className="space-y-4 overflow-y-auto">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-lg text-[#303069]">Secciones a editar</span>
                  <button type="button" onClick={() => setMobileNavOpen(false)} className="p-1.5 cursor-pointer">
                    <X className="w-5 h-5 text-[#303069]" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileNavOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer text-left ${
                          activeTab === item.id ? 'bg-[#303069] text-white' : 'text-[#303069]'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-red-700 border-t border-neutral-100 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar sesión</span>
              </button>
            </div>
            <div className="flex-1" onClick={() => setMobileNavOpen(false)} />
          </div>
        )}

        {/* Aviso flotante de confirmación */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-fadeIn">
            <div
              className={`px-4 py-3 rounded-xl shadow-lg border flex items-center gap-2.5 text-xs font-semibold ${
                toast.isError
                  ? 'bg-red-50 border-red-200 text-red-800'
                  : 'bg-[#003909] border-[#D8982A]/40 text-[#FFEFE0]'
              }`}
            >
              {toast.isError ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#D8982A] shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        {/* Contenido Editable */}
        <main className="flex-1 p-4 sm:p-8 max-w-5xl w-full mx-auto space-y-6">
          {activeTab === 'resumen' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 sm:p-8 space-y-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#893B68]">
                  Bienvenidx, {user.displayName?.split(' ')[0] || 'Equipo Aquelarte'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#303069]">
                  ¿Qué quieres actualizar hoy en la web?
                </h3>
                <p className="text-sm text-[#303069]/75 max-w-2xl leading-relaxed">
                  Todo lo que guardes aquí se refleja de inmediato en la página pública para cualquier visitante, sin tocar código. Elige un acceso directo o usa el menú de la izquierda.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('actualidad')}
                    className="p-4 rounded-xl border border-[#303069]/15 bg-[#FAF9F6] hover:bg-[#FFEFE0] text-left space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#893B68]">Convocatorias</div>
                    <div className="text-2xl font-serif font-bold text-[#303069] tabular-nums">
                      {noticias.filter((n) => n.published).length}
                    </div>
                    <div className="text-xs text-[#303069]/70">
                      {newSubmissionsCount > 0
                        ? `${newSubmissionsCount} inscripciones nuevas →`
                        : 'Convocatorias activas →'}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('experiencias')}
                    className="p-4 rounded-xl border border-[#303069]/15 bg-[#FAF9F6] hover:bg-[#FFEFE0] text-left space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#893B68]">Experiencias</div>
                    <div className="text-2xl font-serif font-bold text-[#303069] tabular-nums">
                      {experiences.filter((e) => e.active).length}
                    </div>
                    <div className="text-xs text-[#303069]/70">Tarjetas visibles →</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('aliados')}
                    className="p-4 rounded-xl border border-[#303069]/15 bg-[#FAF9F6] hover:bg-[#FFEFE0] text-left space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#893B68]">Aliados</div>
                    <div className="text-2xl font-serif font-bold text-[#303069] tabular-nums">
                      {allies.filter((a) => a.active).length}
                    </div>
                    <div className="text-xs text-[#303069]/70">Logos publicados →</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('portada')}
                    className="p-4 rounded-xl border border-[#303069]/15 bg-[#FAF9F6] hover:bg-[#FFEFE0] text-left space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#893B68]">Portada</div>
                    <div className="text-base font-serif font-bold text-[#303069] pt-1">Foto y títulos</div>
                    <div className="text-xs text-[#303069]/70">Cambiar portada →</div>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-base font-serif font-bold text-[#303069]">
                    Copia de respaldo en la nube
                  </h4>
                  <p className="text-xs text-[#303069]/75 max-w-xl">
                    Cada vez que guardas una sección se sube automáticamente a la nube. Si deseas guardar ahora mismo todo el contenido inicial completo en la base de datos, presiona este botón una sola vez.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={seeding}
                  onClick={async () => {
                    setSeeding(true);
                    try {
                      await seedInitialCloudContent();
                      notify('Todo el contenido actual quedó guardado en la nube.');
                    } catch {
                      notify('No pudimos completar la sincronización.', true);
                    } finally {
                      setSeeding(false);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer shrink-0 disabled:opacity-60"
                >
                  {seeding ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
                  <span>{seeding ? 'Sincronizando...' : 'Guardar todo en la nube'}</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'portada' && <HeroAndAficheEditor onNotify={notify} />}
          {activeTab === 'somos' && <ManifestoEditor onNotify={notify} />}
          {activeTab === 'lineas' && <WorkLinesEditor onNotify={notify} />}
          {activeTab === 'huella' && <HuellaAndCartografiaEditor onNotify={notify} />}
          {activeTab === 'experiencias' && <ExperiencesEditor onNotify={notify} />}
          {activeTab === 'actualidad' && <NoticiasEditor onNotify={notify} />}
          {activeTab === 'archivo' && <ArchivoAndVocesEditor onNotify={notify} />}
          {activeTab === 'aliados' && <AlliesAndStimuliEditor onNotify={notify} />}
          {activeTab === 'contacto' && <ContactAndTransparencyEditor onNotify={notify} />}
          {activeTab === 'equipo' && <TeamAccessEditor onNotify={notify} />}
        </main>
      </div>
    </div>
  );
};
