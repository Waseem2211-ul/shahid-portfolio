import React, { useEffect, useState } from 'react';
import { ExternalLink, ImageOff } from 'lucide-react';
import { isPdfAssetPath, resolveSafeThumbnailSrc } from '../../data/documentsManifest';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  fallbackHref?: string;
  fallbackLabel?: string;
  containerClassName?: string;
}

let refreshTimer: number | null = null;
function scheduleAssetLayoutNotify() {
  if (typeof window === 'undefined') return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    window.dispatchEvent(new Event('portfolio-asset-layout'));
  }, 120);
}

/**
 * SafeImage — Resilient root-relative image loader for static & Vercel deployments.
 * Prevents PDF paths from reaching <img>, automatically retries optional fallbackSrc
 * (e.g. .webp -> .jpg/.jpeg), notifies scroll choreography on decode, and renders
 * an intentional fallback panel with direct PDF link if unavailable.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackSrc,
  fallbackHref,
  fallbackLabel,
  containerClassName = '',
  className = '',
  onLoad,
  onError,
  decoding = 'async',
  ...rest
}) => {
  const initialSafeSrc = resolveSafeThumbnailSrc(src, fallbackSrc);
  const [currentSrc, setCurrentSrc] = useState<string>(initialSafeSrc ?? '');
  const [triedFallback, setTriedFallback] = useState(
    Boolean(src && isPdfAssetPath(src) && fallbackSrc)
  );
  const [failed, setFailed] = useState(!initialSafeSrc);

  useEffect(() => {
    const resolved = resolveSafeThumbnailSrc(src, fallbackSrc);
    setCurrentSrc(resolved ?? '');
    setTriedFallback(Boolean(src && isPdfAssetPath(src) && fallbackSrc));
    setFailed(!resolved);
  }, [src, fallbackSrc]);

  const handleLoad: React.ReactEventHandler<HTMLImageElement> = (e) => {
    scheduleAssetLayoutNotify();
    onLoad?.(e);
  };

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    if (
      fallbackSrc &&
      !isPdfAssetPath(fallbackSrc) &&
      !triedFallback &&
      currentSrc !== fallbackSrc
    ) {
      setTriedFallback(true);
      setCurrentSrc(fallbackSrc);
      return;
    }
    setFailed(true);
    onError?.(e);
  };

  if (failed || !currentSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101014] p-4 text-center ${containerClassName}`}
      >
        <ImageOff className="h-5 w-5 text-[#8E94A0]" aria-hidden="true" />
        <p className="max-w-[240px] text-xs font-medium text-[#C4C8D0]">
          {fallbackLabel || alt}
        </p>
        {fallbackHref && (
          <a
            href={fallbackHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white hover:border-[#9B7BDF]"
          >
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            <span>Open Document PDF</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      decoding={decoding}
      onLoad={handleLoad}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
};

