import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Briefcase,
  Command,
  Menu,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { NAVIGATION_ITEMS, PROFILE_DATA } from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';
import { GlassSurface } from '../react-bits/GlassSurface';
import { AnimatedTooltip } from '../ui/InteractiveCards';

/* 36. ChromeScrollProgress */
export const ChromeScrollProgress: React.FC = () => {
  const { scrollProgressPct, introCompleted, experienceMode } = useExperience();
  if (!introCompleted || experienceMode === 'recruiter') return null;

  return (
    <div
      className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-white/5 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#C4C8D0] via-white to-[#9B7BDF] transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgressPct}%` }}
      />
    </div>
  );
};

/* Floating Brand Top Bar (Strict 3-zone contract: Wordmark — 4 links — Primary CTA) */
export const TopBrandBar: React.FC = () => {
  const {
    introCompleted,
    experienceMode,
    activeSection,
    scrollToSection,
  } = useExperience();

  if (!introCompleted || experienceMode === 'recruiter') return null;

  const topLinks = [
    { id: 'about' as const, label: 'About' },
    { id: 'capabilities' as const, label: 'Capabilities' },
    { id: 'selected-works' as const, label: 'Works' },
    { id: 'credentials' as const, label: 'Credentials' },
  ];

  return (
    <header className="fixed left-0 right-0 top-3 z-40 px-4 sm:px-8 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <GlassSurface borderRadius={22} className="px-5 py-3">
          <div className="flex items-center justify-between gap-8">
            <a
              href="#identity"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('identity');
              }}
              className="font-display text-sm font-semibold tracking-[0.14em] text-white whitespace-nowrap shrink-0"
            >
              {PROFILE_DATA.brand}
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7"
            >
              {topLinks.map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className={`text-sm transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-white underline decoration-[#9B7BDF] underline-offset-4'
                        : 'text-[#C4C8D0] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('connection')}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#9B7BDF] hover:bg-white/15 whitespace-nowrap shrink-0"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </GlassSurface>
      </div>
    </header>
  );
};

/* 32. BubbleMenu (Mobile Navigation) */
export const BubbleMenu: React.FC = () => {
  const { introCompleted, experienceMode, activeSection, scrollToSection } = useExperience();
  const [open, setOpen] = useState(false);

  if (!introCompleted || experienceMode === 'recruiter') return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 lg:hidden">
      {open && (
        <div
          role="dialog"
          aria-label="Mobile section navigation"
          className="mb-3 w-64 rounded-2xl border border-white/15 bg-[#0A0A0C]/95 p-3 shadow-2xl"
        >
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 px-2">
            <span className="font-mono-label text-xs text-[#C4C8D0]">Sections</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close mobile menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#C4C8D0] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-1 max-h-72 overflow-y-auto">
            {NAVIGATION_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    scrollToSection(item.id);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                    active
                      ? 'bg-[#9B7BDF]/20 text-white'
                      : 'text-[#C4C8D0] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono-label text-[11px] text-[#8E94A0]">
                    {item.index}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0C]/95 text-white shadow-xl transition-transform hover:scale-105"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );
};

/* 38. FloatingActionDock (Recruiter Switch, Command Palette, Experience Control Center, Sound, Back to Top) */
export const FloatingActionDock: React.FC = () => {
  const {
    introCompleted,
    experienceMode,
    setExperienceMode,
    setCommandPaletteOpen,
    setGraphicsPanelOpen,
    graphics,
    toggleSound,
    scrollToSection,
    scrollProgressPct,
  } = useExperience();

  if (!introCompleted || experienceMode === 'recruiter') return null;

  return (
    <div
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-2xl border border-white/15 bg-[#0A0A0C]/92 p-1.5 shadow-2xl"
      role="toolbar"
      aria-label="Portfolio utility controls"
    >
      <AnimatedTooltip label="Command Palette (Ctrl+K)">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          aria-label="Open command palette (Ctrl+K)"
          className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-[#E5E7EB] transition-colors hover:bg-white/10 hover:text-white"
        >
          <Command className="h-3.5 w-3.5 text-[#9B7BDF]" aria-hidden="true" />
          <span className="hidden sm:inline">Navigate</span>
        </button>
      </AnimatedTooltip>

      <AnimatedTooltip label="Experience Control Center">
        <button
          type="button"
          onClick={() => setGraphicsPanelOpen(true)}
          aria-label="Open graphics and experience controls"
          className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-[#E5E7EB] transition-colors hover:bg-white/10 hover:text-white"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#C4C8D0]" aria-hidden="true" />
          <span className="hidden sm:inline capitalize">{graphics.quality}</span>
        </button>
      </AnimatedTooltip>

      <AnimatedTooltip label="Switch to Recruiter Mode">
        <button
          type="button"
          onClick={() => setExperienceMode('recruiter')}
          aria-label="Switch to structured Recruiter Mode"
          className="flex h-11 items-center gap-1.5 rounded-xl px-3 text-xs font-medium text-[#E5E7EB] transition-colors hover:bg-white/10 hover:text-white"
        >
          <Briefcase className="h-3.5 w-3.5 text-[#BDD9F2]" aria-hidden="true" />
          <span className="hidden md:inline">Recruiter</span>
        </button>
      </AnimatedTooltip>

      <AnimatedTooltip label={graphics.soundEnabled ? 'Mute Ambient Audio' : 'Enable Ambient Audio'}>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={graphics.soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
          aria-pressed={graphics.soundEnabled}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#C4C8D0] transition-colors hover:bg-white/10 hover:text-white"
        >
          {graphics.soundEnabled ? (
            <Volume2 className="h-4 w-4 text-[#9B7BDF]" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>
      </AnimatedTooltip>

      {scrollProgressPct > 12 && (
        <AnimatedTooltip label="Back to Top">
          <button
            type="button"
            onClick={() => scrollToSection('identity')}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#C4C8D0] transition-colors hover:bg-white/10 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </AnimatedTooltip>
      )}
    </div>
  );
};

/* 31. TargetCursor (Desktop hover reticle, disabled on touch, Recruiter Mode & Minimal) */
export const TargetCursor: React.FC = () => {
  const { graphics, effectiveReducedMotion, experienceMode } = useExperience();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });

  useEffect(() => {
    if (
      effectiveReducedMotion ||
      experienceMode === 'recruiter' ||
      graphics.quality === 'minimal' ||
      (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches)
    ) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [effectiveReducedMotion, experienceMode, graphics.quality]);

  if (
    !pos.visible ||
    effectiveReducedMotion ||
    experienceMode === 'recruiter' ||
    graphics.quality === 'minimal'
  ) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C4C8D0]/45 transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
      }}
      aria-hidden="true"
    >
      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B7BDF]" />
    </div>
  );
};

export { Sparkles };
