import React, { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const mediaCache = new Map<string, string>();
const inFlightMedia = new Map<string, Promise<string | null>>();

export function primeMediaCache(assetId: string, dataUrl: string) {
  mediaCache.set(assetId, dataUrl);
}

async function resolveMediaAsset(assetId: string): Promise<string | null> {
  if (mediaCache.has(assetId)) {
    return mediaCache.get(assetId) || null;
  }
  const existing = inFlightMedia.get(assetId);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const snap = await getDoc(doc(db, 'media_assets', assetId));
      if (snap.exists()) {
        const data = snap.data() as { dataUrl?: string };
        if (data?.dataUrl) {
          mediaCache.set(assetId, data.dataUrl);
          return data.dataUrl;
        }
      }
      return null;
    } catch {
      return null;
    } finally {
      inFlightMedia.delete(assetId);
    }
  })();

  inFlightMedia.set(assetId, promise);
  return promise;
}

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackLabel,
  ...rest
}) => {
  const isMediaRef = src.startsWith('media://');
  const assetId = isMediaRef ? src.slice('media://'.length) : '';
  const [resolvedSrc, setResolvedSrc] = useState<string>(() => {
    if (!isMediaRef) return src;
    return mediaCache.get(assetId) || '';
  });
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    if (!isMediaRef) {
      setResolvedSrc(src);
      return;
    }
    const cached = mediaCache.get(assetId);
    if (cached) {
      setResolvedSrc(cached);
      return;
    }
    let mounted = true;
    resolveMediaAsset(assetId).then((url) => {
      if (mounted && url) {
        setResolvedSrc(url);
      }
    });
    return () => {
      mounted = false;
    };
  }, [src, isMediaRef, assetId]);

  if (hasError || (isMediaRef && !resolvedSrc)) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#303069]/30 via-[#893B68]/20 to-[#D8982A]/20 text-xs font-sans text-[#FFEFE0]/80 p-3 text-center ${className}`}
        aria-label={alt || fallbackLabel || 'Imagen'}
      >
        <span>{fallbackLabel || alt || 'Cargando imagen...'}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      {...rest}
    />
  );
};
