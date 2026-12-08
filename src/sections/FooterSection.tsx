import React from 'react';
import { ArrowUp } from 'lucide-react';
import { ASSET_PATHS, NAVIGATION_ITEMS, PROFILE_DATA } from '../data/portfolioData';
import { useExperience } from '../context/ExperienceContext';
import { BackgroundPaths, MagnetButton } from '../components/ui/InteractiveCards';
import { ShinyText } from '../components/animations/TypographyEffects';
import { AnimatedMetallicPattern } from '../components/effects/ChromeAtmosphere';

export const FooterSection: React.FC = () => {
  const { scrollToSection } = useExperience();
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Portfolio footer"
      className="relative overflow-hidden border-t border-white/10 bg-[#030303]/92 px-5 pt-20 pb-28 sm:px-10 sm:pb-24 lg:px-14"
    >
      <AnimatedMetallicPattern />
      <BackgroundPaths />

      <div className="relative z-10 mx-auto max-w-[1400px] space-y-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-label text-xs tracking-[0.22em] text-[#9B7BDF]">
              CHROME / INFINITY
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              <ShinyText>SHAHID.</ShinyText>
            </h2>
            <p className="mt-3 font-inter text-sm text-[#C4C8D0]">
              {PROFILE_DATA.primaryTagline}
            </p>
          </div>

          <MagnetButton
            onClick={() => scrollToSection('identity')}
            aria-label="Back to top"
            className="min-h-[44px] gap-2 self-start rounded-xl border border-white/20 bg-[#0A0A0C] px-5 py-3 text-xs font-medium text-white hover:border-[#9B7BDF] md:self-auto"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </MagnetButton>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
          <div>
            <p className="font-mono-label text-xs text-[#8E94A0]">QUICK NAVIGATION</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C4C8D0]">
              {NAVIGATION_ITEMS.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-white transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-label text-xs text-[#8E94A0]">VERIFIED LINKS</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C4C8D0]">
              <a
                href={`mailto:${PROFILE_DATA.contact.email}`}
                className="hover:text-white transition-colors"
              >
                Email
              </a>
              <a
                href={PROFILE_DATA.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE_DATA.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={ASSET_PATHS.resumePdf}
                download="Mohammed_Shahid_A_Resume.pdf"
                className="hover:text-white transition-colors"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="md:text-right">
            <p className="text-xs text-[#8E94A0]">
              © {currentYear} {PROFILE_DATA.fullName}. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-[#6C6C75]">
              {PROFILE_DATA.institution}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
