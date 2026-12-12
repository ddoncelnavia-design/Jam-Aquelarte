import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Save,
  UserPlus,
  Shield,
  Search,
  Loader2,
  X,
  Download,
  CheckCircle2,
  MessageCircle,
  RefreshCw,
  Lock,
  PauseCircle,
  PlayCircle,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  EditableExperience,
  EditableNoticia,
  EditableAlly,
  EditableStimulus,
  ConvocatoriaSubmissionDoc,
} from '../../types/cms';
import { ImageFieldPicker } from './ImageFieldPicker';
import { createCleanId } from '../../utils/imageUpload';
import { SmartImage } from '../SmartImage';

interface NotifyFn {
  (msg: string, isError?: boolean): void;
}

const inputCls =
  'w-full px-3.5 py-2.5 text-sm bg-white border border-[#303069]/20 rounded-lg focus:outline-none focus:border-[#303069] text-[#1c1a24]';
const textareaCls =
  'w-full px-3.5 py-2.5 text-sm bg-white border border-[#303069]/20 rounded-lg focus:outline-none focus:border-[#303069] text-[#1c1a24] leading-relaxed';
const labelCls = 'block text-xs font-semibold text-[#303069] mb-1.5';

function ConfirmDeleteModal({
  title,
  onConfirm,
  onCancel,
}: {
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-neutral-200 max-w-md w-full p-6 space-y-4 shadow-2xl">
        <h4 className="text-lg font-serif font-bold text-[#303069]">¿Eliminar "{title}"?</h4>
        <p className="text-sm text-[#303069]/75">
          Esta acción quitará este elemento de la página web pública. Si solo quieres ocultarlo temporalmente, puedes usar el botón Ocultar.
        </p>
        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-[#303069] bg-neutral-100 hover:bg-neutral-200 rounded-lg cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 1. EXPERIENCIAS VIVAS
 * ========================================================================== */
const LINE_NAME_MAP: Record<string, string> = {
  creacion: 'Creación y Experimentación',
  circulacion: 'Encuentro y Circulación',
  lectura: 'Lectura y Mediación',
  editorial: 'Editorial y Nuevas Voces',
  gestion: 'Gestión Cultural',
};

export const ExperiencesEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { experiences, saveExperience, deleteExperience } = useSiteContent();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<EditableExperience | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<EditableExperience | null>(null);

  const filtered = experiences.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.categoryTag.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.name.trim() || !editing.formatDescription.trim()) {
      onNotify('Por favor escribe al menos el nombre y la descripción.', true);
      return;
    }
    setSaving(true);
    try {
      await saveExperience({
        ...editing,
        lineName: LINE_NAME_MAP[editing.lineId] || editing.lineName,
      });
      onNotify(`Experiencia "${editing.name}" guardada.`);
      setEditing(null);
    } catch {
      onNotify('No pudimos guardar esta experiencia.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= experiences.length) return;
    const a = experiences[idx];
    const b = experiences[target];
    await Promise.all([
      saveExperience({ ...a, order: b.order }),
      saveExperience({ ...b, order: a.order }),
    ]);
    onNotify('Orden de experiencias actualizado.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">Experiencias Vivas</h3>
            <p className="text-xs text-[#303069]/70 mt-0.5">
              Edita textos, cambia fotografías, reordena u oculta cualquiera de los recuadros de Experiencias.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setEditing({
                id: createCleanId('exp'),
                name: 'Nueva Experiencia',
                categoryTag: 'ENCUENTRO CULTURAL',
                lineId: 'circulacion',
                lineName: 'Encuentro y Circulación',
                formatDescription: '',
                targetAudience: 'Para toda la comunidad interesada en la palabra y el arte.',
                potentialHosts: ['Bibliotecas', 'Centros culturales'],
                actionType: 'none',
                photoUrl: '/images/aquelarte/comunidad/comunidad_1.webp',
                secondaryPhotoUrl: '',
                photoAlt: 'Experiencia cultural Aquelarte',
                ctaLabel: '',
                layoutSlot: 'card',
                themeColor: 'violeta',
                active: true,
                hasDetailModal: false,
                order: experiences.length + 1,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Nueva experiencia</span>
          </button>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[#303069]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar experiencia por nombre o categoría..."
            className={`${inputCls} pl-10`}
          />
        </div>

        <div className="divide-y divide-[#303069]/10 border border-[#303069]/10 rounded-xl overflow-hidden">
          {filtered.map((exp, idx) => (
            <div
              key={exp.id}
              className={`p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white hover:bg-[#FAF9F6] transition-colors ${
                !exp.active ? 'opacity-55' : ''
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-16 h-14 rounded-lg overflow-hidden border border-[#303069]/15 shrink-0 bg-neutral-100">
                  <SmartImage src={exp.photoUrl} alt={exp.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 text-xs text-[#893B68] font-semibold">
                    <span>{exp.categoryTag || exp.lineName}</span>
                    <span>·</span>
                    <span className="text-[#303069]/60">
                      {exp.layoutSlot === 'featured'
                        ? 'Portada destacada'
                        : exp.layoutSlot === 'spotlight'
                        ? 'Destacada derecha'
                        : exp.layoutSlot === 'wide'
                        ? 'Franja horizontal'
                        : exp.layoutSlot === 'bottom'
                        ? 'Fila final (3 cols)'
                        : 'Tarjeta estándar'}
                    </span>
                  </div>
                  <div className="text-base font-serif font-bold text-[#303069] truncate">{exp.name}</div>
                  <p className="text-xs text-[#303069]/70 line-clamp-1">{exp.formatDescription}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                {!search && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, -1)}
                      disabled={idx === 0}
                      className="p-2 rounded-lg border border-[#303069]/15 text-[#303069] hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                      aria-label="Subir"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(idx, 1)}
                      disabled={idx === filtered.length - 1}
                      className="p-2 rounded-lg border border-[#303069]/15 text-[#303069] hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                      aria-label="Bajar"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={async () => {
                    await saveExperience({ ...exp, active: !exp.active });
                    onNotify(exp.active ? `"${exp.name}" oculta en la web.` : `"${exp.name}" visible nuevamente.`);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#303069]/15 text-xs font-semibold text-[#303069] hover:bg-neutral-100 cursor-pointer"
                >
                  {exp.active ? <Eye className="w-3.5 h-3.5 text-[#003909]" /> : <EyeOff className="w-3.5 h-3.5" />}
                  <span>{exp.active ? 'Visible' : 'Oculta'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setEditing(exp)}
                  className="px-3.5 py-2 rounded-lg bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold cursor-pointer"
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmDelete(exp)}
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                  aria-label="Eliminar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Editor */}
      {editing && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#303069]/20 shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#303069]/10 flex items-center justify-between">
              <h4 className="text-xl font-serif font-bold text-[#303069]">
                {editing.name || 'Editar Experiencia'}
              </h4>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-full hover:bg-neutral-100 text-[#303069] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Nombre de la experiencia *</label>
                  <input
                    type="text"
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Categoría o subtítulo superior</label>
                  <input
                    type="text"
                    value={editing.categoryTag}
                    onChange={(e) => setEditing({ ...editing, categoryTag: e.target.value })}
                    placeholder="Ej. CÍRCULO DE MUJERES"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Descripción *</label>
                <textarea
                  rows={4}
                  value={editing.formatDescription}
                  onChange={(e) => setEditing({ ...editing, formatDescription: e.target.value })}
                  className={textareaCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Color de tarjeta</label>
                  <select
                    value={editing.themeColor}
                    onChange={(e) =>
                      setEditing({ ...editing, themeColor: e.target.value as EditableExperience['themeColor'] })
                    }
                    className={inputCls}
                  >
                    <option value="violeta">Violeta oscuro</option>
                    <option value="rosa">Rosa vino</option>
                    <option value="verde">Verde bosque</option>
                    <option value="crema">Crema claro</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Ubicación en el diseño</label>
                  <select
                    value={editing.layoutSlot}
                    onChange={(e) =>
                      setEditing({ ...editing, layoutSlot: e.target.value as EditableExperience['layoutSlot'] })
                    }
                    className={inputCls}
                  >
                    <option value="card">Tarjeta normal (cuadrícula)</option>
                    <option value="bottom">Fila inferior (3 columnas)</option>
                    <option value="wide">Franja horizontal amplia</option>
                    <option value="featured">Foto grande izquierda (Fila 1)</option>
                    <option value="spotlight">Tarjeta derecha (Fila 1)</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Línea de trabajo</label>
                  <select
                    value={editing.lineId}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        lineId: e.target.value as EditableExperience['lineId'],
                        lineName: LINE_NAME_MAP[e.target.value] || editing.lineName,
                      })
                    }
                    className={inputCls}
                  >
                    <option value="circulacion">Encuentro y Circulación</option>
                    <option value="creacion">Creación y Experimentación</option>
                    <option value="lectura">Lectura y Mediación</option>
                    <option value="editorial">Editorial y Nuevas Voces</option>
                    <option value="gestion">Gestión Cultural</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Texto del botón (dejar vacío si no lleva botón)</label>
                  <input
                    type="text"
                    value={editing.ctaLabel}
                    onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })}
                    placeholder="Ej. Llevar a mi espacio"
                    className={inputCls}
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2.5 text-sm font-medium text-[#303069] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editing.hasDetailModal}
                      onChange={(e) =>
                        setEditing({
                          ...editing,
                          hasDetailModal: e.target.checked,
                          actionType: e.target.checked ? 'both' : 'none',
                        })
                      }
                      className="w-4 h-4 accent-[#303069]"
                    />
                    <span>Mostrar ventana emergente ("Cómo sucede →")</span>
                  </label>
                </div>
              </div>

              <ImageFieldPicker
                label="Fotografía principal"
                value={editing.photoUrl}
                onChange={(url) => setEditing({ ...editing, photoUrl: url })}
              />

              <ImageFieldPicker
                label="Segunda fotografía (opcional, para tarjetas dobles)"
                value={editing.secondaryPhotoUrl}
                onChange={(url) => setEditing({ ...editing, secondaryPhotoUrl: url })}
              />
            </div>

            <div className="px-6 py-4 border-t border-[#303069]/10 flex justify-end gap-3 bg-[#FAF9F6]">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs font-semibold text-[#303069] bg-white border border-[#303069]/20 rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#003909] hover:bg-[#303069] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Guardar experiencia</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <ConfirmDeleteModal
          title={confirmDelete.name}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={async () => {
            await deleteExperience(confirmDelete.id);
            onNotify(`"${confirmDelete.name}" eliminada.`);
            setConfirmDelete(null);
          }}
        />
      )}
    </div>
  );
};

/* ============================================================================
 * 2. ACTUALIDAD Y CONVOCATORIAS
 * ========================================================================== */
const CATEGORY_LABELS: Record<EditableNoticia['category'], string> = {
  convocatoria: 'Convocatoria',
  novedad: 'Novedad',
  relevante: 'Información relevante',
};

const STATUS_LABELS: Record<NonNullable<EditableNoticia['status']>, string> = {
  abierta: 'Convocatoria abierta',
  proximamente: 'Próximamente',
  cerrada: 'Cerrada',
  permanente: 'Permanente',
};

function formatSubmissionDate(createdAt?: ConvocatoriaSubmissionDoc['createdAt']): string {
  if (!createdAt) return 'Reciente';
  try {
    const date =
      typeof createdAt.toDate === 'function'
        ? createdAt.toDate()
        : typeof createdAt.seconds === 'number'
        ? new Date(createdAt.seconds * 1000)
        : null;
    if (!date) return 'Reciente';
    return date.toLocaleString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Reciente';
  }
}

export const NoticiasEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const {
    noticias,
    saveNoticia,
    deleteNoticia,
    submissions,
    updateSubmissionStatus,
    deleteSubmission,
    refreshTeamData,
  } = useSiteContent();

  const [subTab, setSubTab] = useState<'publicaciones' | 'inscripciones'>('publicaciones');
  const [filterNoticiaId, setFilterNoticiaId] = useState<string>('all');
  const [refreshingSubs, setRefreshingSubs] = useState(false);

  const [editing, setEditing] = useState<EditableNoticia | null>(null);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<EditableNoticia | null>(null);
  const [confirmDeleteSub, setConfirmDeleteSub] = useState<ConvocatoriaSubmissionDoc | null>(null);

  const newSubmissionsCount = submissions.filter((s) => s.status === 'nueva').length;

  const filteredSubmissions =
    filterNoticiaId === 'all'
      ? submissions
      : submissions.filter((s) => s.noticiaId === filterNoticiaId);

  const uniqueConvocatorias = Array.from(
    new Map(submissions.map((s) => [s.noticiaId, s.noticiaTitle])).entries()
  );

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim() || !editing.summary.trim()) {
      onNotify('Escribe al menos un título y un resumen corto.', true);
      return;
    }
    if ((editing.ctaAction || 'form') === 'link' && !editing.ctaUrl?.trim()) {
      onNotify('Escribe el enlace web al que debe llevar el botón.', true);
      return;
    }
    setSaving(true);
    try {
      await saveNoticia(editing);
      onNotify(`Publicación "${editing.title}" guardada.`);
      setEditing(null);
    } catch {
      onNotify('No pudimos guardar la convocatoria.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleExportCsv = () => {
    if (filteredSubmissions.length === 0) return;
    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const headers = ['Fecha', 'Convocatoria', 'Nombre', 'Contacto', 'Territorio', 'Colectivo', 'Mensaje', 'Estado'];
    const rows = filteredSubmissions.map((s) =>
      [
        formatSubmissionDate(s.createdAt),
        s.noticiaTitle,
        s.fullName,
        s.contactInfo,
        s.territory,
        s.collective,
        s.message,
        s.status,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `inscripciones-aquelarte-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify('Listado descargado en formato CSV.');
  };

  return (
    <div className="space-y-6">
      {/* Selector superior: Publicaciones vs Inscripciones recibidas */}
      <div className="flex flex-wrap items-center gap-2 bg-white border border-[#303069]/15 rounded-2xl p-2">
        <button
          type="button"
          onClick={() => setSubTab('publicaciones')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            subTab === 'publicaciones'
              ? 'bg-[#303069] text-white'
              : 'text-[#303069]/80 hover:bg-[#FAF9F6]'
          }`}
        >
          Publicaciones ({noticias.length})
        </button>

        <button
          type="button"
          onClick={() => setSubTab('inscripciones')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-2 ${
            subTab === 'inscripciones'
              ? 'bg-[#303069] text-white'
              : 'text-[#303069]/80 hover:bg-[#FAF9F6]'
          }`}
        >
          <span>Inscripciones recibidas ({submissions.length})</span>
          {newSubmissionsCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D8982A] text-[#003909]">
              {newSubmissionsCount} nuevas
            </span>
          )}
        </button>
      </div>

      {subTab === 'publicaciones' ? (
        <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#303069]">Convocatorias</h3>
              <p className="text-xs text-[#303069]/70 mt-0.5">
                Publica convocatorias abiertas, novedades o eventos. El botón de cada tarjeta abre un formulario propio (que guarda inscritos y permite enviar por WhatsApp) o enlaza directo adonde elijas.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditing({
                  id: createCleanId('noti'),
                  title: '',
                  category: 'convocatoria',
                  categoryLabel: 'Convocatoria',
                  status: 'abierta',
                  statusLabel: 'Convocatoria abierta',
                  date: 'Hasta completar cupos',
                  summary: '',
                  content: [''],
                  ctaLabel: 'Quiero participar',
                  ctaAction: 'form',
                  ctaUrl: '',
                  published: true,
                  order: noticias.length + 1,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Publicar convocatoria</span>
            </button>
          </div>

          {noticias.length === 0 ? (
            <div className="p-10 text-center bg-[#FAF9F6] border border-dashed border-[#303069]/25 rounded-xl space-y-3">
              <p className="text-base font-serif text-[#303069] font-semibold">
                No hay publicaciones creadas todavía
              </p>
              <p className="text-xs text-[#303069]/70 max-w-md mx-auto">
                Cuando quieras abrir una nueva convocatoria de poesía, taller o voluntariado, haz clic en "Publicar convocatoria".
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#303069]/10 border border-[#303069]/10 rounded-xl overflow-hidden">
              {noticias.map((item) => {
                const subCount = submissions.filter((s) => s.noticiaId === item.id).length;
                return (
                  <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#893B68] font-semibold">
                        <span>{item.statusLabel || item.categoryLabel}</span>
                        <span>·</span>
                        <span className="font-mono text-[#303069]/70">{item.date}</span>
                        <span>·</span>
                        <span className="text-[#003909]">
                          {(item.ctaAction || 'form') === 'whatsapp'
                            ? 'Directo a WhatsApp'
                            : (item.ctaAction || 'form') === 'link'
                            ? 'Enlace externo'
                            : (item.ctaAction || 'form') === 'contact'
                            ? 'Ir a Contacto'
                            : 'Formulario + WhatsApp'}
                        </span>
                        {subCount > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setFilterNoticiaId(item.id);
                              setSubTab('inscripciones');
                            }}
                            className="text-[#303069] underline cursor-pointer font-bold"
                          >
                            ({subCount} inscritos)
                          </button>
                        )}
                        {!item.published && <span className="text-amber-700 font-bold">(Borrador oculto)</span>}
                      </div>
                      <div className="text-base font-serif font-bold text-[#303069]">{item.title}</div>
                      <p className="text-xs text-[#303069]/75 line-clamp-1">{item.summary}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={async () => {
                          await saveNoticia({ ...item, published: !item.published });
                          onNotify(item.published ? 'Publicación ocultada.' : 'Publicación visible en la web.');
                        }}
                        className="px-3 py-2 rounded-lg border border-[#303069]/15 text-xs font-semibold text-[#303069] cursor-pointer"
                      >
                        {item.published ? 'Ocultar' : 'Publicar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(item)}
                        className="px-3.5 py-2 rounded-lg bg-[#303069] text-white text-xs font-semibold cursor-pointer"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(item)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#303069]">Inscripciones recibidas</h3>
              <p className="text-xs text-[#303069]/70 mt-0.5">
                Aquí llegan todas las personas que llenan el formulario de tus convocatorias, incluso antes o además de escribir por WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={refreshingSubs}
                onClick={async () => {
                  setRefreshingSubs(true);
                  await refreshTeamData();
                  setRefreshingSubs(false);
                  onNotify('Lista de inscripciones actualizada.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#303069]/20 text-xs font-semibold text-[#303069] hover:bg-[#FAF9F6] cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshingSubs ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>

              {filteredSubmissions.length > 0 && (
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#003909] hover:bg-[#303069] text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar Excel / CSV</span>
                </button>
              )}
            </div>
          </div>

          {uniqueConvocatorias.length > 1 && (
            <div className="max-w-sm">
              <label className={labelCls}>Filtrar por convocatoria</label>
              <select
                value={filterNoticiaId}
                onChange={(e) => setFilterNoticiaId(e.target.value)}
                className={inputCls}
              >
                <option value="all">Todas las convocatorias ({submissions.length})</option>
                {uniqueConvocatorias.map(([id, title]) => (
                  <option key={id} value={id}>
                    {title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {filteredSubmissions.length === 0 ? (
            <div className="p-10 text-center bg-[#FAF9F6] border border-dashed border-[#303069]/25 rounded-xl space-y-2">
              <p className="text-base font-serif text-[#303069] font-semibold">
                Aún no hay inscripciones registradas
              </p>
              <p className="text-xs text-[#303069]/70 max-w-md mx-auto">
                Cuando alguien complete el formulario en alguna convocatoria pública, sus datos aparecerán guardados aquí automáticamente.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredSubmissions.map((sub) => {
                const phoneDigits = sub.contactInfo.replace(/\D/g, '');
                const canReplyWhatsapp = phoneDigits.length >= 7 && !sub.contactInfo.includes('@');
                const replyWaUrl = canReplyWhatsapp
                  ? `https://api.whatsapp.com/send?phone=${
                      phoneDigits.startsWith('57') || phoneDigits.length > 10 ? phoneDigits : `57${phoneDigits}`
                    }&text=${encodeURIComponent(
                      `Hola ${sub.fullName}, te escribimos de la Fundación Cultural Aquelarte sobre tu inscripción a "${sub.noticiaTitle}".`
                    )}`
                  : null;

                return (
                  <div
                    key={sub.id}
                    className={`p-4 sm:p-5 rounded-xl border transition-colors space-y-3 ${
                      sub.status === 'nueva'
                        ? 'border-[#D8982A]/60 bg-[#FFEFE0]/35'
                        : 'border-[#303069]/12 bg-white'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              sub.status === 'nueva'
                                ? 'bg-[#D8982A] text-[#003909]'
                                : 'bg-[#003909]/10 text-[#003909]'
                            }`}
                          >
                            {sub.status === 'nueva' ? 'Nueva' : 'Revisada'}
                          </span>
                          <span className="font-semibold text-[#893B68]">{sub.noticiaTitle}</span>
                          <span className="text-[#303069]/50">·</span>
                          <span className="font-mono text-[11px] text-[#303069]/65">
                            {formatSubmissionDate(sub.createdAt)}
                          </span>
                        </div>
                        <div className="text-base font-serif font-bold text-[#303069]">
                          {sub.fullName}
                        </div>
                        <div className="text-xs text-[#303069]/80 flex flex-wrap gap-x-4 gap-y-1">
                          <span>
                            <strong>Contacto:</strong> {sub.contactInfo}
                          </span>
                          {sub.territory && (
                            <span>
                              <strong>Territorio:</strong> {sub.territory}
                            </span>
                          )}
                          {sub.collective && (
                            <span>
                              <strong>Espacio / Colectivo:</strong> {sub.collective}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {replyWaUrl && (
                          <a
                            href={replyWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#003909] hover:bg-[#893B68] text-white text-xs font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={async () => {
                            const next = sub.status === 'nueva' ? 'revisada' : 'nueva';
                            await updateSubmissionStatus(sub.id, next);
                            onNotify(next === 'revisada' ? 'Marcada como revisada.' : 'Marcada como nueva.');
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#303069]/20 text-xs font-semibold text-[#303069] hover:bg-neutral-50 cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#003909]" />
                          <span>{sub.status === 'nueva' ? 'Marcar revisada' : 'Revisada'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSub(sub)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          aria-label="Eliminar inscripción"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#1c1a24]/85 bg-white/80 p-3 rounded-lg border border-[#303069]/10 whitespace-pre-line">
                      {sub.message}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {editing && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#303069]/20 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#303069]/10 flex items-center justify-between">
              <h4 className="text-xl font-serif font-bold text-[#303069]">
                {editing.title ? 'Editar publicación' : 'Nueva convocatoria o novedad'}
              </h4>
              <button type="button" onClick={() => setEditing(null)} className="p-2 rounded-full hover:bg-neutral-100 cursor-pointer">
                <X className="w-5 h-5 text-[#303069]" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className={labelCls}>Título *</label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  placeholder="Ej. Convocatoria abierta: Jam Poético de San Antonio"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className={labelCls}>Tipo</label>
                  <select
                    value={editing.category}
                    onChange={(e) => {
                      const cat = e.target.value as EditableNoticia['category'];
                      setEditing({ ...editing, category: cat, categoryLabel: CATEGORY_LABELS[cat] });
                    }}
                    className={inputCls}
                  >
                    <option value="convocatoria">Convocatoria</option>
                    <option value="novedad">Novedad</option>
                    <option value="relevante">Información relevante</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Estado</label>
                  <select
                    value={editing.status || 'abierta'}
                    onChange={(e) => {
                      const st = e.target.value as NonNullable<EditableNoticia['status']>;
                      setEditing({ ...editing, status: st, statusLabel: STATUS_LABELS[st] });
                    }}
                    className={inputCls}
                  >
                    <option value="abierta">Abierta</option>
                    <option value="proximamente">Próximamente</option>
                    <option value="cerrada">Cerrada</option>
                    <option value="permanente">Permanente</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Fecha o plazo</label>
                  <input
                    type="text"
                    value={editing.date}
                    onChange={(e) => setEditing({ ...editing, date: e.target.value })}
                    placeholder="Ej. Hasta el 30 de mayo"
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Resumen breve (visible en la tarjeta) *</label>
                <textarea
                  rows={2}
                  value={editing.summary}
                  onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                  className={textareaCls}
                />
              </div>

              <div>
                <label className={labelCls}>Información completa / Bases (un párrafo por renglón)</label>
                <textarea
                  rows={5}
                  value={editing.content.join('\n')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      content: e.target.value.split('\n').filter((p) => p.trim() !== ''),
                    })
                  }
                  placeholder="Escribe aquí los detalles, requisitos o fechas..."
                  className={textareaCls}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Texto del botón</label>
                  <input
                    type="text"
                    value={editing.ctaLabel || ''}
                    onChange={(e) => setEditing({ ...editing, ctaLabel: e.target.value })}
                    placeholder="Ej. Quiero participar"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>¿Qué hace el botón al hacer clic?</label>
                  <select
                    value={editing.ctaAction || 'form'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        ctaAction: e.target.value as EditableNoticia['ctaAction'],
                      })
                    }
                    className={inputCls}
                  >
                    <option value="form">Abrir formulario + envío a WhatsApp (Recomendado)</option>
                    <option value="whatsapp">Ir directo a WhatsApp sin formulario</option>
                    <option value="link">Abrir enlace externo (ej. Google Form)</option>
                    <option value="contact">Bajar a la sección de Contacto final</option>
                  </select>
                </div>
              </div>

              {(editing.ctaAction || 'form') === 'link' && (
                <div>
                  <label className={labelCls}>Enlace externo (https://...) *</label>
                  <input
                    type="url"
                    value={editing.ctaUrl || ''}
                    onChange={(e) => setEditing({ ...editing, ctaUrl: e.target.value })}
                    placeholder="https://forms.gle/..."
                    className={inputCls}
                  />
                </div>
              )}

              <label className="flex items-center gap-2.5 text-sm font-medium text-[#303069] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                  className="w-4 h-4 accent-[#303069]"
                />
                <span>Mostrar publicada en la página</span>
              </label>
            </div>

            <div className="px-6 py-4 border-t border-[#303069]/10 flex justify-end gap-3 bg-[#FAF9F6]">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs font-semibold text-[#303069] bg-white border border-[#303069]/20 rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2 bg-[#003909] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Guardar publicación</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <ConfirmDeleteModal
          title={confirmDelete.title}
          onCancel={() => setConfirmDelete(null)}
          onConfirm={async () => {
            await deleteNoticia(confirmDelete.id);
            onNotify('Publicación eliminada.');
            setConfirmDelete(null);
          }}
        />
      )}

      {confirmDeleteSub && (
        <ConfirmDeleteModal
          title={`Inscripción de ${confirmDeleteSub.fullName}`}
          onCancel={() => setConfirmDeleteSub(null)}
          onConfirm={async () => {
            await deleteSubmission(confirmDeleteSub.id);
            onNotify('Inscripción eliminada.');
            setConfirmDeleteSub(null);
          }}
        />
      )}
    </div>
  );
};

/* ============================================================================
 * 3. ALIADOS Y ESTÍMULOS
 * ========================================================================== */
const PILLAR_LABELS: Record<EditableStimulus['pillar'], string> = {
  estimulos: 'Estímulos & Convocatorias',
  formacion: 'Formación & Fortalecimiento',
  redes: 'Redes & Articulación',
  consolidacion: 'Consolidación Institucional',
};

export const AlliesAndStimuliEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { allies, saveAlly, deleteAlly, stimuli, saveStimulus, deleteStimulus } = useSiteContent();
  const [editingAlly, setEditingAlly] = useState<EditableAlly | null>(null);
  const [editingStimulus, setEditingStimulus] = useState<EditableStimulus | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: 'ally' | 'stimulus'; id: string; title: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Aliados */}
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">Logos de Aliados</h3>
            <p className="text-xs text-[#303069]/70 mt-0.5">
              Agrega nuevos logos en PNG sin fondo (o usa la opción de mezcla transparente para fondos blancos) y reordénalos.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingAlly({
                id: createCleanId('ally'),
                name: '',
                src: '',
                alt: '',
                maxClass: 'h-[66px] sm:h-[80px] w-auto max-w-[155px] sm:max-w-[185px]',
                noMultiply: false,
                active: true,
                order: allies.length + 1,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar logo aliado</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {allies.map((ally) => (
            <div
              key={ally.id}
              className={`p-3.5 rounded-xl border border-[#303069]/15 bg-[#FFEFE0]/35 flex flex-col justify-between gap-2.5 ${
                !ally.active ? 'opacity-50' : ''
              }`}
            >
              <div className="h-16 flex items-center justify-center">
                {ally.src && (
                  <SmartImage
                    src={ally.src}
                    alt={ally.alt}
                    className={`max-h-14 w-auto object-contain ${ally.noMultiply ? '' : 'mix-blend-multiply'}`}
                  />
                )}
              </div>
              <div className="text-xs font-semibold text-[#303069] text-center truncate">{ally.name}</div>
              <div className="flex items-center justify-center gap-2 pt-1 border-t border-[#303069]/10">
                <button
                  type="button"
                  onClick={() => setEditingAlly(ally)}
                  className="text-xs font-semibold text-[#303069] hover:text-[#893B68] cursor-pointer"
                >
                  Editar
                </button>
                <span className="text-[#303069]/25">·</span>
                <button
                  type="button"
                  onClick={async () => {
                    await saveAlly({ ...ally, active: !ally.active });
                    onNotify(ally.active ? 'Logo ocultado.' : 'Logo visible.');
                  }}
                  className="text-xs text-[#303069]/75 hover:underline cursor-pointer"
                >
                  {ally.active ? 'Ocultar' : 'Mostrar'}
                </button>
                <span className="text-[#303069]/25">·</span>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ type: 'ally', id: ally.id, title: ally.name })}
                  className="text-xs text-red-600 hover:underline cursor-pointer"
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Estímulos & Memorias */}
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">Estímulos, Formación & Reconocimientos</h3>
            <p className="text-xs text-[#303069]/70 mt-0.5">
              Agrega nuevos estímulos o reconocimientos organizados por año (2024, 2025, 2026, 2027...).
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingStimulus({
                id: createCleanId('stim'),
                year: 2026,
                pillar: 'estimulos',
                pillarLabel: 'Estímulos & Convocatorias',
                program: '',
                title: '',
                description: '',
                featured: false,
                order: stimuli.length + 1,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar reconocimiento</span>
          </button>
        </div>

        <div className="divide-y divide-[#303069]/10 border border-[#303069]/10 rounded-xl overflow-hidden">
          {stimuli.map((st) => (
            <div key={st.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div className="space-y-0.5 min-w-0">
                <div className="text-xs font-mono text-[#893B68] font-bold">
                  {st.year} · {st.program}
                </div>
                <div className="text-base font-serif font-bold text-[#303069] truncate">{st.title}</div>
                <p className="text-xs text-[#303069]/70 line-clamp-1">{st.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditingStimulus(st)}
                  className="px-3 py-1.5 rounded-lg bg-[#303069] text-white text-xs font-semibold cursor-pointer"
                >
                  Editar
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ type: 'stimulus', id: st.id, title: st.title })}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Aliado */}
      {editingAlly && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#303069]/20 shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-serif font-bold text-[#303069]">Logo de Aliado</h4>
              <button type="button" onClick={() => setEditingAlly(null)} className="p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer">
                <X className="w-5 h-5 text-[#303069]" />
              </button>
            </div>
            <div>
              <label className={labelCls}>Nombre de la organización *</label>
              <input
                type="text"
                value={editingAlly.name}
                onChange={(e) =>
                  setEditingAlly({
                    ...editingAlly,
                    name: e.target.value,
                    alt: `Logo ${e.target.value}`,
                  })
                }
                className={inputCls}
              />
            </div>
            <ImageFieldPicker
              label="Imagen del logo *"
              value={editingAlly.src}
              onChange={(url) => setEditingAlly({ ...editingAlly, src: url })}
              preserveTransparency={true}
              aspectHint="Recomendado PNG sin fondo"
            />
            <label className="flex items-center gap-2 text-xs text-[#303069] cursor-pointer">
              <input
                type="checkbox"
                checked={!editingAlly.noMultiply}
                onChange={(e) => setEditingAlly({ ...editingAlly, noMultiply: !e.target.checked })}
                className="w-4 h-4 accent-[#303069]"
              />
              <span>Hacer transparente el fondo blanco automáticamente</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingAlly(null)} className="px-4 py-2 text-xs font-semibold text-[#303069] bg-neutral-100 rounded-lg cursor-pointer">
                Cancelar
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  if (!editingAlly.name.trim() || !editingAlly.src.trim()) {
                    onNotify('Ingresa el nombre y el logo del aliado.', true);
                    return;
                  }
                  setSaving(true);
                  try {
                    await saveAlly(editingAlly);
                    onNotify('Aliado guardado.');
                    setEditingAlly(null);
                  } catch {
                    onNotify('No pudimos guardar el aliado.', true);
                  } finally {
                    setSaving(false);
                  }
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#003909] rounded-lg cursor-pointer"
              >
                {saving ? 'Guardando...' : 'Guardar aliado'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Estímulo */}
      {editingStimulus && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#303069]/20 shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-serif font-bold text-[#303069]">Estímulo o Reconocimiento</h4>
              <button type="button" onClick={() => setEditingStimulus(null)} className="p-1.5 rounded-full hover:bg-neutral-100 cursor-pointer">
                <X className="w-5 h-5 text-[#303069]" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Año</label>
                <input
                  type="number"
                  value={editingStimulus.year}
                  onChange={(e) => setEditingStimulus({ ...editingStimulus, year: Number(e.target.value) || 2026 })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Categoría</label>
                <select
                  value={editingStimulus.pillar}
                  onChange={(e) => {
                    const p = e.target.value as EditableStimulus['pillar'];
                    setEditingStimulus({ ...editingStimulus, pillar: p, pillarLabel: PILLAR_LABELS[p] });
                  }}
                  className={inputCls}
                >
                  <option value="estimulos">Estímulos & Convocatorias</option>
                  <option value="formacion">Formación & Fortalecimiento</option>
                  <option value="redes">Redes & Articulación</option>
                  <option value="consolidacion">Consolidación Institucional</option>
                </select>
              </div>
            </div>
            <div>
              <label className={labelCls}>Programa o entidad *</label>
              <input
                type="text"
                value={editingStimulus.program}
                onChange={(e) => setEditingStimulus({ ...editingStimulus, program: e.target.value })}
                placeholder="Ej. Estímulos Cali 2026"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Título del proyecto *</label>
              <input
                type="text"
                value={editingStimulus.title}
                onChange={(e) => setEditingStimulus({ ...editingStimulus, title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Descripción *</label>
              <textarea
                rows={3}
                value={editingStimulus.description}
                onChange={(e) => setEditingStimulus({ ...editingStimulus, description: e.target.value })}
                className={textareaCls}
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingStimulus(null)} className="px-4 py-2 text-xs font-semibold text-[#303069] bg-neutral-100 rounded-lg cursor-pointer">
                Cancelar
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  if (!editingStimulus.program.trim() || !editingStimulus.title.trim()) {
                    onNotify('Completa programa y título.', true);
                    return;
                  }
                  setSaving(true);
                  try {
                    await saveStimulus(editingStimulus);
                    onNotify('Reconocimiento guardado.');
                    setEditingStimulus(null);
                  } catch {
                    onNotify('No pudimos guardar el reconocimiento.', true);
                  } finally {
                    setSaving(false);
                  }
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#003909] rounded-lg cursor-pointer"
              >
                {saving ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDeleteModal
          title={deleteTarget.title}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={async () => {
            if (deleteTarget.type === 'ally') {
              await deleteAlly(deleteTarget.id);
              onNotify('Aliado eliminado.');
            } else {
              await deleteStimulus(deleteTarget.id);
              onNotify('Reconocimiento eliminado.');
            }
            setDeleteTarget(null);
          }}
        />
      )}
    </div>
  );
};

/* ============================================================================
 * 4. EQUIPO EDITOR (ACCESO PRIVADO CON LISTA BLANCA DE GMAIL)
 * ========================================================================== */
export const TeamAccessEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { adminsList, invitesList, inviteTeamMember, toggleInviteActive, revokeTeamMember, isRootAdmin, user } = useSiteContent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inviting, setInviting] = useState(false);

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) {
      onNotify('Escribe un nombre y un correo de Google (Gmail) válido.', true);
      return;
    }
    setInviting(true);
    try {
      await inviteTeamMember(name, email);
      setName('');
      setEmail('');
      onNotify('Correo autorizado. Esa persona ya puede entrar con su botón de Google.');
    } catch (err: unknown) {
      const msg = err instanceof Error && err.message ? err.message : 'No pudimos agregar a esta persona.';
      onNotify(msg, true);
    } finally {
      setInviting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#893B68] mb-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Acceso Privado del Equipo</span>
            </div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">Correos Gmail autorizados</h3>
            <p className="text-xs text-[#303069]/75 mt-1 max-w-2xl leading-relaxed">
              El panel administrativo es privado: únicamente pueden ingresar los correos de Google listados aquí. Cualquier otra cuenta que intente acceder desde &ldquo;Acceso equipo&rdquo; será rechazada automáticamente.
            </p>
          </div>
        </div>

        {isRootAdmin ? (
          <form onSubmit={handleInvite} className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 bg-[#FAF9F6] border border-[#303069]/15 rounded-xl items-end">
            <div className="sm:col-span-4">
              <label className={labelCls}>Nombre de la persona</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Laura Gómez"
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-5">
              <label className={labelCls}>Correo de Google (Gmail) a autorizar</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="persona@gmail.com"
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={inviting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#003909] hover:bg-[#303069] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                {inviting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
                <span>Autorizar correo</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#303069]/15 text-xs text-[#303069]/80 flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-[#893B68] shrink-0" />
            <span>
              Solo la administración principal puede autorizar, pausar o retirar correos Gmail de esta lista privada.
            </span>
          </div>
        )}

        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#303069]/70">
            Lista privada con permiso de ingreso
          </h4>
          <div className="divide-y divide-[#303069]/10 border border-[#303069]/10 rounded-xl overflow-hidden">
            {adminsList.map((adm) => {
              const matchingInvite = invitesList.find((inv) => inv.email.toLowerCase() === adm.email.toLowerCase());
              return (
                <div key={adm.uid} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#303069]/10 flex items-center justify-center text-[#303069] shrink-0">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#303069]">
                        {adm.displayName || adm.email}{' '}
                        {adm.uid === user?.uid && <span className="text-xs text-[#893B68]">(Tú)</span>}
                      </div>
                      <div className="text-xs text-[#303069]/70">
                        {adm.email} · {adm.role === 'owner' ? 'Administración principal (Acceso permanente)' : 'Editorx autorizadx · Activo'}
                      </div>
                    </div>
                  </div>

                  {isRootAdmin && adm.role !== 'owner' && (
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      {matchingInvite && (
                        <button
                          type="button"
                          onClick={async () => {
                            await toggleInviteActive(matchingInvite, false, adm.uid);
                            onNotify(`Acceso pausado para ${adm.email}.`);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#303069] hover:text-[#893B68] cursor-pointer"
                        >
                          <PauseCircle className="w-3.5 h-3.5" />
                          <span>Pausar</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={async () => {
                          await revokeTeamMember(matchingInvite?.id || '', adm.uid);
                          onNotify(`Acceso retirado definitivamente para ${adm.email}.`);
                        }}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Quitar acceso
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {invitesList
              .filter((inv) => !adminsList.some((a) => a.email.toLowerCase() === inv.email.toLowerCase()))
              .map((inv) => (
                <div key={inv.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF9F6]">
                  <div>
                    <div className="text-sm font-semibold text-[#303069]">{inv.name}</div>
                    <div className="text-xs text-[#303069]/70">
                      {inv.email} ·{' '}
                      {inv.active ? 'Autorizado · Pendiente de primer ingreso' : 'Pausado · Sin acceso al panel'}
                    </div>
                  </div>
                  {isRootAdmin && (
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={async () => {
                          await toggleInviteActive(inv, !inv.active);
                          onNotify(inv.active ? `Acceso pausado para ${inv.email}.` : `Acceso reactivado para ${inv.email}.`);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#303069] hover:text-[#893B68] cursor-pointer"
                      >
                        {inv.active ? (
                          <>
                            <PauseCircle className="w-3.5 h-3.5" />
                            <span>Pausar</span>
                          </>
                        ) : (
                          <>
                            <PlayCircle className="w-3.5 h-3.5" />
                            <span>Reactivar</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await revokeTeamMember(inv.id);
                          onNotify(`Correo eliminado de la lista: ${inv.email}.`);
                        }}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Quitar de la lista
                      </button>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

