import React, { useEffect, useRef, useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';

export interface LogoLoopItem {
  name: string;
  category: string;
  icon: React.ReactNode;
}

interface LogoLoopProps {
  items: LogoLoopItem[];
  speed?: number; // px/sec approx
  className?: string;
}

/**
 * LogoLoop — Inspired by React Bits LogoLoop.
 * Pauses off-screen via IntersectionObserver and pauses on hover.
 */
export const LogoLoop: React.FC<LogoLoopProps> = ({
  items,
  speed = 60,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);
  const { prefersReducedMotion, graphics } = useExperience();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const disableAnimation = prefersReducedMotion || graphics.quality === 'minimal';
  const durationSeconds = Math.max(14, Math.round((items.length * 180) / Math.max(20, speed)));

  if (disableAnimation) {
    return (
      <div
        ref={containerRef}
        className={`flex flex-wrap items-center justify-center gap-6 py-4 ${className}`}
      >
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0A0A0C] px-4 py-2.5 text-[#E5E7EB]"
          >
            <span className="text-xl text-[#C4C8D0]">{item.icon}</span>
            <span className="text-sm font-medium whitespace-nowrap">{item.name}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden py-4 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Verified tools and technologies marquee"
    >
      {/* Edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#030303] to-transparent md:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#030303] to-transparent md:w-28"
        aria-hidden="true"
      />

      <div
        className="flex w-max items-center"
        style={{
          animation: `logoloop-scroll-left ${durationSeconds}s linear infinite`,
          animationPlayState: inView && !paused ? 'running' : 'paused',
        }}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex shrink-0 items-center gap-8 pr-8 md:gap-14 md:pr-14"
            aria-hidden={dup === 1}
          >
            {items.map((item) => (
              <div
                key={`${dup}-${item.name}`}
                className="group flex h-12 items-center gap-3.5 rounded-xl border border-white/10 bg-[#0A0A0C]/90 px-5 transition-transform duration-200 hover:scale-105 hover:border-[#9B7BDF]/50 md:h-14"
              >
                <span className="text-2xl text-[#C4C8D0] transition-colors group-hover:text-white md:text-3xl">
                  {item.icon}
                </span>
                <div className="flex flex-col">
                  <span className="text-sm font-medium tracking-tight text-[#E5E7EB] whitespace-nowrap">
                    {item.name}
                  </span>
                  <span className="font-mono-label text-[11px] text-[#8E94A0] whitespace-nowrap">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
