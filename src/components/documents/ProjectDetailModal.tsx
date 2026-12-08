import React, { Suspense, lazy } from 'react';
import { X, CheckCircle2, Layers } from 'lucide-react';
import { useExperience } from '../../context/ExperienceContext';

const LazyProjectExhibitCanvas = lazy(() =>
  import('../../scenes/ProjectExhibitCanvas').then((mod) => ({
    default: mod.ProjectExhibitCanvas,
  }))
);

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = useExperience();

  if (!selectedProject) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${selectedProject.title}`}
      onClick={() => setSelectedProject(null)}
    >
      <div
        className="my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6">
          <div>
            <p className="font-mono-label text-xs text-[#9B7BDF]">
              Project {selectedProject.number} · {selectedProject.category} · {selectedProject.period}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-white md:text-3xl">
              {selectedProject.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSelectedProject(null)}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#C4C8D0] hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
          {/* Lazy-Loaded Interactive 3D Conceptual Exhibit */}
          <div className="lg:col-span-6 flex flex-col gap-2">
            <div className="h-64 w-full sm:h-80">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/10 bg-[#050507] text-xs text-[#8E94A0]">
                    Loading interactive 3D architecture...
                  </div>
                }
              >
                <LazyProjectExhibitCanvas modelType={selectedProject.conceptualModelType} />
              </Suspense>
            </div>
            <p className="flex items-center gap-1.5 text-[11px] text-[#8E94A0]">
              <Layers className="h-3.5 w-3.5 text-[#9B7BDF]" aria-hidden="true" />
              {selectedProject.conceptualLabel} — drag to rotate
            </p>
          </div>

          {/* Verified Technical Breakdown */}
          <div className="lg:col-span-6 space-y-5 text-sm leading-relaxed text-[#C4C8D0]">
            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Overview
              </h3>
              <p className="mt-1.5">{selectedProject.overview}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#121216] p-4">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                  Problem Statement
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C4C8D0]">
                  {selectedProject.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#121216] p-4">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                  Proposed Solution
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C4C8D0]">
                  {selectedProject.proposedSolution}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Key Features
              </h3>
              <ul className="mt-2 space-y-1.5">
                {selectedProject.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs text-[#E5E7EB]">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9B7BDF]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white">
                Technologies Used
              </h3>
              <p className="mt-1.5 font-mono-label text-xs text-[#BDD9F2]">
                {selectedProject.technologies.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
