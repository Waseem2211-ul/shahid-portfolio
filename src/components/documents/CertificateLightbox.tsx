import React, { Suspense, useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';
import { isPdfAssetPath } from '../../data/documentsManifest';
import { SafeImage } from '../ui/SafeImage';

const LazyPdfDocumentViewer = React.lazy(() => import('./PdfDocumentViewer'));

export const CertificateLightbox: React.FC = () => {
  const { lightboxCert, setLightboxCert } = useExperience();
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'preview' | 'pdf'>('preview');

  const hasPdfDocument = Boolean(lightboxCert?.pdfPath && isPdfAssetPath(lightboxCert.pdfPath));

  useEffect(() => {
    setZoom(1);
    setViewMode('preview');
  }, [lightboxCert]);

  if (!lightboxCert) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate viewer: ${lightboxCert.title}`}
      onClick={() => setLightboxCert(null)}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="min-w-0">
            <p className="font-mono-label text-xs text-[#9B7BDF]">
              {lightboxCert.issuer} · {lightboxCert.issuedDate}
              {lightboxCert.credentialCode ? ` · ID: ${lightboxCert.credentialCode}` : ''}
            </p>
            <h2 className="truncate font-display text-lg font-semibold text-white">
              {lightboxCert.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasPdfDocument && (
              <div className="flex items-center rounded-lg border border-white/15 bg-[#121216] p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('preview')}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors ${
                    viewMode === 'preview'
                      ? 'bg-white text-[#030303]'
                      : 'text-[#C4C8D0] hover:text-white'
                  }`}
                >
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  Thumbnail
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors ${
                    viewMode === 'pdf'
                      ? 'bg-white text-[#030303]'
                      : 'text-[#C4C8D0] hover:text-white'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  PDF Viewer
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
              aria-label="Zoom out certificate"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#C4C8D0] hover:text-white"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="font-mono-label w-12 text-center text-xs text-white tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2, +(z + 0.25).toFixed(2)))}
              aria-label="Zoom in certificate"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#C4C8D0] hover:text-white"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <a
              href={lightboxCert.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs font-medium text-[#E5E7EB] hover:border-[#9B7BDF] hover:text-white whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open PDF
            </a>

            <a
              href={lightboxCert.pdfPath}
              download
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/15 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>

            <button
              type="button"
              onClick={() => setLightboxCert(null)}
              aria-label="Close certificate lightbox"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#C4C8D0] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Document Stage */}
        <div className="flex-1 overflow-auto bg-[#050507] p-6">
          <div className="mx-auto flex min-h-full items-center justify-center">
            {viewMode === 'pdf' && hasPdfDocument ? (
              <Suspense
                fallback={
                  <div className="flex flex-col items-center gap-3 py-10 text-xs text-[#C4C8D0]">
                    <Loader2 className="h-5 w-5 animate-spin text-[#9B7BDF]" aria-hidden="true" />
                    <span>Loading PDF Document Viewer...</span>
                  </div>
                }
              >
                <LazyPdfDocumentViewer
                  pdfUrl={lightboxCert.pdfPath}
                  title={lightboxCert.title}
                  zoom={zoom}
                  fallbackImage={lightboxCert.previewImage}
                  fallbackImageSecondary={lightboxCert.fallbackImage}
                />
              </Suspense>
            ) : (
              <SafeImage
                src={lightboxCert.previewImage}
                fallbackSrc={lightboxCert.fallbackImage}
                alt={`${lightboxCert.title} issued by ${lightboxCert.issuer}`}
                fallbackHref={lightboxCert.pdfPath}
                fallbackLabel={`Preview unavailable for ${lightboxCert.title}`}
                loading="eager"
                className="max-w-full rounded-xl border border-white/10 shadow-2xl transition-transform duration-200 origin-center"
                style={{ transform: `scale(${zoom})` }}
              />
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-3 text-xs text-[#C4C8D0]">
          <span>{lightboxCert.description}</span>
          {lightboxCert.verificationUrl && (
            <a
              href={lightboxCert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#BDD9F2] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Verify Credential
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

