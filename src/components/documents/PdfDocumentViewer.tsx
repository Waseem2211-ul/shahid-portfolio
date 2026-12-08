import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileWarning,
  Loader2,
} from 'lucide-react';
import {
  GlobalWorkerOptions,
  getDocument,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { SafeImage } from '../ui/SafeImage';

if (typeof window !== 'undefined' && GlobalWorkerOptions.workerSrc !== pdfWorkerUrl) {
  GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
}

export interface PdfDocumentViewerProps {
  pdfUrl: string;
  title: string;
  zoom?: number;
  fallbackImage?: string;
  fallbackImageSecondary?: string;
  className?: string;
}

export const PdfDocumentViewer: React.FC<PdfDocumentViewerProps> = ({
  pdfUrl,
  title,
  zoom = 1,
  fallbackImage,
  fallbackImageSecondary,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState(760);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateWidth = () => {
      const next = Math.max(280, Math.min(880, el.clientWidth - 24));
      setContainerWidth(next);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setPageNumber(1);
    setNumPages(0);
    setPdfDoc(null);

    const loadingTask = getDocument({
      url: pdfUrl,
      withCredentials: false,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          void loadingTask.destroy();
          return;
        }
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(
          err instanceof Error ? err.message : 'Unable to render embedded PDF document.'
        );
        setLoading(false);
      });

    return () => {
      cancelled = true;
      void loadingTask.destroy();
    };
  }, [pdfUrl]);

  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return;
    let cancelled = false;
    let renderTask: RenderTask | null = null;
    setRendering(true);

    pdfDoc
      .getPage(pageNumber)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;
        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = containerWidth / Math.max(1, baseViewport.width);
        const cssScale = Math.max(0.45, Math.min(2.6, fitScale * zoom));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          throw new Error('Canvas 2D context unavailable');
        }

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        });

        return renderTask.promise;
      })
      .then(() => {
        if (!cancelled) setRendering(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (err && typeof err === 'object' && (err as { name?: string }).name === 'RenderingCancelledException') {
          return;
        }
        setRendering(false);
        setError('Embedded PDF rendering fell back to static preview.');
      });

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, zoom, containerWidth]);

  if (error) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-4 rounded-xl border border-white/10 bg-[#0A0A0D] p-5 text-center ${className}`}
      >
        {fallbackImage && (
          <div className="max-h-[55vh] w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-2">
            <SafeImage
              src={fallbackImage}
              fallbackSrc={fallbackImageSecondary}
              alt={`${title} preview`}
              fallbackHref={pdfUrl}
              loading="eager"
              className="mx-auto max-h-[50vh] w-auto object-contain"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[#C4C8D0]">
          <span className="inline-flex items-center gap-1.5 text-[#8E94A0]">
            <FileWarning className="h-4 w-4 text-[#9B7BDF]" aria-hidden="true" />
            Embedded PDF preview unavailable in this browser session.
          </span>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 font-medium text-white hover:border-[#9B7BDF]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Open Original PDF
          </a>
          <a
            href={pdfUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 font-medium text-[#E5E7EB] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download PDF
          </a>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`flex w-full flex-col items-center gap-3 ${className}`}>
      {numPages > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0D0D12] px-3 py-1.5 text-xs text-[#C4C8D0]">
          <button
            type="button"
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
            aria-label="Previous PDF page"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-white disabled:opacity-35 hover:border-[#9B7BDF]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-label px-2 text-[11px] text-white tabular-nums">
            Page {pageNumber} / {numPages}
          </span>
          <button
            type="button"
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
            aria-label="Next PDF page"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-white disabled:opacity-35 hover:border-[#9B7BDF]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="relative flex min-h-[260px] w-full items-center justify-center overflow-auto">
        {(loading || rendering) && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#050507]/70 backdrop-blur-[2px]">
            <Loader2 className="h-5 w-5 animate-spin text-[#9B7BDF]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] text-[#C4C8D0]">
              Rendering PDF Document...
            </span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          data-testid="pdfjs-canvas"
          aria-label={`Rendered PDF document: ${title}`}
          className="max-w-full rounded-lg border border-white/10 bg-white shadow-2xl"
        />
      </div>
    </div>
  );
};

export default PdfDocumentViewer;
