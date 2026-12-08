import React, { useRef, useState } from 'react';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [expandedId, setExpandedId] = useState<string>('be-ece');

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  return (
    <section
      ref={sectionRef}
      id="evolution"
      aria-label="Academic evolution and education"
      className="relative px-5 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px] space-y-12">
        <div data-choreo-item>
          <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
            05 · <DecryptedText text="EVOLUTION" />
          </p>
          <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
            Academic Chrome Pathway
          </h2>
        </div>

        {/* Illuminated Chrome Pathway + Expandable Timeline */}
        <div className="relative pl-8 sm:pl-12">
          <div
            className="absolute bottom-4 left-3 top-4 w-[2px] bg-gradient-to-b from-[#9B7BDF] via-[#E5E7EB]/60 to-white/10 sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {EDUCATION_DATA.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div key={item.id} data-choreo-item className="relative">
                  <span
                    className={`absolute -left-[25px] top-7 h-3.5 w-3.5 rounded-full border-2 transition-colors sm:-left-[37px] ${
                      isOpen
                        ? 'border-[#9B7BDF] bg-white shadow-[0_0_16px_rgba(155,123,223,0.75)]'
                        : 'border-[#C4C8D0] bg-[#0A0A0C]'
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`rounded-2xl border bg-[#0A0A0C]/95 transition-colors ${
                      isOpen ? 'border-[#9B7BDF]/60' : 'border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-6 text-left"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#C4C8D0]">
                          <span className="font-mono-label text-[#9B7BDF]">
                            {item.period}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.statusOrGrade}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                          {item.degree}
                        </h3>
                        <p className="font-inter flex items-center gap-2 text-sm text-[#C4C8D0]">
                          <GraduationCap className="h-4 w-4 text-[#BDD9F2]" aria-hidden="true" />
                          <span>
                            {item.institution} · {item.location}
                          </span>
                        </p>
                      </div>

                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#C4C8D0] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-white/10 px-6 py-4">
                        <ul className="space-y-2 font-inter text-sm text-[#C4C8D0]">
                          {item.highlights.map((h) => (
                            <li key={h} className="leading-relaxed">
                              • {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
