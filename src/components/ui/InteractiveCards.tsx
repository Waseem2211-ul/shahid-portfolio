import React, { useState } from 'react';
import { useExperience } from '../../context/ExperienceContext';

/* 24. SpotlightCard */
export const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });
  const { effectiveReducedMotion } = useExperience();

  return (
    <div
      onPointerMove={(e) => {
        if (effectiveReducedMotion || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] transition-colors duration-200 hover:border-white/25 ${className}`}
    >
      {pos.active && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, rgba(155, 123, 223, 0.14), transparent 70%)`,
          }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

/* 25. TiltedCard */
export const TiltedCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const { effectiveReducedMotion } = useExperience();
  const [rot, setRot] = useState({ x: 0, y: 0 });

  return (
    <div
      onPointerMove={(e) => {
        if (effectiveReducedMotion || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const py = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        setRot({ x: -py * 7, y: px * 7 });
      }}
      onPointerLeave={() => setRot({ x: 0, y: 0 })}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        transform: effectiveReducedMotion
          ? undefined
          : `perspective(900px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
      }}
    >
      {children}
    </div>
  );
};

/* 21. ElectricBorder */
export const ElectricBorder: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div
    className={`relative rounded-2xl p-[1px] bg-gradient-to-br from-white/25 via-[#9B7BDF]/35 to-white/10 ${className}`}
  >
    <div className="h-full w-full rounded-[15px] bg-[#0A0A0C]">{children}</div>
  </div>
);

/* 22. PixelTransition — Staggered metallic tile transition between states */
export const PixelTransition: React.FC<{
  activeKey: string;
  children: React.ReactNode;
  className?: string;
}> = ({ activeKey, children, className = '' }) => {
  const { effectiveReducedMotion } = useExperience();
  return (
    <div
      key={activeKey}
      className={`relative ${effectiveReducedMotion ? '' : 'animate-[fade-in_280ms_ease-out]'} ${className}`}
    >
      {children}
    </div>
  );
};

/* 23. GlareHover */
export const GlareHover: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const { effectiveReducedMotion } = useExperience();
  const [glare, setGlare] = useState({ x: 50, y: 50, show: false });
  return (
    <div
      onPointerMove={(e) => {
        if (effectiveReducedMotion || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        setGlare({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
          show: true,
        });
      }}
      onPointerLeave={() => setGlare((g) => ({ ...g, show: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glare.show ? 1 : 0,
          background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.12), transparent 65%)`,
        }}
        aria-hidden="true"
      />
    </div>
  );
};

/* 27. BounceCards — Interactive fanned deck selector for Selected Works */
export const BounceCards: React.FC<{
  items: Array<{ id: string; number: string; title: string; category: string }>;
  activeId?: string;
  onSelect: (id: string) => void;
}> = ({ items, activeId, onSelect }) => {
  const { effectiveReducedMotion } = useExperience();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3 md:flex-nowrap md:justify-start"
      aria-label="Project exhibition quick selector"
    >
      {items.map((item, idx) => {
        const isHovered = hovered === idx;
        const isActive = activeId === item.id;
        const restRot = effectiveReducedMotion ? 0 : (idx - (items.length - 1) / 2) * 3.5;
        const shiftY = isHovered && !effectiveReducedMotion ? -8 : 0;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
            style={{
              transform: `rotate(${isHovered ? 0 : restRot}deg) translateY(${shiftY}px)`,
            }}
            className={`group flex min-w-[200px] flex-1 flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
              isActive
                ? 'border-[#9B7BDF] bg-[#14121C] shadow-[0_12px_36px_rgba(155,123,223,0.2)]'
                : 'border-white/15 bg-[#0A0A0C]/95 hover:border-white/35'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-mono-label text-[#9B7BDF]">
              <span>EXHIBIT {item.number}</span>
              <span className="text-[#8E94A0]">{item.category}</span>
            </div>
            <p className="mt-2 font-display text-sm font-semibold text-white group-hover:text-[#BDD9F2]">
              {item.title}
            </p>
          </button>
        );
      })}
    </div>
  );
};

/* 28. ChromaGrid — Monochrome grid highlighting the active exhibition card while muting peers */
export const ChromaGrid: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`group/chroma grid ${className}`}>{children}</div>
);

/* 30. AnimatedHolographicCard — Subtle iridescent platinum foil surface */
export const AnimatedHolographicCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const { effectiveReducedMotion } = useExperience();
  const [holo, setHolo] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onPointerMove={(e) => {
        if (effectiveReducedMotion || e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        setHolo({
          x: ((e.clientX - r.left) / Math.max(1, r.width)) * 100,
          y: ((e.clientY - r.top) / Math.max(1, r.height)) * 100,
          active: true,
        });
      }}
      onPointerLeave={() => setHolo((h) => ({ ...h, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#0A0A0C] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: holo.active ? 0.24 : 0.08,
          background: `linear-gradient(125deg, transparent 15%, rgba(189,217,242,0.28) ${holo.x - 10}%, rgba(155,123,223,0.34) ${holo.x}%, transparent 85%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

/* 35. AnimatedTooltip */
export const AnimatedTooltip: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => (
  <div className="group/tip relative inline-flex">
    {children}
    <span
      role="tooltip"
      className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#0E0E13] px-2.5 py-1 text-[11px] font-medium text-[#E5E7EB] opacity-0 shadow-xl transition-all duration-150 group-hover/tip:opacity-100 group-focus-within/tip:opacity-100 lg:block"
    >
      {label}
    </span>
  </div>
);

/* 33. MagnetButton */
export const MagnetButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button' | 'a';
    href?: string;
    target?: string;
    rel?: string;
    download?: string | boolean;
  }
> = ({
  as = 'button',
  href,
  target,
  rel,
  download,
  children,
  className = '',
  ...rest
}) => {
  const { effectiveReducedMotion } = useExperience();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (effectiveReducedMotion || e.pointerType === 'touch') return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const style: React.CSSProperties = {
    transform: effectiveReducedMotion
      ? undefined
      : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={style}
        className={`inline-flex items-center justify-center transition-transform duration-150 ease-out ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={style}
      className={`inline-flex items-center justify-center transition-transform duration-150 ease-out ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

/* 43. BackgroundPaths (Footer Motion) */
export const BackgroundPaths: React.FC = () => (
  <svg
    className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
    viewBox="0 0 1440 420"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    {[0, 1, 2, 3, 4].map((idx) => (
      <path
        key={idx}
        d={`M-80 ${340 - idx * 38} C 320 ${220 + idx * 24}, 680 ${390 - idx * 28}, 1520 ${180 + idx * 32}`}
        stroke={idx % 2 === 0 ? '#C4C8D0' : '#9B7BDF'}
        strokeOpacity={0.22 - idx * 0.03}
        strokeWidth={1.1}
      />
    ))}
  </svg>
);

/* 52. DotGrid (Contact backdrop) */
export const DotGridField: React.FC = () => (
  <div
    className="pointer-events-none absolute inset-0 opacity-25"
    style={{
      backgroundImage: 'radial-gradient(rgba(196, 200, 208, 0.25) 1px, transparent 1px)',
      backgroundSize: '28px 28px',
    }}
    aria-hidden="true"
  />
);
