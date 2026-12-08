import React, { useRef, useState } from 'react';
import { Award, Layers, LayoutGrid } from 'lucide-react';
import {
  CERTIFICATES_DATA,
  INTERNSHIPS_DATA,
  type InternshipItem,
} from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import {
  ElectricBorder,
  PixelTransition,
  SpotlightCard,
} from '../components/ui/InteractiveCards';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { SafeImage } from '../components/ui/SafeImage';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const InternshipsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setLightboxCert } = useExperience();
  const [view, setView] = useState<'grid' | 'swap'>('grid');
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  const openInternshipCert = (item: InternshipItem) => {
    const matched = CERTIFICATES_DATA.find(
      (c) => c.previewImage === item.certificateImage
    );
    if (matched) {
      setLightboxCert(matched);
    } else {
      setLightboxCert({
        id: `intern-${item.id}`,
        title: item.role,
        issuer: item.organization,
        category: 'Hardware & VLSI',
        issuedDate: item.certificateDateNote,
        credentialCode: item.certificateId,
        documentType: 'pdf',
        description: item.summary,
        previewImage: item.certificateImage,
        fallbackImage: item.certificateFallbackImage,
        pdfPath: item.certificatePdf,
        aspectRatio: 1.41,
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Internship experience"
      className="relative px-5 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px] space-y-10">
        <div
          data-choreo-item
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              06 · <DecryptedText text="EXPERIENCE" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Industry Internships &amp; Training
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setView('grid')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                view === 'grid'
                  ? 'bg-white text-[#030303]'
                  : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Chamber Grid
            </button>
            <button
              type="button"
              onClick={() => setView('swap')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                view === 'swap'
                  ? 'bg-white text-[#030303]'
                  : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Card Swap
            </button>
          </div>
        </div>

        <PixelTransition activeKey={`${view}-${activeCardIdx}`}>
          {view === 'swap' ? (
            <div className="mx-auto max-w-5xl space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                {INTERNSHIPS_DATA.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCardIdx(idx)}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                      activeCardIdx === idx
                        ? 'bg-[#9B7BDF] text-white'
                        : 'border border-white/15 bg-[#0A0A0C] text-[#C4C8D0] hover:text-white'
                    }`}
                  >
                    0{idx + 1} · {item.organization.split(' / ')[0].split(' ')[0]}
                  </button>
                ))}
              </div>

              {(() => {
                const item = INTERNSHIPS_DATA[activeCardIdx];
                return (
                  <ElectricBorder>
                    <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:p-8">
                      <div className="md:col-span-5 aspect-[1.4/1] min-h-[190px] overflow-hidden rounded-xl border border-white/10 bg-[#121216] p-2">
                        <SafeImage
                          src={item.certificateImage}
                          fallbackSrc={item.certificateFallbackImage}
                          alt={`${item.role} certificate from ${item.organization}`}
                          fallbackHref={item.certificatePdf}
                          fallbackLabel={`${item.role} Certificate`}
                          loading="eager"
                          width={1400}
                          height={990}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <p className="font-mono-label text-xs text-[#9B7BDF]">
                            {item.resumePeriod} · {item.organization}
                          </p>
                          <h3 className="font-display text-2xl font-bold text-white">
                            {item.role}
                          </h3>
                          {item.partnerLine && (
                            <p className="text-xs text-[#8E94A0]">{item.partnerLine}</p>
                          )}
                          <p className="font-inter text-sm leading-relaxed text-[#C4C8D0]">
                            {item.summary}
                          </p>
                          <p className="font-mono-label text-xs text-[#BDD9F2]">
                            {item.skillsLearned.join(' · ')}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                          <span className="text-xs text-[#8E94A0]">
                            {item.certificateDateNote}
                          </span>
                          <button
                            type="button"
                            onClick={() => openInternshipCert(item)}
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:border-[#9B7BDF]"
                          >
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            View Certificate
                          </button>
                        </div>
                      </div>
                    </div>
                  </ElectricBorder>
                );
              })()}
            </div>
          ) : (
            <div data-choreo-item className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {INTERNSHIPS_DATA.map((item) => (
                <SpotlightCard key={item.id} className="p-6">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono-label text-[#9B7BDF]">
                          {item.organization}
                        </span>
                        <span className="font-mono-label text-[#8E94A0]">
                          {item.resumePeriod}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {item.role}
                      </h3>

                      {item.partnerLine && (
                        <p className="text-xs text-[#8E94A0]">{item.partnerLine}</p>
                      )}

                      <p className="font-inter text-sm leading-relaxed text-[#C4C8D0]">
                        {item.summary}
                      </p>

                      <p className="font-mono-label text-xs text-[#BDD9F2]">
                        {item.skillsLearned.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <span className="text-xs text-[#8E94A0]">
                        {item.certificateDateNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => openInternshipCert(item)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B7BDF] hover:bg-white/15 whitespace-nowrap"
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        View Certificate
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}
        </PixelTransition>
      </div>
    </section>
  );
};
