import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Disc,
  Grid3X3,
  Loader2,
  Maximize2,
} from 'lucide-react';
import type { CertificateItem } from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';
import { sanitizeGalleryCertificates } from '../../utils/portfolioLogic';
import { SafeImage } from '../ui/SafeImage';

const LazyOglWebGLCircularStage = React.lazy(() => import('./OglWebGLCircularStage'));

interface CircularGalleryProps {
  items: CertificateItem[];
  onSelect: (cert: CertificateItem) => void;
}

/**
 * CircularGallery — Inspired by React Bits CircularGallery.
 * Supports curved 3D arc presentation, Grid View, optional OGL WebGL 3D ring
 * with automatic fallback on texture/WebGL failure, drag/wheel/touch/keyboard navigation,
 * and PDF-guarded thumbnail resolution.
 */
export const CircularGallery: React.FC<CircularGalleryProps> = ({
  items,
  onSelect,
}) => {
  const { prefersReducedMotion, graphics, isSoftwareGl } = useExperience();
  const safeItems = useMemo(() => sanitizeGalleryCertificates(items), [items]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'circular' | 'webgl' | 'grid'>('circular');
  const [webglDisabledReason, setWebglDisabledReason] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const dragState = useRef<{ active: boolean; startX: number; moved: boolean }>({
    active: false,
    startX: 0,
    moved: false,
  });

  const safeIndex =
    safeItems.length > 0 ? Math.min(activeIndex, safeItems.length - 1) : 0;

  const goPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + Math.max(1, safeItems.length)) % Math.max(1, safeItems.length)
    );
  }, [safeItems.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % Math.max(1, safeItems.length));
  }, [safeItems.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [safeItems.length]);

  const handleWebGLFailure = useCallback((reason: string) => {
    setWebglDisabledReason(reason);
    setViewMode('circular');
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current = { active: true, startX: e.clientX, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 8) dragState.current.moved = true;
    setDragOffset(Math.max(-140, Math.min(140, dx)));
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    if (dragOffset < -45) goNext();
    else if (dragOffset > 45) goPrev();
    dragState.current.active = false;
    setDragOffset(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  if (safeItems.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0A0A0C] p-10 text-center text-sm text-[#C4C8D0]">
        No credentials match the selected category.
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {/* Mode & Navigation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('circular')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'circular'
                ? 'bg-white text-[#030303]'
                : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
            }`}
          >
            <Disc className="h-3.5 w-3.5" aria-hidden="true" />
            Circular Gallery
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'grid'
                ? 'bg-white text-[#030303]'
                : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
            Grid View
          </button>
          {!prefersReducedMotion &&
            graphics.quality !== 'minimal' &&
            !isSoftwareGl &&
            !webglDisabledReason && (
              <button
                type="button"
                onClick={() => setViewMode('webgl')}
                className={`hidden md:inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'webgl'
                    ? 'bg-white text-[#030303]'
                    : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                WebGL Ring
              </button>
            )}
        </div>

        {(viewMode === 'circular' || viewMode === 'webgl') && (
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs text-[#C4C8D0] tabular-nums">
              {String(safeIndex + 1).padStart(2, '0')} / {String(safeItems.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0C] text-[#E5E7EB] transition-colors hover:border-[#9B7BDF] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0C] text-[#E5E7EB] transition-colors hover:border-[#9B7BDF] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {viewMode === 'webgl' ? (
        <Suspense
          fallback={
            <div className="flex h-[360px] flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-[#070709]">
              <Loader2 className="h-5 w-5 animate-spin text-[#9B7BDF]" aria-hidden="true" />
              <span className="text-xs text-[#C4C8D0]">Initializing WebGL Gallery...</span>
            </div>
          }
        >
          <LazyOglWebGLCircularStage
            items={safeItems}
            activeIndex={safeIndex}
            onActiveChange={setActiveIndex}
            onSelect={onSelect}
            onWebGLFailure={handleWebGLFailure}
          />
        </Suspense>
      ) : viewMode === 'grid' ? (
        <div
          data-testid="credentials-grid-view"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {safeItems.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => onSelect(cert)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] text-left transition-colors hover:border-[#9B7BDF]/60"
            >
              <div className="relative aspect-[1.4/1] w-full overflow-hidden bg-[#111116] p-3">
                <SafeImage
                  src={cert.resolvedThumbnail}
                  fallbackSrc={cert.fallbackImage}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  fallbackHref={cert.pdfPath}
                  fallbackLabel={cert.title}
                  loading="eager"
                  width={1400}
                  height={Math.round(1400 / Math.max(1, cert.aspectRatio))}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-2 p-5">
                <div>
                  <p className="text-xs text-[#9B7BDF]">
                    {cert.issuer} · {cert.issuedDate}
                  </p>
                  <h4 className="mt-1 font-display text-base font-semibold text-white">
                    {cert.title}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C4C8D0] group-hover:text-white">
                  View Certificate
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div
          tabIndex={0}
          data-testid="circular-gallery-stage"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          aria-label="Interactive circular certificate gallery. Use Left and Right arrow keys or drag to browse."
          className="relative select-none overflow-hidden rounded-3xl border border-white/10 bg-[#070709]/90 py-10 px-4 focus-visible:outline-2 focus-visible:outline-[#9B7BDF] cursor-grab active:cursor-grabbing"
        >
          {/* Edge fades matching circular gallery fadeEdges: 0.12 */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#070709] to-transparent md:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#070709] to-transparent md:w-24"
            aria-hidden="true"
          />

          {/* Curved 3D Arc Stage */}
          <div className="relative mx-auto flex h-[340px] max-w-5xl items-center justify-center sm:h-[400px] md:h-[440px]">
            {safeItems.map((cert, idx) => {
              let offset = idx - safeIndex;
              if (safeItems.length > 3) {
                if (offset > safeItems.length / 2) offset -= safeItems.length;
                if (offset < -safeItems.length / 2) offset += safeItems.length;
              }
              const absOffset = Math.abs(offset);
              if (absOffset > 2) return null;

              const isCenter = offset === 0;
              const dragNormalized = dragOffset * 0.45;
              const translateX = offset * 280 + dragNormalized;
              const translateY = Math.pow(absOffset, 1.5) * 26;
              const rotateY = -offset * 18;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.8 : 0.64;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.68 : 0.3;

              return (
                <div
                  key={cert.id}
                  className="absolute w-[270px] sm:w-[370px] md:w-[440px]"
                  style={{
                    zIndex: 10 - absOffset,
                    opacity,
                    transform:
                      prefersReducedMotion || graphics.quality === 'minimal'
                        ? `translate3d(${translateX}px, 0, 0) scale(${scale})`
                        : `translate3d(${translateX}px, ${translateY}px, 0) perspective(1100px) rotateY(${rotateY}deg) scale(${scale})`,
                    transition: dragState.current.active
                      ? 'none'
                      : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms ease',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (dragState.current.moved) return;
                      if (isCenter) onSelect(cert);
                      else setActiveIndex(idx);
                    }}
                    className={`group w-full overflow-hidden rounded-2xl border bg-[#0C0C10] p-3 text-left shadow-2xl transition-colors ${
                      isCenter
                        ? 'border-[#9B7BDF]/60 shadow-[0_24px_60px_rgba(0,0,0,0.75)]'
                        : 'border-white/15 hover:border-white/30'
                    }`}
                  >
                    <div className="relative aspect-[1.4/1] w-full overflow-hidden rounded-xl bg-[#14141A] p-2">
                      <SafeImage
                        src={cert.resolvedThumbnail}
                        fallbackSrc={cert.fallbackImage}
                        alt={`${cert.title} — ${cert.issuer}`}
                        fallbackHref={cert.pdfPath}
                        fallbackLabel={cert.title}
                        loading="eager"
                        width={1400}
                        height={Math.round(1400 / Math.max(1, cert.aspectRatio))}
                        draggable={false}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3 px-1">
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-white md:text-base">
                          {cert.title}
                        </p>
                        <p className="truncate text-xs text-[#C4C8D0]">
                          {cert.issuer} · {cert.issuedDate}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-white group-hover:border-[#9B7BDF]">
                        {isCenter ? 'Inspect' : 'Focus'}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active Certificate Action Strip */}
          <div className="mt-4 flex flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs text-[#8E94A0]">
              Drag horizontally, use arrow keys, or click a credential to inspect full document
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onSelect(safeItems[safeIndex])}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B7BDF] hover:bg-white/15"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                View Certificate
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0A0A0C] px-4 py-2 text-xs font-medium text-[#C4C8D0] transition-colors hover:text-white md:hidden"
              >
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                All ({safeItems.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

