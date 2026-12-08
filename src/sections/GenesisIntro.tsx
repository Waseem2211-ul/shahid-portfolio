import React, { useEffect, useState } from 'react';
import { ArrowRight, Briefcase, SkipForward } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import { StarBorder } from '../components/react-bits/StarBorder';
import {
  DecryptedText,
  ShinyText,
  SplitText,
  TextType,
} from '../components/animations/TypographyEffects';
import {
  HyperspeedPulse,
  LightRays,
  LightningArc,
} from '../components/effects/ChromeAtmosphere';

export const GenesisIntro: React.FC = () => {
  const { introCompleted, completeIntro, setExperienceMode, effectiveReducedMotion } =
    useExperience();
  const [stage, setStage] = useState(0);
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    if (introCompleted) return;
    const t1 = window.setTimeout(() => setStage(1), 200);
    const t2 = window.setTimeout(() => setStage(2), 560);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [introCompleted]);

  const handleEnter = () => {
    if (effectiveReducedMotion) {
      completeIntro();
      return;
    }
    setLaunching(true);
    window.setTimeout(() => {
      completeIntro();
      setLaunching(false);
    }, 420);
  };

  if (introCompleted) return null;

  return (
    <>
      <HyperspeedPulse active={launching} />
      <section
        aria-label="Genesis introduction"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030303]/16 px-6 text-center"
      >
        <LightRays />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(155,123,223,0.04) 0%, rgba(3,3,3,0.12) 34%, rgba(3,3,3,0.78) 80%)',
          }}
          aria-hidden="true"
        />

        {/* Top-right Controls: Recruiter View or Skip Intro */}
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setExperienceMode('recruiter')}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/20 bg-[#0A0A0C]/90 px-3.5 text-xs font-medium text-[#BDD9F2] transition-colors hover:border-[#9B7BDF] hover:text-white"
          >
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Recruiter View</span>
          </button>

          <button
            type="button"
            onClick={completeIntro}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/25 bg-[#0A0A0C]/90 px-4 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-white/50 hover:text-white"
          >
            <span>Skip Introduction</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          {/* Reflective MS Monogram Crest with brief restrained Lightning activation */}
          <div className="relative mb-7">
            <LightningArc active={stage >= 1 && stage < 2} />
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-gradient-to-br from-[#2B2B33] via-[#121216] to-[#050507] shadow-[0_0_40px_rgba(155,123,223,0.28)] transition-all duration-500 ${
                stage >= 1 ? 'opacity-100 scale-100' : 'opacity-90 scale-95'
              }`}
            >
              <span className="font-display text-xl font-bold tracking-[0.16em] text-white">
                {PROFILE_DATA.monogram}
              </span>
            </div>
          </div>

          <p className="font-mono-label text-xs tracking-[0.28em] text-[#E5E7EB]">
            <DecryptedText text="WELCOME TO" speed={18} />
          </p>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl">
            <ShinyText>CHROME / INFINITY</ShinyText>
          </h1>

          <div
            className={`mt-5 transition-all duration-500 ${
              stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-80 translate-y-1'
            }`}
          >
            <p className="font-display text-lg font-medium tracking-[0.18em] text-white sm:text-xl">
              <SplitText text={PROFILE_DATA.fullName.toUpperCase()} delay={80} />
            </p>
            <p className="mt-2 text-sm text-[#BDD9F2] sm:text-base">
              <TextType text={PROFILE_DATA.primaryTagline} speed={24} />
            </p>
          </div>

          <div className="mt-10">
            <StarBorder
              variant="violet"
              onClick={handleEnter}
              aria-label="Enter Experience"
              className="shadow-[0_0_32px_rgba(155,123,223,0.32)]"
            >
              <span className="font-semibold text-white">Enter Experience</span>
              <ArrowRight className="h-4 w-4 text-[#BDD9F2]" aria-hidden="true" />
            </StarBorder>
          </div>
        </div>
      </section>
    </>
  );
};
