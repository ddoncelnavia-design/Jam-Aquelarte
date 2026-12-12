import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Link2, Check, X, Loader2 } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { BUNDLED_GALLERY_PHOTOS } from '../../data/defaultSiteContent';
import { SmartImage } from '../SmartImage';

interface ImageFieldPickerProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  helperText?: string;
  preserveTransparency?: boolean;
  aspectHint?: string;
}

export const ImageFieldPicker: React.FC<ImageFieldPickerProps> = ({
  label,
  value,
  onChange,
  helperText,
  preserveTransparency = false,
  aspectHint = 'Foto horizontal o vertical en buena calidad',
}) => {
  const { uploadMediaAsset, customMedia } = useSiteContent();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [manualUrl, setManualUrl] = useState(value);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setIsUploading(true);
    try {
      const mediaRef = await uploadMediaAsset(file, preserveTransparency);
      onChange(mediaRef);
      setManualUrl(mediaRef);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'No pudimos subir esta imagen.');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label className="text-sm font-semibold text-[#1c1a24]">{label}</label>
        <span className="text-xs text-[#303069]/65">{aspectHint}</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center p-4 bg-[#FAF9F6] border border-[#303069]/15 rounded-xl">
        <div className="w-28 h-24 rounded-lg overflow-hidden border border-[#303069]/15 bg-white shrink-0 flex items-center justify-center">
          {value ? (
            <SmartImage
              src={value}
              alt={label}
              className={`w-full h-full ${preserveTransparency ? 'object-contain p-1.5' : 'object-cover'}`}
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-[#303069]/30" />
          )}
        </div>

        <div className="flex-1 space-y-2.5 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#303069] hover:bg-[#893B68] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {isUploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{isUploading ? 'Optimizando foto...' : 'Subir foto'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowGallery(true);
                setShowUrlInput(false);
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-[#FFEFE0] text-[#303069] border border-[#303069]/20 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Elegir de galería</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setManualUrl(value);
                setShowUrlInput((prev) => !prev);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#303069]/80 hover:text-[#303069] cursor-pointer whitespace-nowrap"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Pegar enlace</span>
            </button>
          </div>

          {helperText && <p className="text-xs text-[#303069]/70">{helperText}</p>}

          {uploadError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-1.5">
              {uploadError}
            </p>
          )}

          {showUrlInput && (
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                placeholder="https://... o /images/..."
                className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#303069]/25 rounded-lg focus:outline-none focus:border-[#303069]"
              />
              <button
                type="button"
                onClick={() => {
                  if (manualUrl.trim()) {
                    onChange(manualUrl.trim());
                    setShowUrlInput(false);
                  }
                }}
                className="px-3 py-1.5 bg-[#003909] text-white text-xs font-semibold rounded-lg cursor-pointer inline-flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Usar</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal de galería visual */}
      {showGallery && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border border-[#303069]/20 shadow-2xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#303069]/10 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif font-bold text-[#303069]">
                  Galería de imágenes disponibles
                </h3>
                <p className="text-xs text-[#303069]/70">
                  Haz clic en cualquier fotografía para usarla en esta sección.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGallery(false)}
                className="p-2 rounded-full hover:bg-neutral-100 text-[#303069] cursor-pointer"
                aria-label="Cerrar galería"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {customMedia.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#893B68]">
                    Fotos subidas desde el panel ({customMedia.length})
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {customMedia.map((item) => {
                      const ref = `media://${item.id}`;
                      const selected = value === ref;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onChange(ref);
                            setShowGallery(false);
                          }}
                          className={`group text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            selected ? 'border-[#003909] ring-2 ring-[#003909]/25' : 'border-neutral-200 hover:border-[#303069]'
                          }`}
                        >
                          <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                            <img src={item.dataUrl} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="p-2 text-[11px] font-medium text-[#1c1a24] truncate bg-white">
                            {item.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#303069]">
                  Fotografías originales de Aquelarte
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BUNDLED_GALLERY_PHOTOS.map((photo) => {
                    const selected = value === photo.src;
                    return (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() => {
                          onChange(photo.src);
                          setShowGallery(false);
                        }}
                        className={`group text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                          selected ? 'border-[#003909] ring-2 ring-[#003909]/25' : 'border-neutral-200 hover:border-[#303069]'
                        }`}
                      >
                        <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                          <img src={photo.src} alt={photo.label} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-2 text-[11px] font-medium text-[#1c1a24] truncate bg-white">
                          {photo.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
