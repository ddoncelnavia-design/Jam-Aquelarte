import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import {
  HeroContent,
  ManifestoContent,
  HuellaContent,
  CartografiaContent,
  VocesContent,
  TransparencyContent,
  ContactContent,
  AficheContent,
  EditableWorkLine,
  EditableArchiveItem,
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

function SaveBar({
  saving,
  onSave,
  label = 'Guardar y publicar cambios',
}: {
  saving: boolean;
  onSave: () => void;
  label?: string;
}) {
  return (
    <div className="pt-4 border-t border-[#303069]/10 flex justify-end">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#003909] hover:bg-[#303069] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        <span>{saving ? 'Guardando...' : label}</span>
      </button>
    </div>
  );
}

/* ============================================================================
 * 1. PORTADA & EQUIPO (HERO + AFICHE CTA)
 * ========================================================================== */
export const HeroAndAficheEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { hero, afiche, saveSection } = useSiteContent();
  const [heroDraft, setHeroDraft] = useState<HeroContent>(hero);
  const [aficheDraft, setAficheDraft] = useState<AficheContent>(afiche);
  const [savingHero, setSavingHero] = useState(false);
  const [savingAfiche, setSavingAfiche] = useState(false);

  useEffect(() => {
    setHeroDraft(hero);
  }, [hero]);
  useEffect(() => {
    setAficheDraft(afiche);
  }, [afiche]);

  const handleSaveHero = async () => {
    setSavingHero(true);
    try {
      await saveSection('hero', heroDraft as unknown as Record<string, unknown>);
      onNotify('Portada principal actualizada en la web.');
    } catch {
      onNotify('No pudimos guardar la portada. Intenta de nuevo.', true);
    } finally {
      setSavingHero(false);
    }
  };

  const handleSaveAfiche = async () => {
    setSavingAfiche(true);
    try {
      await saveSection('afiche', aficheDraft as unknown as Record<string, unknown>);
      onNotify('Sección final y foto del equipo actualizadas.');
    } catch {
      onNotify('No pudimos guardar la sección final.', true);
    } finally {
      setSavingAfiche(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Portada Principal (Inicio)</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Es lo primero que ven las personas al entrar a la página.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Frase superior pequeña</label>
            <input
              type="text"
              value={heroDraft.eyebrow}
              onChange={(e) => setHeroDraft({ ...heroDraft, eyebrow: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Etiqueta sobre la foto</label>
            <input
              type="text"
              value={heroDraft.photoBadge}
              onChange={(e) => setHeroDraft({ ...heroDraft, photoBadge: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Título línea 1</label>
            <input
              type="text"
              value={heroDraft.titleLine1}
              onChange={(e) => setHeroDraft({ ...heroDraft, titleLine1: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Título línea 2 (en dorado)</label>
            <input
              type="text"
              value={heroDraft.titleLine2}
              onChange={(e) => setHeroDraft({ ...heroDraft, titleLine2: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Descripción breve</label>
          <textarea
            rows={3}
            value={heroDraft.description}
            onChange={(e) => setHeroDraft({ ...heroDraft, description: e.target.value })}
            className={textareaCls}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Texto botón principal</label>
            <input
              type="text"
              value={heroDraft.ctaPrimaryLabel}
              onChange={(e) => setHeroDraft({ ...heroDraft, ctaPrimaryLabel: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Texto enlace secundario</label>
            <input
              type="text"
              value={heroDraft.ctaSecondaryLabel}
              onChange={(e) => setHeroDraft({ ...heroDraft, ctaSecondaryLabel: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <ImageFieldPicker
          label="Fotografía de portada"
          value={heroDraft.photoUrl}
          onChange={(url) => setHeroDraft({ ...heroDraft, photoUrl: url })}
          aspectHint="Se ve mejor en formato vertical (3:4)"
        />

        <SaveBar saving={savingHero} onSave={handleSaveHero} label="Guardar Portada" />
      </div>

      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Foto del Equipo y Cierre ("¿Hacemos algo juntxs?")</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Aparece en la parte inferior antes del pie de página junto a los formularios de contacto.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Subtítulo corto</label>
            <input
              type="text"
              value={aficheDraft.subtitle}
              onChange={(e) => setAficheDraft({ ...aficheDraft, subtitle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Pie de foto del equipo</label>
            <input
              type="text"
              value={aficheDraft.teamPhotoCaption}
              onChange={(e) => setAficheDraft({ ...aficheDraft, teamPhotoCaption: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <ImageFieldPicker
          label="Fotografía del equipo"
          value={aficheDraft.teamPhotoUrl}
          onChange={(url) => setAficheDraft({ ...aficheDraft, teamPhotoUrl: url })}
          aspectHint="Formato cuadrado (1:1)"
        />

        <SaveBar saving={savingAfiche} onSave={handleSaveAfiche} label="Guardar Sección Equipo" />
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. QUIÉNES SOMOS, MISIÓN, VISIÓN, PRINCIPIOS Y MANIFIESTO
 * ========================================================================== */
export const ManifestoEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { manifesto, saveSection } = useSiteContent();
  const [draft, setDraft] = useState<ManifestoContent>(manifesto);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(manifesto);
  }, [manifesto]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSection('manifesto', draft as unknown as Record<string, unknown>);
      onNotify('Quiénes somos, Misión, Visión y Manifiesto actualizados.');
    } catch {
      onNotify('No pudimos guardar los cambios de Quiénes somos.', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-6">
      <div>
        <h3 className="text-xl font-serif font-bold text-[#303069]">Quiénes Somos, Misión, Visión y Manifiesto</h3>
        <p className="text-xs text-[#303069]/70 mt-0.5">
          Actualiza la historia de Aquelarte, los 6 principios, la Misión, la Visión 2040 y el Manifiesto.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Titular línea 1</label>
          <input
            type="text"
            value={draft.titleLine1}
            onChange={(e) => setDraft({ ...draft, titleLine1: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Titular línea 2 (dorado)</label>
          <input
            type="text"
            value={draft.titleLine2}
            onChange={(e) => setDraft({ ...draft, titleLine2: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Titular línea 3</label>
          <input
            type="text"
            value={draft.titleLine3}
            onChange={(e) => setDraft({ ...draft, titleLine3: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Texto de presentación ("Quiénes somos")</label>
        <textarea
          rows={4}
          value={draft.introText}
          onChange={(e) => setDraft({ ...draft, introText: e.target.value })}
          className={textareaCls}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div className="sm:col-span-2">
          <ImageFieldPicker
            label="Foto de la sección Quiénes somos"
            value={draft.photoUrl}
            onChange={(url) => setDraft({ ...draft, photoUrl: url })}
            aspectHint="Formato vertical (3:4)"
          />
        </div>
        <div>
          <label className={labelCls}>Etiqueta sobre la foto</label>
          <input
            type="text"
            value={draft.photoCaption}
            onChange={(e) => setDraft({ ...draft, photoCaption: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div>
          <label className={labelCls}>Misión</label>
          <textarea
            rows={5}
            value={draft.missionText}
            onChange={(e) => setDraft({ ...draft, missionText: e.target.value })}
            className={textareaCls}
          />
        </div>
        <div>
          <label className={labelCls}>Visión 2040</label>
          <textarea
            rows={5}
            value={draft.visionText}
            onChange={(e) => setDraft({ ...draft, visionText: e.target.value })}
            className={textareaCls}
          />
        </div>
      </div>

      {/* Principios */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-[#303069]">Principios que nos guían</label>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                principles: [
                  ...draft.principles,
                  { id: createCleanId('p'), title: 'Nuevo principio', description: 'Frase corta', detail: 'Explicación...' },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#303069] hover:text-[#893B68] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar principio</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.principles.map((p, idx) => (
            <div key={p.id} className="p-4 bg-[#FAF9F6] border border-[#303069]/15 rounded-xl space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#893B68]">Principio 0{idx + 1}</span>
                {draft.principles.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({ ...draft, principles: draft.principles.filter((_, i) => i !== idx) })
                    }
                    className="text-xs text-red-600 hover:underline cursor-pointer"
                  >
                    Quitar
                  </button>
                )}
              </div>
              <input
                type="text"
                value={p.title}
                onChange={(e) => {
                  const next = [...draft.principles];
                  next[idx] = { ...p, title: e.target.value };
                  setDraft({ ...draft, principles: next });
                }}
                placeholder="Nombre del principio"
                className={inputCls}
              />
              <input
                type="text"
                value={p.description}
                onChange={(e) => {
                  const next = [...draft.principles];
                  next[idx] = { ...p, description: e.target.value };
                  setDraft({ ...draft, principles: next });
                }}
                placeholder="Frase destacada"
                className={inputCls}
              />
              <textarea
                rows={2}
                value={p.detail}
                onChange={(e) => {
                  const next = [...draft.principles];
                  next[idx] = { ...p, detail: e.target.value };
                  setDraft({ ...draft, principles: next });
                }}
                placeholder="Detalle"
                className={textareaCls}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Manifiesto */}
      <div className="space-y-3 pt-2">
        <label className="text-sm font-semibold text-[#303069] block">Manifiesto Aquelarte</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Inicio del título</label>
            <input
              type="text"
              value={draft.manifestoHeadlineStart}
              onChange={(e) => setDraft({ ...draft, manifestoHeadlineStart: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Parte resaltada en dorado</label>
            <input
              type="text"
              value={draft.manifestoHeadlineHighlight}
              onChange={(e) => setDraft({ ...draft, manifestoHeadlineHighlight: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Párrafos del manifiesto (un párrafo por línea)</label>
          <textarea
            rows={5}
            value={draft.manifestoParagraphs.join('\n')}
            onChange={(e) =>
              setDraft({
                ...draft,
                manifestoParagraphs: e.target.value.split('\n').filter((line) => line.trim() !== ''),
              })
            }
            className={textareaCls}
          />
        </div>
        <div>
          <label className={labelCls}>Frase de cierre</label>
          <input
            type="text"
            value={draft.manifestoClosing}
            onChange={(e) => setDraft({ ...draft, manifestoClosing: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <SaveBar saving={saving} onSave={handleSave} />
    </div>
  );
};

/* ============================================================================
 * 3. LÍNEAS DE TRABAJO (5 LÍNEAS)
 * ========================================================================== */
export const WorkLinesEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { workLines, saveWorkLine } = useSiteContent();
  const [selectedId, setSelectedId] = useState<string>(workLines[0]?.id || 'creacion');
  const current = workLines.find((w) => w.id === selectedId) || workLines[0];
  const [draft, setDraft] = useState<EditableWorkLine>(current);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const found = workLines.find((w) => w.id === selectedId) || workLines[0];
    if (found) setDraft(found);
  }, [selectedId, workLines]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveWorkLine(draft);
      onNotify(`Línea "${draft.title}" guardada en la web.`);
    } catch {
      onNotify('No pudimos guardar esta línea de trabajo.', true);
    } finally {
      setSaving(false);
    }
  };

  if (!draft) return null;

  return (
    <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-6">
      <div>
        <h3 className="text-xl font-serif font-bold text-[#303069]">Qué Hacemos · Líneas de Trabajo</h3>
        <p className="text-xs text-[#303069]/70 mt-0.5">
          Elige una de las 5 líneas para editar su texto, puntos clave o fotografía.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {workLines.map((line) => (
          <button
            key={line.id}
            type="button"
            onClick={() => setSelectedId(line.id)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              selectedId === line.id
                ? 'bg-[#303069] text-white'
                : 'bg-[#FAF9F6] text-[#303069] border border-[#303069]/15 hover:bg-[#FFEFE0]'
            }`}
          >
            {line.number} · {line.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Nombre de la línea</label>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Etiqueta (ej. Artes Vivas)</label>
          <input
            type="text"
            value={draft.badgeText}
            onChange={(e) => setDraft({ ...draft, badgeText: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Frase principal de la línea</label>
        <textarea
          rows={3}
          value={draft.shortDesc}
          onChange={(e) => setDraft({ ...draft, shortDesc: e.target.value })}
          className={textareaCls}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Lo que sucede en esta línea (un punto por renglón)</label>
          <textarea
            rows={6}
            value={draft.includes.join('\n')}
            onChange={(e) =>
              setDraft({ ...draft, includes: e.target.value.split('\n').filter((s) => s.trim() !== '') })
            }
            className={textareaCls}
          />
        </div>
        <div>
          <label className={labelCls}>Con quiénes nos encontramos (un punto por renglón)</label>
          <textarea
            rows={6}
            value={draft.developedWith.join('\n')}
            onChange={(e) =>
              setDraft({ ...draft, developedWith: e.target.value.split('\n').filter((s) => s.trim() !== '') })
            }
            className={textareaCls}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div className="sm:col-span-2">
          <ImageFieldPicker
            label="Foto de esta línea"
            value={draft.photoUrl}
            onChange={(url) => setDraft({ ...draft, photoUrl: url })}
            aspectHint="Formato vertical (3:4)"
          />
        </div>
        <div>
          <label className={labelCls}>Pie de foto</label>
          <input
            type="text"
            value={draft.photoCaption}
            onChange={(e) => setDraft({ ...draft, photoCaption: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <SaveBar saving={saving} onSave={handleSave} label={`Guardar Línea ${draft.number}`} />
    </div>
  );
};

/* ============================================================================
 * 4. HUELLA Y CARTOGRAFÍA (MÉTRICAS Y TERRITORIOS)
 * ========================================================================== */
export const HuellaAndCartografiaEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { huella, cartografia, saveSection } = useSiteContent();
  const [huellaDraft, setHuellaDraft] = useState<HuellaContent>(huella);
  const [cartoDraft, setCartoDraft] = useState<CartografiaContent>(cartografia);
  const [savingHuella, setSavingHuella] = useState(false);
  const [savingCarto, setSavingCarto] = useState(false);

  useEffect(() => setHuellaDraft(huella), [huella]);
  useEffect(() => setCartoDraft(cartografia), [cartografia]);

  const handleSaveHuella = async () => {
    setSavingHuella(true);
    try {
      await saveSection('huella', huellaDraft as unknown as Record<string, unknown>);
      onNotify('Cifras y foto de Nuestra Huella actualizadas.');
    } catch {
      onNotify('No pudimos guardar Nuestra Huella.', true);
    } finally {
      setSavingHuella(false);
    }
  };

  const handleSaveCarto = async () => {
    setSavingCarto(true);
    try {
      await saveSection('cartografia', cartoDraft as unknown as Record<string, unknown>);
      onNotify('Territorios y Cartografía actualizados.');
    } catch {
      onNotify('No pudimos guardar Cartografía.', true);
    } finally {
      setSavingCarto(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Nuestra Huella (Cifras y Trayectoria)</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Actualiza los años de trayectoria, los indicadores de impacto y la fotografía principal.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <label className={labelCls}>Número gigante (años)</label>
            <input
              type="text"
              value={huellaDraft.yearsNumber}
              onChange={(e) => setHuellaDraft({ ...huellaDraft, yearsNumber: e.target.value })}
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-3">
            <label className={labelCls}>Etiqueta de trayectoria</label>
            <input
              type="text"
              value={huellaDraft.timelineLabel}
              onChange={(e) => setHuellaDraft({ ...huellaDraft, timelineLabel: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Descripción de trayectoria</label>
          <textarea
            rows={3}
            value={huellaDraft.description}
            onChange={(e) => setHuellaDraft({ ...huellaDraft, description: e.target.value })}
            className={textareaCls}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {huellaDraft.metrics.map((m, idx) => (
            <div key={idx} className="p-4 bg-[#FAF9F6] border border-[#303069]/15 rounded-xl space-y-2">
              <label className={labelCls}>Tarjeta {idx + 1} — Título</label>
              <input
                type="text"
                value={m.label}
                onChange={(e) => {
                  const next = [...huellaDraft.metrics];
                  next[idx] = { ...m, label: e.target.value };
                  setHuellaDraft({ ...huellaDraft, metrics: next });
                }}
                className={inputCls}
              />
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className={labelCls}>Valor</label>
                  <input
                    type="text"
                    value={m.value}
                    onChange={(e) => {
                      const next = [...huellaDraft.metrics];
                      next[idx] = { ...m, value: e.target.value };
                      setHuellaDraft({ ...huellaDraft, metrics: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Sufijo (+)</label>
                  <input
                    type="text"
                    value={m.accentSuffix}
                    onChange={(e) => {
                      const next = [...huellaDraft.metrics];
                      next[idx] = { ...m, accentSuffix: e.target.value };
                      setHuellaDraft({ ...huellaDraft, metrics: next });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
              <label className={labelCls}>Descripción</label>
              <input
                type="text"
                value={m.description}
                onChange={(e) => {
                  const next = [...huellaDraft.metrics];
                  next[idx] = { ...m, description: e.target.value };
                  setHuellaDraft({ ...huellaDraft, metrics: next });
                }}
                className={inputCls}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div className="sm:col-span-2">
            <ImageFieldPicker
              label="Foto de Nuestra Huella"
              value={huellaDraft.photoUrl}
              onChange={(url) => setHuellaDraft({ ...huellaDraft, photoUrl: url })}
            />
          </div>
          <div>
            <label className={labelCls}>Pie de foto</label>
            <input
              type="text"
              value={huellaDraft.photoCaption}
              onChange={(e) => setHuellaDraft({ ...huellaDraft, photoCaption: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <SaveBar saving={savingHuella} onSave={handleSaveHuella} label="Guardar Nuestra Huella" />
      </div>

      {/* Cartografía */}
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">Territorio Compartido (Cartografía)</h3>
            <p className="text-xs text-[#303069]/70 mt-0.5">
              Edita la foto territorial y las estaciones o barrios donde circula Aquelarte.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setCartoDraft({
                ...cartoDraft,
                territories: [...cartoDraft.territories, { name: 'Nuevo lugar', type: 'Procesos culturales', zone: 'Cali' }],
              })
            }
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#303069] text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar lugar</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Frase poética derecha</label>
            <input
              type="text"
              value={cartoDraft.quote}
              onChange={(e) => setCartoDraft({ ...cartoDraft, quote: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Etiqueta sobre la foto</label>
            <input
              type="text"
              value={cartoDraft.photoBadge}
              onChange={(e) => setCartoDraft({ ...cartoDraft, photoBadge: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <ImageFieldPicker
          label="Foto territorial"
          value={cartoDraft.photoUrl}
          onChange={(url) => setCartoDraft({ ...cartoDraft, photoUrl: url })}
        />

        <div className="space-y-2.5">
          {cartoDraft.territories.map((t, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 bg-[#FAF9F6] rounded-xl border border-[#303069]/10">
              <input
                type="text"
                value={t.name}
                onChange={(e) => {
                  const next = [...cartoDraft.territories];
                  next[idx] = { ...t, name: e.target.value };
                  setCartoDraft({ ...cartoDraft, territories: next });
                }}
                placeholder="Lugar o barrio"
                className={`${inputCls} sm:col-span-4`}
              />
              <input
                type="text"
                value={t.type}
                onChange={(e) => {
                  const next = [...cartoDraft.territories];
                  next[idx] = { ...t, type: e.target.value };
                  setCartoDraft({ ...cartoDraft, territories: next });
                }}
                placeholder="Descripción de procesos"
                className={`${inputCls} sm:col-span-5`}
              />
              <input
                type="text"
                value={t.zone}
                onChange={(e) => {
                  const next = [...cartoDraft.territories];
                  next[idx] = { ...t, zone: e.target.value };
                  setCartoDraft({ ...cartoDraft, territories: next });
                }}
                placeholder="Zona"
                className={`${inputCls} sm:col-span-2`}
              />
              <button
                type="button"
                onClick={() =>
                  setCartoDraft({
                    ...cartoDraft,
                    territories: cartoDraft.territories.filter((_, i) => i !== idx),
                  })
                }
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer justify-self-end"
                aria-label="Eliminar territorio"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <SaveBar saving={savingCarto} onSave={handleSaveCarto} label="Guardar Territorios" />
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. ARCHIVO VIVO Y VOCES
 * ========================================================================== */
export const ArchivoAndVocesEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { voces, saveSection, archiveItems, saveArchiveItem, deleteArchiveItem } = useSiteContent();
  const [vocesDraft, setVocesDraft] = useState<VocesContent>(voces);
  const [savingVoces, setSavingVoces] = useState(false);

  const [editingItem, setEditingItem] = useState<EditableArchiveItem | null>(null);
  const [savingItem, setSavingItem] = useState(false);

  useEffect(() => setVocesDraft(voces), [voces]);

  const handleSaveVoces = async () => {
    setSavingVoces(true);
    try {
      await saveSection('voces', vocesDraft as unknown as Record<string, unknown>);
      onNotify('Sección Voces de Aquelarte actualizada.');
    } catch {
      onNotify('No pudimos guardar Voces de Aquelarte.', true);
    } finally {
      setSavingVoces(false);
    }
  };

  const handleSaveArchive = async () => {
    if (!editingItem) return;
    setSavingItem(true);
    try {
      await saveArchiveItem(editingItem);
      onNotify('Fotografía del archivo guardada.');
      setEditingItem(null);
    } catch {
      onNotify('No pudimos guardar la fotografía del archivo.', true);
    } finally {
      setSavingItem(false);
    }
  };

  const handleMoveArchive = async (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= archiveItems.length) return;
    const a = archiveItems[idx];
    const b = archiveItems[targetIdx];
    await Promise.all([
      saveArchiveItem({ ...a, order: b.order }),
      saveArchiveItem({ ...b, order: a.order }),
    ]);
    onNotify('Orden del archivo actualizado.');
  };

  return (
    <div className="space-y-8">
      {/* Archivo Vivo */}
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-serif font-bold text-[#303069]">El Archivo Vivo (Galería de Memoria)</h3>
            <p className="text-xs text-[#303069]/70 mt-0.5">
              Agrega o edita las fotografías históricas que rotan en el visor de Archivo Vivo.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditingItem({
                id: createCleanId('archive'),
                src: '/images/aquelarte/comunidad/comunidad_1.webp',
                caption: 'Encuentro comunitario en Cali',
                place: 'Cali, Colombia',
                year: String(new Date().getFullYear()),
                order: archiveItems.length + 1,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar foto al archivo</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {archiveItems.map((item, idx) => (
            <div key={item.id} className="border border-[#303069]/15 rounded-xl overflow-hidden bg-[#FAF9F6] flex flex-col justify-between">
              <div className="aspect-[16/10] bg-neutral-200 overflow-hidden">
                <SmartImage src={item.src} alt={item.caption} className="w-full h-full object-cover" />
              </div>
              <div className="p-3.5 space-y-2">
                <div className="text-xs font-mono text-[#893B68] font-bold">
                  {item.place} · {item.year}
                </div>
                <p className="text-sm font-serif text-[#303069] line-clamp-2">{item.caption}</p>
                <div className="pt-2 flex items-center justify-between gap-2 border-t border-[#303069]/10">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleMoveArchive(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded hover:bg-white text-[#303069] disabled:opacity-30 cursor-pointer"
                      aria-label="Subir"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveArchive(idx, 1)}
                      disabled={idx === archiveItems.length - 1}
                      className="p-1.5 rounded hover:bg-white text-[#303069] disabled:opacity-30 cursor-pointer"
                      aria-label="Bajar"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingItem(item)}
                      className="text-xs font-semibold text-[#303069] hover:text-[#893B68] cursor-pointer"
                    >
                      Editar
                    </button>
                    {archiveItems.length > 1 && (
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteArchiveItem(item.id);
                          onNotify('Foto eliminada del archivo.');
                        }}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Quitar
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {editingItem && (
          <div className="p-5 bg-[#FFEFE0]/50 border border-[#303069]/20 rounded-xl space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#303069]">Editar foto de Archivo Vivo</h4>
            <ImageFieldPicker
              label="Fotografía"
              value={editingItem.src}
              onChange={(url) => setEditingItem({ ...editingItem, src: url })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className={labelCls}>Descripción o momento</label>
                <input
                  type="text"
                  value={editingItem.caption}
                  onChange={(e) => setEditingItem({ ...editingItem, caption: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Año</label>
                <input
                  type="text"
                  value={editingItem.year}
                  onChange={(e) => setEditingItem({ ...editingItem, year: e.target.value })}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label className={labelCls}>Lugar</label>
              <input
                type="text"
                value={editingItem.place}
                onChange={(e) => setEditingItem({ ...editingItem, place: e.target.value })}
                className={inputCls}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 text-xs font-semibold text-[#303069] bg-white border border-[#303069]/20 rounded-lg cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSaveArchive}
                disabled={savingItem}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#003909] rounded-lg cursor-pointer"
              >
                {savingItem ? 'Guardando...' : 'Guardar foto'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Voces Testimonial */}
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Voces de Aquelarte (Testimonio Destacado)</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Edita la cita, autora, enlace de video en YouTube y foto.
          </p>
        </div>

        <div>
          <label className={labelCls}>Cita testimonial</label>
          <textarea
            rows={3}
            value={vocesDraft.quote}
            onChange={(e) => setVocesDraft({ ...vocesDraft, quote: e.target.value })}
            className={textareaCls}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Nombre</label>
            <input
              type="text"
              value={vocesDraft.authorName}
              onChange={(e) => setVocesDraft({ ...vocesDraft, authorName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Rol / Oficio</label>
            <input
              type="text"
              value={vocesDraft.authorRole}
              onChange={(e) => setVocesDraft({ ...vocesDraft, authorRole: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Ciudad</label>
            <input
              type="text"
              value={vocesDraft.locationLabel}
              onChange={(e) => setVocesDraft({ ...vocesDraft, locationLabel: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Enlace del video (YouTube)</label>
            <input
              type="text"
              value={vocesDraft.videoUrl}
              onChange={(e) => setVocesDraft({ ...vocesDraft, videoUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Pie de foto</label>
            <input
              type="text"
              value={vocesDraft.photoCaption}
              onChange={(e) => setVocesDraft({ ...vocesDraft, photoCaption: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <ImageFieldPicker
          label="Fotografía del testimonio"
          value={vocesDraft.photoUrl}
          onChange={(url) => setVocesDraft({ ...vocesDraft, photoUrl: url })}
        />

        <SaveBar saving={savingVoces} onSave={handleSaveVoces} label="Guardar Voces" />
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. CONTACTO, REDES Y TRANSPARENCIA INSTITUCIONAL
 * ========================================================================== */
export const ContactAndTransparencyEditor: React.FC<{ onNotify: NotifyFn }> = ({ onNotify }) => {
  const { contact, transparency, saveSection } = useSiteContent();
  const [contactDraft, setContactDraft] = useState<ContactContent>(contact);
  const [transpDraft, setTranspDraft] = useState<TransparencyContent>(transparency);
  const [savingContact, setSavingContact] = useState(false);
  const [savingTransp, setSavingTransp] = useState(false);

  useEffect(() => setContactDraft(contact), [contact]);
  useEffect(() => setTranspDraft(transparency), [transparency]);

  const handleSaveContact = async () => {
    setSavingContact(true);
    try {
      await saveSection('contact', contactDraft as unknown as Record<string, unknown>);
      onNotify('Datos de contacto y redes actualizados en toda la web.');
    } catch {
      onNotify('No pudimos guardar los datos de contacto.', true);
    } finally {
      setSavingContact(false);
    }
  };

  const handleSaveTransp = async () => {
    setSavingTransp(true);
    try {
      await saveSection('transparency', transpDraft as unknown as Record<string, unknown>);
      onNotify('Información de Transparencia Institucional actualizada.');
    } catch {
      onNotify('No pudimos guardar Transparencia.', true);
    } finally {
      setSavingTransp(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Contacto, WhatsApp y Redes Sociales</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Se actualiza automáticamente en botones de contacto, pie de página y sección Conectemos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Correo oficial</label>
            <input
              type="email"
              value={contactDraft.email}
              onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Ciudad / Sede</label>
            <input
              type="text"
              value={contactDraft.location}
              onChange={(e) => setContactDraft({ ...contactDraft, location: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Número WhatsApp visible</label>
            <input
              type="text"
              value={contactDraft.whatsappNumber}
              onChange={(e) => setContactDraft({ ...contactDraft, whatsappNumber: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Enlace de WhatsApp</label>
            <input
              type="text"
              value={contactDraft.whatsappUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, whatsappUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Instagram (@usuario)</label>
            <input
              type="text"
              value={contactDraft.instagramHandle}
              onChange={(e) => setContactDraft({ ...contactDraft, instagramHandle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Enlace Instagram</label>
            <input
              type="text"
              value={contactDraft.instagramUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, instagramUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>TikTok (@usuario)</label>
            <input
              type="text"
              value={contactDraft.tiktokHandle}
              onChange={(e) => setContactDraft({ ...contactDraft, tiktokHandle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Enlace TikTok</label>
            <input
              type="text"
              value={contactDraft.tiktokUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, tiktokUrl: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>YouTube (@usuario)</label>
            <input
              type="text"
              value={contactDraft.youtubeHandle}
              onChange={(e) => setContactDraft({ ...contactDraft, youtubeHandle: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Enlace YouTube</label>
            <input
              type="text"
              value={contactDraft.youtubeUrl}
              onChange={(e) => setContactDraft({ ...contactDraft, youtubeUrl: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        <SaveBar saving={savingContact} onSave={handleSaveContact} label="Guardar Contacto y Redes" />
      </div>

      <div className="bg-white border border-[#303069]/15 rounded-2xl p-6 space-y-5">
        <div>
          <h3 className="text-xl font-serif font-bold text-[#303069]">Transparencia Institucional</h3>
          <p className="text-xs text-[#303069]/70 mt-0.5">
            Edita la ficha institucional (por ejemplo, para agregar el NIT oficial cuando lo tengas) y la lista de documentos.
          </p>
        </div>

        <div>
          <label className={labelCls}>Introducción</label>
          <textarea
            rows={2}
            value={transpDraft.intro}
            onChange={(e) => setTranspDraft({ ...transpDraft, intro: e.target.value })}
            className={textareaCls}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#303069]">Ficha de Identificación</span>
            <button
              type="button"
              onClick={() =>
                setTranspDraft({
                  ...transpDraft,
                  infoCards: [
                    ...transpDraft.infoCards,
                    { label: 'Nuevo dato', value: 'Valor oficial', note: 'Aclaración breve' },
                  ],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#303069] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Agregar campo (ej. NIT)</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {transpDraft.infoCards.map((card, idx) => (
              <div key={idx} className="p-3.5 bg-[#FAF9F6] border border-[#303069]/15 rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={card.label}
                    onChange={(e) => {
                      const next = [...transpDraft.infoCards];
                      next[idx] = { ...card, label: e.target.value };
                      setTranspDraft({ ...transpDraft, infoCards: next });
                    }}
                    className="text-xs font-bold uppercase text-[#893B68] bg-transparent border-b border-transparent focus:border-[#303069] focus:outline-none w-full"
                  />
                  {transpDraft.infoCards.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setTranspDraft({
                          ...transpDraft,
                          infoCards: transpDraft.infoCards.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-xs text-red-600 ml-2 cursor-pointer"
                    >
                      Quitar
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={card.value}
                  onChange={(e) => {
                    const next = [...transpDraft.infoCards];
                    next[idx] = { ...card, value: e.target.value };
                    setTranspDraft({ ...transpDraft, infoCards: next });
                  }}
                  className={inputCls}
                />
                <input
                  type="text"
                  value={card.note}
                  onChange={(e) => {
                    const next = [...transpDraft.infoCards];
                    next[idx] = { ...card, note: e.target.value };
                    setTranspDraft({ ...transpDraft, infoCards: next });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>

        <SaveBar saving={savingTransp} onSave={handleSaveTransp} label="Guardar Transparencia" />
      </div>
    </div>
  );
};
