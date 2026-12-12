export interface CompressedImageResult {
  dataUrl: string;
  mimeType: 'image/webp' | 'image/png' | 'image/jpeg';
  width: number;
  height: number;
}

/**
 * Compresses and resizes a user-selected image file in the browser
 * so it loads fast for visitors and fits safely below Firestore's limits.
 */
export async function compressImageForWeb(
  file: File,
  options: { maxDimension?: number; preserveTransparency?: boolean; maxBytes?: number } = {}
): Promise<CompressedImageResult> {
  const {
    maxDimension = 1200,
    preserveTransparency = file.type === 'image/png',
    maxBytes = 260_000,
  } = options;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('No pudimos leer esta imagen. Intenta con JPG, PNG o WebP.'));
      image.src = objectUrl;
    });

    let targetW = img.naturalWidth || img.width;
    let targetH = img.naturalHeight || img.height;

    if (targetW > maxDimension || targetH > maxDimension) {
      const scale = Math.min(maxDimension / targetW, maxDimension / targetH);
      targetW = Math.max(1, Math.round(targetW * scale));
      targetH = Math.max(1, Math.round(targetH * scale));
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Tu navegador no permite procesar imágenes en este momento.');
    }

    // Try progressive quality/scale steps until comfortably under maxBytes
    const qualities = [0.84, 0.72, 0.6, 0.48];
    const scales = [1, 0.8, 0.65];

    for (const scaleFactor of scales) {
      const w = Math.max(1, Math.round(targetW * scaleFactor));
      const h = Math.max(1, Math.round(targetH * scaleFactor));
      canvas.width = w;
      canvas.height = h;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);

      for (const quality of qualities) {
        const webpUrl = canvas.toDataURL('image/webp', quality);
        if (webpUrl.startsWith('data:image/webp') && webpUrl.length <= maxBytes) {
          return { dataUrl: webpUrl, mimeType: 'image/webp', width: w, height: h };
        }

        if (!preserveTransparency) {
          const jpegUrl = canvas.toDataURL('image/jpeg', quality);
          if (jpegUrl.length <= maxBytes) {
            return { dataUrl: jpegUrl, mimeType: 'image/jpeg', width: w, height: h };
          }
        }
      }

      if (preserveTransparency) {
        const pngUrl = canvas.toDataURL('image/png');
        if (pngUrl.length <= maxBytes) {
          return { dataUrl: pngUrl, mimeType: 'image/png', width: w, height: h };
        }
      }
    }

    throw new Error('La imagen es demasiado pesada incluso al optimizarla. Prueba con una imagen más pequeña.');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function createCleanId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '_');
}
