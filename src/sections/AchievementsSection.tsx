import React, { useRef, useState } from 'react';
import { ChevronDown, Maximize2, Trophy } from 'lucide-react';
import { ACHIEVEMENTS_DATA, type AchievementItem } from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import { ChromaGrid, GlareHover, TiltedCard } from '../components/ui/InteractiveCards';
import { CountUp, DecryptedText } from '../components/animations/TypographyEffects';
import { SafeImage } from '../components/ui/SafeImage';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const AchievementsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setLightboxCert } = useExperience();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  if (ACHIEVEMENTS_DATA.length === 0) return null;

  const inspectAchievement = (ach: AchievementItem) => {
    if (!ach.previewImage) return;
    setLightboxCert({
      id: ach.id,
      title: ach.title,
      issuer: ach.organization,
      category: 'Skill Development',
      issuedDate: ach.date,
      description: ach.description,
      previewImage: ach.previewImage,
      pdfPath: ach.pdfPath ?? ach.previewImage,
      aspectRatio: 1.41,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="distinctions"
      aria-label="Verified achievements and distinctions"
      className="relative px-5 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px] space-y-12">
        <div
          data-choreo-item
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              08 · <DecryptedText text="DISTINCTIONS" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Hall of Verified Distinctions
            </h2>
          </div>
          <div className="flex items-baseline gap-3 rounded-2xl border border-white/10 bg-[#0A0A0C]/90 px-5 py-3">
            <span className="font-display text-2xl font-bold text-white">
              <CountUp target={ACHIEVEMENTS_DATA.length} />
            </span>
            <span className="font-inter text-xs text-[#C4C8D0]">
              Verified Recognitions &amp; Participations
            </span>
          </div>
        </div>

        {/* Asymmetric ChromaGrid Exhibition */}
        <ChromaGrid className="grid-cols-1 gap-6 md:grid-cols-12">
          {ACHIEVEMENTS_DATA.map((ach, idx) => {
            const spanClass = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
            const isExpanded = expandedId === ach.id;
            return (
              <div key={ach.id} data-choreo-item className={spanClass}>
                <TiltedCard className="h-full">
                  <GlareHover className="h-full rounded-3xl border border-white/15 bg-[#0A0A0C]/95 p-6 transition-all duration-300 group-hover/chroma:opacity-75 hover:!opacity-100 hover:border-[#9B7BDF]/50">
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono-label text-[#9B7BDF]">
                            {ach.type}
                          </span>
                          <span className="font-mono-label text-[#8E94A0]">
                            {ach.date}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-white">
                          {ach.title}
                        </h3>

                        <p className="font-inter text-xs text-[#BDD9F2]">{ach.organization}</p>

                        <p className="font-inter text-sm leading-relaxed text-[#C4C8D0]">
                          {ach.description}
                        </p>
                      </div>

                      {ach.previewImage ? (
                        <div className="space-y-3">
                          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-2">
                            <SafeImage
                              src={ach.previewImage}
                              alt={`${ach.title} — ${ach.organization}`}
                              fallbackHref={ach.pdfPath}
                              fallbackLabel={ach.title}
                              loading="eager"
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => inspectAchievement(ach)}
                              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B7BDF]"
                            >
                              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Inspect Document
                            </button>
                            <button
                              type="button"
                              onClick={() => setExpandedId(isExpanded ? null : ach.id)}
                              aria-expanded={isExpanded}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-2 text-xs text-[#C4C8D0] hover:text-white"
                            >
                              <span>{isExpanded ? 'Less' : 'Details'}</span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 transition-transform ${
                                  isExpanded ? 'rotate-180' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          {isExpanded && (
                            <p className="rounded-xl border border-white/10 bg-[#121216] p-3 font-inter text-xs text-[#C4C8D0]">
                              Issued by {ach.organization} ({ach.date}). Full PDF archive attached in document lightbox.
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#121216] p-4 font-inter text-xs text-[#C4C8D0]">
                          <Trophy className="h-4 w-4 shrink-0 text-[#9B7BDF]" aria-hidden="true" />
                          <span>
                            Recorded on verified curriculum resume · Technical Workshops &amp; College IEEE Events
                          </span>
                        </div>
                      )}
                    </div>
                  </GlareHover>
                </TiltedCard>
              </div>
            );
          })}
        </ChromaGrid>
      </div>
    </section>
  );
};
