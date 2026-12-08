import React, { useRef, useState } from 'react';
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { ASSET_PATHS, PROFILE_DATA } from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import { StarBorder } from '../components/react-bits/StarBorder';
import { GlassSurface } from '../components/react-bits/GlassSurface';
import {
  RotatingText,
  ShinyText,
  SplitText,
  TextPressure,
} from '../components/animations/TypographyEffects';
import { MagnetButton } from '../components/ui/InteractiveCards';
import { SafeImage } from '../components/ui/SafeImage';
import { AuroraBackdrop, LightRays } from '../components/effects/ChromeAtmosphere';
import { useSectionChoreography } from '../utils/scrollChoreography';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollToSection, effectiveReducedMotion } = useExperience();
  const [portraitOffset, setPortraitOffset] = useState({ x: 0, y: 0 });

  useSectionChoreography(sectionRef, {
    yOffset: 16,
    stagger: 0.04,
    scrubParallax: true,
    immediate: true,
  });

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (effectiveReducedMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setPortraitOffset({ x: nx * 12, y: ny * 10 });
  };

  return (
    <section
      ref={sectionRef}
      id="identity"
      aria-label="Identity and overview"
      className="relative min-h-screen w-full overflow-hidden px-5 pt-24 pb-24 sm:px-10 sm:pb-16 lg:px-14 flex items-center"
    >
      <AuroraBackdrop />
      <LightRays className="opacity-35" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetric Editorial Left Column — direct architectural layout over 3D dimension */}
          <div className="lg:col-span-7 space-y-6 rounded-3xl bg-gradient-to-b from-[#030303]/72 via-[#030303]/45 to-transparent p-2 -m-2 sm:p-0 sm:m-0 lg:bg-none">
            <div data-choreo-item className="flex items-center gap-3">
              <span className="font-mono-label text-xs tracking-[0.22em] text-[#9B7BDF]">
                01 · IDENTITY
              </span>
              <span className="h-[1px] w-10 bg-white/20" aria-hidden="true" />
              <span className="font-mono-label text-xs text-[#C4C8D0]">
                {PROFILE_DATA.academicStatus}
              </span>
            </div>

            <h1
              data-choreo-item
              className="font-display type-hero-display font-bold text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
            >
              <SplitText text={PROFILE_DATA.displayFirst} />
              <br />
              <ShinyText>{PROFILE_DATA.displayLast}</ShinyText>
            </h1>

            <div
              data-choreo-item
              className="flex flex-wrap items-center gap-2.5 text-base font-medium text-[#E5E7EB] sm:text-lg"
            >
              <span className="text-[#8E94A0]">{PROFILE_DATA.title} ·</span>
              <span className="font-display text-[#BDD9F2]">
                <RotatingText words={PROFILE_DATA.interests} />
              </span>
            </div>

            <p
              data-choreo-item
              className="font-display text-xl font-medium tracking-tight text-[#E5E7EB] sm:text-2xl"
            >
              <TextPressure text={PROFILE_DATA.primaryTagline} />
            </p>

            <p
              data-choreo-item
              className="font-inter max-w-xl text-sm leading-relaxed text-[#C4C8D0] sm:text-base"
            >
              {PROFILE_DATA.heroSupporting}
            </p>

            {/* Primary CTAs */}
            <div data-choreo-item className="flex flex-wrap items-center gap-3.5 pt-2">
              <StarBorder
                variant="silver"
                onClick={() => scrollToSection('selected-works')}
              >
                <Sparkles className="h-4 w-4 text-[#9B7BDF]" aria-hidden="true" />
                <span>Explore My Work</span>
              </StarBorder>

              <MagnetButton
                as="a"
                href={ASSET_PATHS.resumePdf}
                download="Mohammed_Shahid_A_Resume.pdf"
                className="min-h-[44px] gap-2 rounded-xl border border-white/25 bg-[#0A0A0C]/85 px-5 py-3 text-sm font-medium text-[#E5E7EB] transition-colors hover:border-white/50 hover:text-white whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </MagnetButton>

              <button
                type="button"
                onClick={() => scrollToSection('connection')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#E5E7EB] transition-colors hover:text-white whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get In Touch</span>
              </button>
            </div>
          </div>

          {/* Right Column: Prominent Real Portrait with Subtle Depth Parallax & Floating Glass Surface */}
          <div
            data-choreo-item
            data-parallax-layer
            data-parallax-speed="22"
            onPointerMove={handlePortraitMove}
            onPointerLeave={() => setPortraitOffset({ x: 0, y: 0 })}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              className="relative w-full max-w-[360px] sm:max-w-[420px] transition-transform duration-300 ease-out"
              style={{
                transform: effectiveReducedMotion
                  ? undefined
                  : `translate3d(${portraitOffset.x}px, ${portraitOffset.y}px, 0)`,
              }}
            >
              {/* Atmospheric rim halo around portrait */}
              <div
                className="pointer-events-none absolute -inset-5 rounded-[36px] opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at 65% 25%, rgba(155, 123, 223, 0.25), transparent 62%)',
                }}
                aria-hidden="true"
              />

              {/* Architectural Liquid Chrome Portrait Frame */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/25 bg-[#09090C] p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.82)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#121216]">
                  <SafeImage
                    src={ASSET_PATHS.portrait}
                    fallbackSrc={ASSET_PATHS.portraitFallback}
                    alt="Mohammed Shahid A — Final-Year B.E. Electronics and Communication Engineering Student"
                    fallbackLabel="Portrait of Mohammed Shahid A"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030303]/92 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute bottom-3 left-3 right-3">
                    <GlassSurface borderRadius={16} className="px-4 py-3">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-semibold text-white">
                            {PROFILE_DATA.fullName}
                          </p>
                          <p className="font-inter text-xs text-[#C4C8D0]">
                            {PROFILE_DATA.institution}
                          </p>
                        </div>
                        <span className="font-mono-label text-[11px] text-[#BDD9F2] shrink-0">
                          ECE · AI
                        </span>
                      </div>
                    </GlassSurface>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Editorial Footer Strip */}
        <div
          data-choreo-item
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"
        >
          <span className="font-inter text-xs text-[#8E94A0]">
            {PROFILE_DATA.secondaryTagline}
          </span>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#C4C8D0] transition-colors hover:text-white"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
