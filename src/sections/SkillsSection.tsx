import React, { useMemo, useRef, useState } from 'react';
import {
  SiPython,
  SiGit,
  SiGithub,
  SiLinux,
  SiArduino,
  SiGooglecolab,
} from 'react-icons/si';
import { Cloud, Cpu, Database, FileSpreadsheet, Sparkles, Terminal } from 'lucide-react';
import { SKILLS_DATA, TOOLS_LIST } from '../data/portfolioData';
import {
  filterSkillsByCategory,
  getAllSkillCategories,
} from '../utils/portfolioLogic';
import { LogoLoop, type LogoLoopItem } from '../components/react-bits/LogoLoop';
import {
  AnimatedHolographicCard,
  SpotlightCard,
} from '../components/ui/InteractiveCards';
import { DecryptedText } from '../components/animations/TypographyEffects';
import {
  GridDistortionBackdrop,
  OrbitToolsRing,
} from '../components/effects/ChromeAtmosphere';
import { useSectionChoreography } from '../utils/scrollChoreography';

const TOOL_ICON_MAP: Record<string, React.ReactNode> = {
  Python: <SiPython />,
  'OpenAI API': <Sparkles className="h-5 w-5" />,
  'Oracle Cloud': <Cloud className="h-5 w-5" />,
  'Arduino IDE': <SiArduino />,
  Proteus: <Cpu className="h-5 w-5" />,
  'Google Colab': <SiGooglecolab />,
  'VS Code': <Terminal className="h-5 w-5" />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  Linux: <SiLinux />,
  SQL: <Database className="h-5 w-5" />,
  'MS Office': <FileSpreadsheet className="h-5 w-5" />,
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const categories = useMemo(() => getAllSkillCategories(), []);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useSectionChoreography(sectionRef, { yOffset: 24, stagger: 0.06 });

  const filteredSkills = useMemo(
    () => filterSkillsByCategory(SKILLS_DATA, selectedCategory),
    [selectedCategory]
  );

  const loopItems: LogoLoopItem[] = useMemo(
    () =>
      TOOLS_LIST.map((tool) => ({
        name: tool.name,
        category: tool.category,
        icon: TOOL_ICON_MAP[tool.name] ?? <Cpu className="h-5 w-5" />,
      })),
    []
  );

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      aria-label="Technical skills and capabilities"
      className="relative overflow-hidden px-5 py-24 sm:px-10 lg:px-14"
    >
      <GridDistortionBackdrop />

      <div className="relative z-10 mx-auto max-w-[1400px] space-y-10">
        <div
          data-choreo-item
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="font-mono-label text-xs tracking-[0.2em] text-[#9B7BDF]">
              03 · <DecryptedText text="CAPABILITIES" />
            </p>
            <h2 className="mt-3 font-display type-section-heading font-bold text-white text-balance">
              Technical Disciplines &amp; Verified Platforms
            </h2>
          </div>
          <p className="font-inter max-w-md rounded-xl border border-white/10 bg-[#030303]/65 px-4 py-2.5 text-sm text-[#D1D5DB] backdrop-blur-[2px]">
            Every listed competency reflects verified coursework, industry internships, and implemented engineering builds.
          </p>
        </div>

        {/* Interactive Skill Filter */}
        <div
          data-choreo-item
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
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
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#030303]'
                    : 'border border-white/15 bg-[#0A0A0C]/90 text-[#C4C8D0] hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Magic Bento + Orbital Tool Cluster */}
        <div data-choreo-item className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
          <div className="xl:col-span-9 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill, idx) => {
              const spanClass =
                selectedCategory === 'All' && (idx === 0 || idx === 3)
                  ? 'lg:col-span-2'
                  : '';
              const CardWrapper = idx === 0 ? AnimatedHolographicCard : SpotlightCard;
              return (
                <CardWrapper key={skill.id} className={`p-6 ${spanClass}`}>
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                        {skill.category}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-white">
                        {skill.name}
                      </h3>
                      <p className="mt-2 font-inter text-sm leading-relaxed text-[#C4C8D0]">
                        {skill.summary}
                      </p>
                    </div>
                    <div className="border-t border-white/10 pt-3 font-inter text-xs text-[#8E94A0]">
                      Verified via {skill.verifiedSource}
                    </div>
                  </div>
                </CardWrapper>
              );
            })}
          </div>

          <div className="xl:col-span-3 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0A0A0C]/90 p-5">
            <OrbitToolsRing items={loopItems} />
            <p className="mt-3 text-center font-mono-label text-[11px] text-[#8E94A0]">
              ORBITAL ENGINEERING STACK
            </p>
          </div>
        </div>

        {/* Mandatory LogoLoop Component */}
        <div data-choreo-item className="pt-2">
          <p className="mb-3 font-mono-label text-xs text-[#8E94A0]">
            TOOLS &amp; ENGINEERING PLATFORMS
          </p>
          <LogoLoop items={loopItems} speed={60} />
        </div>
      </div>
    </section>
  );
};
