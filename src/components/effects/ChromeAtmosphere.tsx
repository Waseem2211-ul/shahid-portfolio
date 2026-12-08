import React, { useEffect, useRef, useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';

function useInViewport(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.01, rootMargin: '120px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return inView;
}

/* 44. Aurora — Subtle ambient violet & silver platinum glow */
export const AuroraBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(ref);
  const { effectiveReducedMotion } = useExperience();

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute -top-24 left-1/4 h-[380px] w-[520px] rounded-full blur-3xl ${
          !effectiveReducedMotion && inView ? 'animate-aurora' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(155,123,223,0.16) 0%, rgba(189,217,242,0.06) 45%, transparent 72%)',
          animation:
            !effectiveReducedMotion && inView ? 'aurora-drift 14s ease-in-out infinite' : undefined,
        }}
      />
    </div>
  );
};

/* 46. GridDistortion — Perspective architectural grid subtle warp on hover */
export const GridDistortionBackdrop: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { effectiveReducedMotion } = useExperience();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (effectiveReducedMotion || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        setOffset({ x: nx * 12, y: ny * 10 });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-25"
      aria-hidden="true"
    >
      <div
        className="h-full w-full transition-transform duration-300 ease-out"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          transform: effectiveReducedMotion
            ? undefined
            : `perspective(800px) rotateX(${offset.y * 0.25}deg) rotateY(${offset.x * 0.25}deg) translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      />
    </div>
  );
};

/* 47. LightRays — Studio conic rim rays framing Genesis & Hero */
export const LightRays: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { effectiveReducedMotion } = useExperience();
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute left-1/2 top-[-15%] h-[120%] w-[120%] -translate-x-1/2 opacity-40"
        style={{
          background:
            'conic-gradient(from 160deg at 50% 0%, transparent 0deg, rgba(189,217,242,0.1) 24deg, transparent 52deg, rgba(155,123,223,0.09) 85deg, transparent 120deg)',
          maskImage: 'radial-gradient(ellipse at 50% 0%, black 15%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 15%, transparent 72%)',
          filter: effectiveReducedMotion ? undefined : 'blur(14px)',
        }}
      />
    </div>
  );
};

/* 48. Silk — Flowing dark silk metallic sheen backdrop */
export const SilkWaveBackdrop: React.FC = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(ref);
  const { effectiveReducedMotion } = useExperience();

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-35"
      aria-hidden="true"
    >
      <div
        className={!effectiveReducedMotion && inView ? 'animate-silk' : ''}
        style={{
          position: 'absolute',
          inset: '-15%',
          background:
            'radial-gradient(65% 45% at 25% 45%, rgba(196,200,208,0.12), transparent 65%), radial-gradient(55% 45% at 78% 60%, rgba(155,123,223,0.1), transparent 70%)',
          animation:
            !effectiveReducedMotion && inView ? 'silk-wave 16s ease-in-out infinite' : undefined,
        }}
      />
    </div>
  );
};

/* 53. Hyperspeed — Brief optional light-streak pulse during Genesis -> Hero entrance */
export const HyperspeedPulse: React.FC<{ active: boolean }> = ({ active }) => {
  const { effectiveReducedMotion } = useExperience();
  if (!active || effectiveReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[55] overflow-hidden"
      aria-hidden="true"
    >
      {[12, 24, 38, 52, 66, 78, 88].map((leftPct, idx) => (
        <span
          key={leftPct}
          className="absolute bottom-0 w-[1.5px] bg-gradient-to-t from-transparent via-white/80 to-[#9B7BDF]"
          style={{
            left: `${leftPct}%`,
            height: `${32 + (idx % 3) * 18}%`,
            animation: `hyperspeed-streak 560ms cubic-bezier(0.16, 1, 0.3, 1) ${idx * 25}ms forwards`,
          }}
        />
      ))}
    </div>
  );
};

/* 54. Lightning — Restrained activation arc on Genesis crest */
export const LightningArc: React.FC<{ active: boolean }> = ({ active }) => {
  const { effectiveReducedMotion } = useExperience();
  if (!active || effectiveReducedMotion) return null;
  return (
    <svg
      viewBox="0 0 120 40"
      className="pointer-events-none absolute -top-6 left-1/2 h-8 w-28 -translate-x-1/2 opacity-80"
      aria-hidden="true"
    >
      <path
        d="M8 28 L34 16 L48 22 L72 9 L88 18 L112 10"
        fill="none"
        stroke="#BDD9F2"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </svg>
  );
};

/* 56. AnimatedMetallicPattern — Subtle vector metallic weave in Archive & Footer */
export const AnimatedMetallicPattern: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    className={`pointer-events-none absolute inset-0 h-full w-full opacity-[0.07] ${className}`}
    aria-hidden="true"
  >
    <defs>
      <pattern id="chrome-weave" width="44" height="44" patternUnits="userSpaceOnUse">
        <path
          d="M0 22 Q 11 10 22 22 T 44 22"
          fill="none"
          stroke="#C4C8D0"
          strokeWidth="0.8"
        />
        <path
          d="M0 44 Q 11 32 22 44 T 44 44"
          fill="none"
          stroke="#9B7BDF"
          strokeWidth="0.6"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#chrome-weave)" />
  </svg>
);

/* 62. OrbitImages — Orbital engineering tools cluster for Capabilities */
export const OrbitToolsRing: React.FC<{
  items: Array<{ name: string; icon: React.ReactNode }>;
}> = ({ items }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInViewport(ref);
  const { effectiveReducedMotion } = useExperience();
  const displayItems = items.slice(0, 6);

  return (
    <div
      ref={ref}
      className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[310px] sm:w-[310px]"
      aria-label="Orbital engineering tools visualization"
    >
      <div className="absolute inset-4 rounded-full border border-white/10" aria-hidden="true" />
      <div className="absolute inset-12 rounded-full border border-[#9B7BDF]/25" aria-hidden="true" />
      <div className="z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/20 bg-[#0A0A0C] text-center shadow-xl">
        <span className="font-mono-label text-[10px] text-[#9B7BDF]">CORE</span>
        <span className="font-display text-xs font-semibold text-white">ECE + AI</span>
      </div>

      <div
        className={`absolute inset-0 ${!effectiveReducedMotion && inView ? 'animate-orbit' : ''}`}
        style={{
          animation:
            !effectiveReducedMotion && inView ? 'orbit-spin 28s linear infinite' : undefined,
        }}
      >
        {displayItems.map((item, idx) => {
          const angle = (idx / displayItems.length) * Math.PI * 2;
          const radiusPct = 43;
          const x = 50 + Math.cos(angle) * radiusPct;
          const y = 50 + Math.sin(angle) * radiusPct;
          return (
            <div
              key={item.name}
              title={item.name}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#0E0E12] text-sm text-[#E5E7EB] shadow-lg"
                style={{
                  animation:
                    !effectiveReducedMotion && inView
                      ? 'orbit-counter-spin 28s linear infinite'
                      : undefined,
                }}
              >
                {item.icon}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
