import React, { Suspense, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ASSET_PATHS, PROFILE_DATA } from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import { GlassSurface } from '../components/react-bits/GlassSurface';
import { StarBorder } from '../components/react-bits/StarBorder';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { AnimatedMetallicPattern } from '../components/effects/ChromeAtmosphere';
import { SafeImage } from '../components/ui/SafeImage';
import { useSectionChoreography } from '../utils/scrollChoreography';

const LazyPdfDocumentViewer = React.lazy(
  () => import('../components/documents/PdfDocumentViewer')
);

export const ResumeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { pushToast } = useExperience();
  const [viewerMode, setViewerMode] = useState<'image' | 'pdf'>('image');
  const [zoom, setZoom] = useState(1);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  const handleTrackedDownload = async () => {
    try {
      setDownloadProgress(0);
      const response = await fetch(ASSET_PATHS.resumePdf);
      if (!response.ok || !response.body) {
        throw new Error('Fallback to native link');
      }
      const total = Number(response.headers.get('content-length')) || 0;
      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.length;
          if (total > 0) {
            setDownloadProgress(Math.min(100, Math.round((received / total) * 100)));
          }
        }
      }

      const blob = new Blob(chunks as BlobPart[], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Mohammed_Shahid_A_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDownloadProgress(100);
      pushToast('Resume PDF downloaded.', 'success');
      window.setTimeout(() => setDownloadProgress(null), 1500);
    } catch {
      setDownloadProgress(null);
      const a = document.createElement('a');
      a.href = ASSET_PATHS.resumePdf;
      a.download = 'Mohammed_Shahid_A_Resume.pdf';
      a.click();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="archive"
      aria-label="Resume document archive"
      className="relative overflow-hidden px-5 py-24 sm:px-10 lg:px-14"
    >
      <AnimatedMetallicPattern />

      <div className="relative z-10 mx-auto max-w-[1400px] space-y-10">
        <div
          data-choreo-item
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              09 · <DecryptedText text="THE ARCHIVE" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Curriculum Vitae Archive
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ASSET_PATHS.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-[#0A0A0C] px-4 py-2.5 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#9B7BDF] hover:text-white whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open Resume PDF
            </a>

            <StarBorder variant="silver" onClick={handleTrackedDownload}>
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>
                {downloadProgress !== null
                  ? `Downloading (${downloadProgress}%)`
                  : 'Download Resume'}
              </span>
            </StarBorder>
          </div>
        </div>

        <div data-choreo-item>
          <GlassSurface borderRadius={28} className="p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewerMode('image')}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewerMode === 'image'
                      ? 'bg-white text-[#030303]'
                      : 'border border-white/15 text-[#C4C8D0] hover:text-white'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  High-Res Sheet (Page 1/1)
                </button>
                <button
                  type="button"
                  onClick={() => setViewerMode('pdf')}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    viewerMode === 'pdf'
                      ? 'bg-white text-[#030303]'
                      : 'border border-white/15 text-[#C4C8D0] hover:text-white'
                  }`}
                >
                  Embedded PDF Frame
                </button>
              </div>

              <div className="flex items-center gap-2">
                {true && (
                  <>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                      aria-label="Zoom out resume"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#C4C8D0] hover:text-white"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono-label w-12 text-center text-xs text-white tabular-nums">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(1.75, +(z + 0.15).toFixed(2)))}
                      aria-label="Zoom in resume"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#C4C8D0] hover:text-white"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setFullscreen((f) => !f)}
                  aria-label={fullscreen ? 'Exit expanded resume view' : 'Expand resume view'}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 px-3 text-xs text-[#C4C8D0] hover:text-white"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{fullscreen ? 'Collapse' : 'Expand'}</span>
                </button>
              </div>
            </div>

            <div
              className={`overflow-auto rounded-2xl border border-white/10 bg-[#050507] p-4 transition-all ${
                fullscreen ? 'h-[82vh]' : 'h-[560px]'
              }`}
            >
              {viewerMode === 'image' ? (
                <div className="mx-auto flex justify-center">
                  <SafeImage
                    src={ASSET_PATHS.resumePreviewP1}
                    fallbackSrc={ASSET_PATHS.resumePreviewP1Fallback}
                    alt={`Resume of ${PROFILE_DATA.fullName}`}
                    fallbackHref={ASSET_PATHS.resumePdf}
                    fallbackLabel="Resume preview unavailable — open PDF below"
                    loading="eager"
                    className="w-full max-w-[760px] rounded-lg shadow-2xl transition-transform duration-200 origin-top"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              ) : (
                <Suspense
                  fallback={
                    <div className="flex h-full flex-col items-center justify-center gap-3 text-xs text-[#C4C8D0]">
                      <Loader2 className="h-5 w-5 animate-spin text-[#9B7BDF]" aria-hidden="true" />
                      <span>Loading PDF.js Resume Viewer...</span>
                    </div>
                  }
                >
                  <LazyPdfDocumentViewer
                    pdfUrl={ASSET_PATHS.resumePdf}
                    title={`Resume of ${PROFILE_DATA.fullName}`}
                    zoom={zoom}
                    fallbackImage={ASSET_PATHS.resumePreviewP1}
                    fallbackImageSecondary={ASSET_PATHS.resumePreviewP1Fallback}
                  />
                </Suspense>
              )}
            </div>
          </GlassSurface>
        </div>
      </div>
    </section>
  );
};
