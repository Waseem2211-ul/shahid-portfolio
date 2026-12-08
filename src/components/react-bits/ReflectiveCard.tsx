import React, { useState } from 'react';
import { ASSET_PATHS, PROFILE_DATA } from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';
import { SafeImage } from '../ui/SafeImage';

/**
 * ReflectiveCard — Inspired by React Bits ReflectiveCard.
 * Shahid's metallic digital identity card (webcam=false, metalness=1, tilt=12, radius=24).
 */
export const ReflectiveCard: React.FC = () => {
  const { prefersReducedMotion, graphics } = useExperience();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const disableTilt = prefersReducedMotion || graphics.quality === 'minimal';

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableTilt || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      className="perspective-[1000px] w-full max-w-[400px]"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div
        className="relative overflow-hidden border border-white/20 bg-[#0D0D11] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
        style={{
          borderRadius: '24px',
          transform: disableTilt
            ? undefined
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Brushed chrome metallic sheen + interactive glare */}
        <div
          className="pointer-events-none absolute inset-0 opacity-75"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22) 0%, rgba(196,200,208,0.06) 35%, rgba(10,10,12,0.85) 75%)`,
          }}
          aria-hidden="true"
        />

        {/* Subtle metallic micro-grain horizontal brushed lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-5">
          {/* Header row: Monogram + Identity */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-gradient-to-br from-[#2B2B33] to-[#0A0A0C] font-display text-sm font-bold tracking-wider text-white">
                {PROFILE_DATA.monogram}
              </div>
              <div>
                <p className="font-mono-label text-[11px] text-[#9B7BDF]">
                  CHROME IDENTITY
                </p>
                <p className="text-xs text-[#C4C8D0]">B.E. ECE · 2024–2027</p>
              </div>
            </div>
            <span className="font-mono-label text-[11px] text-[#8E94A0]">
              ECE STUDENT
            </span>
          </div>

          {/* Portrait frame (Real supplied photo, grayscale chrome grading on hover-free crisp framing) */}
          <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#050507]">
            <SafeImage
              src={ASSET_PATHS.portrait}
              fallbackSrc={ASSET_PATHS.portraitFallback}
              alt="Portrait of Mohammed Shahid A, Electronics and Communication Engineering Student"
              fallbackLabel="Portrait of Mohammed Shahid A"
              loading="eager"
              className="h-full w-full object-cover object-top grayscale-[35%] contrast-[1.06] transition-all duration-500 hover:grayscale-0"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-transparent opacity-80"
              aria-hidden="true"
            />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {PROFILE_DATA.fullName}
                </h3>
                <p className="text-xs text-[#C4C8D0]">
                  {PROFILE_DATA.title}
                </p>
              </div>
            </div>
          </div>

          {/* Verified credentials footer */}
          <div className="flex items-center justify-between text-xs text-[#C4C8D0] pt-1">
            <span>C. Abdul Hakeem College</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-label text-[#BDD9F2]">Tamil Nadu</span>
          </div>
        </div>
      </div>
    </div>
  );
};
