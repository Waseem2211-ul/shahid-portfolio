import React, { useMemo, useRef, useState } from 'react';
import { CERTIFICATES_DATA } from '../data/portfolioData';
import {
  filterCertificatesByCategory,
  getAllCertificateCategories,
} from '../utils/portfolioLogic';
import { useExperience } from '../context/ExperienceContext';
import { CircularGallery } from '../components/react-bits/CircularGallery';
import { DecryptedText } from '../components/animations/TypographyEffects';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const CertificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { setLightboxCert } = useExperience();
  const categories = useMemo(() => getAllCertificateCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08 });

  const filteredCertificates = useMemo(
    () => filterCertificatesByCategory(CERTIFICATES_DATA, selectedCategory),
    [selectedCategory]
  );

  return (
    <section
      ref={sectionRef}
      id="credentials"
      aria-label="Verified certifications gallery"
      className="relative px-5 py-24 sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1400px] space-y-10">
        <div
          data-choreo-item
          className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              07 · <DecryptedText text="CREDENTIALS" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Circular Credential Exhibition
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter certificates by category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Mandatory CircularGallery Component */}
        <div data-choreo-item>
          <CircularGallery
            items={filteredCertificates}
            onSelect={(cert) => setLightboxCert(cert)}
          />
        </div>
      </div>
    </section>
  );
};
