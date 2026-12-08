import React, { useRef } from 'react';
import { PROFILE_DATA } from '../data/portfolioData';
import { getVerifiedStats } from '../utils/portfolioLogic';
import { ReflectiveCard } from '../components/react-bits/ReflectiveCard';
import { GlassSurface } from '../components/react-bits/GlassSurface';
import {
  CountUp,
  DecryptedText,
  TrueFocus,
} from '../components/animations/TypographyEffects';
import { SilkWaveBackdrop } from '../components/effects/ChromeAtmosphere';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stats = getVerifiedStats();

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.08, scrubParallax: true });

  const statItems = [
    { label: 'Verified Projects', value: stats.projectsCount },
    { label: 'Industry Internships', value: stats.internshipsCount },
    { label: 'Verified Credentials', value: stats.certificationsCount },
    { label: 'Distinctions', value: stats.achievementsCount },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Mohammed Shahid A"
      className="relative overflow-hidden px-5 py-24 sm:px-10 lg:px-14"
    >
      <SilkWaveBackdrop />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div data-choreo-item>
          <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
            02 · <DecryptedText text="THE INDIVIDUAL" />
          </p>
          <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
            Engineering Intelligence Across Silicon &amp; Software
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: ReflectiveCard (ProfileCard) + Languages */}
          <div
            data-choreo-item
            data-parallax-layer
            data-parallax-speed="14"
            className="lg:col-span-5 flex flex-col items-center lg:items-start gap-5"
          >
            <ReflectiveCard />

            <GlassSurface borderRadius={18} className="w-full max-w-[400px] px-5 py-4">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="font-mono-label text-[#8E94A0]">LANGUAGES</span>
                <span className="font-inter font-medium text-[#E5E7EB]">
                  {PROFILE_DATA.languages.join(' · ')}
                </span>
              </div>
            </GlassSurface>
          </div>

          {/* Right: Editorial Narrative + TrueFocus + Verified CountUp Metrics */}
          <div className="lg:col-span-7 space-y-8">
            <div data-choreo-item className="space-y-5 text-base leading-relaxed text-[#C4C8D0]">
              <p className="text-lg text-[#E5E7EB] leading-relaxed sm:text-xl">
                {PROFILE_DATA.introduction}
              </p>
              <p className="font-inter">{PROFILE_DATA.careerFocus}</p>
            </div>

            <div data-choreo-item className="border-y border-white/10 py-6">
              <p className="mb-3 font-mono-label text-xs text-[#8E94A0]">
                CORE PERSONAL STRENGTHS
              </p>
              <TrueFocus words={PROFILE_DATA.personalStrengths} />
            </div>

            {/* Factual Verified Portfolio Counters */}
            <div data-choreo-item className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {statItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-[#0A0A0C]/90 p-5"
                >
                  <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                    <CountUp target={item.value} />
                  </div>
                  <p className="mt-1.5 font-inter text-xs text-[#C4C8D0]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
