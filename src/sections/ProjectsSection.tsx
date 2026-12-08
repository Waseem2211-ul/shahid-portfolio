import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Box, ChevronDown } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import {
  filterProjectsByCategory,
  getAllProjectCategories,
} from '../utils/portfolioLogic';
import { useExperience } from '../context/ExperienceContext';
import { BounceCards, TiltedCard } from '../components/ui/InteractiveCards';
import { StarBorder } from '../components/react-bits/StarBorder';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { useSectionChoreography } from '../utils/scrollChoreography';

const ConceptualDiagram: React.FC<{ type: ProjectItem['conceptualModelType'] }> = ({
  type,
}) => {
  if (type === 'chatbot') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="chatGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#9B7BDF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0A0A0C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="#08080B" />
        <circle cx="180" cy="110" r="90" fill="url(#chatGlow)" />
        <line x1="180" y1="110" x2="88" y2="62" stroke="#C4C8D0" strokeOpacity="0.45" />
        <line x1="180" y1="110" x2="275" y2="64" stroke="#9B7BDF" strokeOpacity="0.6" />
        <line x1="180" y1="110" x2="96" y2="164" stroke="#BDD9F2" strokeOpacity="0.5" />
        <line x1="180" y1="110" x2="268" y2="160" stroke="#C4C8D0" strokeOpacity="0.45" />
        <circle cx="180" cy="110" r="28" fill="#1C1C21" stroke="#E5E7EB" strokeWidth="1.5" />
        <circle cx="88" cy="62" r="11" fill="#0A0A0C" stroke="#C4C8D0" />
        <circle cx="275" cy="64" r="11" fill="#0A0A0C" stroke="#9B7BDF" />
        <circle cx="96" cy="164" r="11" fill="#0A0A0C" stroke="#BDD9F2" />
        <circle cx="268" cy="160" r="11" fill="#0A0A0C" stroke="#C4C8D0" />
        <rect x="206" y="34" width="110" height="26" rx="6" fill="#141419" stroke="#FFFFFF" strokeOpacity="0.18" />
        <rect x="44" y="128" width="96" height="24" rx="6" fill="#141419" stroke="#FFFFFF" strokeOpacity="0.18" />
      </svg>
    );
  }
  if (type === 'document-scanner') {
    return (
      <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
        <rect width="360" height="220" fill="#08080B" />
        <rect x="115" y="36" width="130" height="148" rx="8" fill="#121218" stroke="#C4C8D0" strokeOpacity="0.35" />
        <rect x="130" y="54" width="100" height="8" rx="2" fill="#2B2B35" />
        <rect x="130" y="72" width="84" height="6" rx="2" fill="#2B2B35" />
        <rect x="130" y="88" width="94" height="6" rx="2" fill="#2B2B35" />
        <rect x="130" y="104" width="70" height="6" rx="2" fill="#2B2B35" />
        <line x1="88" y1="118" x2="272" y2="118" stroke="#9B7BDF" strokeWidth="2.5" />
        <rect x="92" y="114" width="176" height="8" fill="#9B7BDF" fillOpacity="0.18" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 220" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="220" fill="#08080B" />
      <rect x="30" y="92" width="300" height="36" fill="#16161C" />
      <rect x="162" y="18" width="36" height="184" fill="#16161C" />
      <line x1="30" y1="110" x2="330" y2="110" stroke="#C4C8D0" strokeDasharray="8 6" strokeOpacity="0.35" />
      <rect x="86" y="42" width="54" height="38" rx="4" fill="#1E1E26" stroke="#C4C8D0" strokeOpacity="0.3" />
      <rect x="220" y="140" width="54" height="44" rx="4" fill="#1E1E26" stroke="#C4C8D0" strokeOpacity="0.3" />
      <rect x="212" y="56" width="16" height="36" rx="4" fill="#0E0E12" stroke="#FFFFFF" strokeOpacity="0.25" />
      <circle cx="220" cy="65" r="3.5" fill="#EF4444" />
      <circle cx="220" cy="74" r="3.5" fill="#F59E0B" opacity="0.35" />
      <circle cx="220" cy="83" r="3.5" fill="#22C55E" />
      <path d="M126 110 A 26 26 0 0 1 152 84" stroke="#9B7BDF" strokeWidth="1.8" fill="none" />
      <path d="M118 110 A 34 34 0 0 1 152 76" stroke="#BDD9F2" strokeWidth="1.2" strokeOpacity="0.6" fill="none" />
    </svg>
  );
};

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setSelectedProject } = useExperience();
  const categories = useMemo(() => getAllProjectCategories(), []);
  const [filter, setFilter] = useState('All');
  const [focusedId, setFocusedId] = useState<string>(PROJECTS_DATA[0].id);
  const [expandedCaseStudy, setExpandedCaseStudy] = useState<string | null>(null);

  useSectionChoreography(sectionRef, { yOffset: 26, stagger: 0.08 });

  const projects = useMemo(
    () => filterProjectsByCategory(PROJECTS_DATA, filter),
    [filter]
  );

  return (
    <section
      ref={sectionRef}
      id="selected-works"
      aria-label="Selected engineering projects"
      className="relative px-5 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px] space-y-10">
        <div
          data-choreo-item
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              04 · <DecryptedText text="SELECTED WORKS" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Engineering Exhibition Gallery
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects"
          >
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#030303]'
                      : 'border border-white/15 bg-[#0A0A0C]/90 text-[#C4C8D0] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive BounceCards Quick Exhibition Selector */}
        <div data-choreo-item>
          <BounceCards
            items={PROJECTS_DATA.map((p) => ({
              id: p.id,
              number: p.number,
              title: p.title,
              category: p.category,
            }))}
            activeId={focusedId}
            onSelect={(id) => {
              setFocusedId(id);
              setFilter('All');
              const card = document.getElementById(`project-card-${id}`);
              card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
          />
        </div>

        {/* Museum ScrollStack Exhibition */}
        <div className="space-y-8">
          {projects.map((project, idx) => {
            const isCaseOpen = expandedCaseStudy === project.id;
            return (
              <div key={project.id} id={`project-card-${project.id}`} data-choreo-item>
                <TiltedCard>
                  <article
                    className={`overflow-hidden rounded-3xl border bg-[#0A0A0C]/95 p-6 shadow-2xl transition-colors sm:p-8 ${
                      focusedId === project.id ? 'border-[#9B7BDF]/50' : 'border-white/15'
                    }`}
                  >
                    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                      {/* Conceptual Architectural Visualization Pedestal */}
                      <div
                        className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#050507]">
                          <div className="aspect-[16/10] w-full">
                            <ConceptualDiagram type={project.conceptualModelType} />
                          </div>
                          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[11px] text-[#8E94A0]">
                            <span>Conceptual Architecture Visualization</span>
                            <span className="inline-flex items-center gap-1 text-[#BDD9F2]">
                              <Box className="h-3 w-3" aria-hidden="true" />
                              3D Exhibit in Modal
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Verified Project Narrative */}
                      <div className="lg:col-span-7 space-y-5">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#C4C8D0]">
                          <span className="font-mono-label text-[#9B7BDF]">
                            Project {project.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-label">{project.period}</span>
                        </div>

                        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="font-inter text-sm leading-relaxed text-[#C4C8D0] sm:text-base">
                          {project.overview}
                        </p>

                        <div className="font-mono-label text-xs text-[#BDD9F2]">
                          {project.technologies.join(' · ')}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <StarBorder
                            variant="silver"
                            onClick={() => setSelectedProject(project)}
                          >
                            <span>Inspect 3D Model &amp; Details</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </StarBorder>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCaseStudy(isCaseOpen ? null : project.id)
                            }
                            aria-expanded={isCaseOpen}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-white/35 hover:text-white"
                          >
                            <span>{isCaseOpen ? 'Hide Case Study' : 'Read Case Study'}</span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isCaseOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {isCaseOpen && (
                      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
                        <div className="rounded-xl border border-white/10 bg-[#121216] p-4">
                          <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                            PROBLEM STATEMENT
                          </p>
                          <p className="mt-2 font-inter text-xs leading-relaxed text-[#C4C8D0]">
                            {project.problemStatement}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-[#121216] p-4">
                          <p className="font-mono-label text-[11px] text-[#BDD9F2]">
                            PROPOSED ARCHITECTURE
                          </p>
                          <p className="mt-2 font-inter text-xs leading-relaxed text-[#C4C8D0]">
                            {project.proposedSolution}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-[#121216] p-4">
                          <p className="font-mono-label text-[11px] text-[#E5E7EB]">
                            IMPLEMENTED CAPABILITIES
                          </p>
                          <ul className="mt-2 space-y-1 font-inter text-xs text-[#C4C8D0]">
                            {project.features.map((f) => (
                              <li key={f}>• {f}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </article>
                </TiltedCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
