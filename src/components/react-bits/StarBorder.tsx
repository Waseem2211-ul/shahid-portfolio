import React, { useState } from 'react';

interface StarBorderProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  as?: 'button' | 'a';
  href?: string;
  download?: string | boolean;
  target?: string;
  rel?: string;
  variant?: 'silver' | 'white' | 'violet';
  duration?: number;
  radius?: number;
  children: React.ReactNode;
}

/**
 * StarBorder — Inspired by React Bits StarBorder.
 * Clockwise rotating metallic light trail around primary CTAs with click pulse feedback.
 */
export const StarBorder: React.FC<StarBorderProps> = ({
  as = 'button',
  href,
  download,
  target,
  rel,
  variant = 'silver',
  duration = 4,
  radius = 12,
  className = '',
  children,
  onClick,
  ...rest
}) => {
  const [pulsing, setPulsing] = useState(false);

  const trailColor =
    variant === 'violet'
      ? '#9B7BDF'
      : variant === 'white'
      ? '#FFFFFF'
      : '#C4C8D0';

  const handleTrigger = (e: React.MouseEvent<HTMLElement>) => {
    setPulsing(true);
    window.setTimeout(() => setPulsing(false), 320);
    if (onClick) {
      (onClick as React.MouseEventHandler<HTMLElement>)(e);
    }
  };

  const innerContent = (
    <>
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 h-[260%] w-[260%] opacity-85 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${trailColor} 310deg, #ffffff 355deg, transparent 360deg)`,
          animation: `star-border-spin ${duration}s linear infinite`,
        }}
        aria-hidden="true"
      />
      <span
        className="relative z-10 flex h-full w-full items-center justify-center gap-2 whitespace-nowrap bg-[#0A0A0C] px-6 py-3 text-sm font-medium text-[#E5E7EB] transition-colors duration-200 group-hover:bg-[#141418] group-hover:text-white"
        style={{ borderRadius: `${Math.max(4, radius - 1)}px` }}
      >
        {children}
      </span>
    </>
  );

  const sharedClass = `group relative inline-flex overflow-hidden p-[1px] transition-transform duration-150 ${
    pulsing ? 'scale-[0.97]' : 'hover:scale-[1.015]'
  } focus-visible:outline-2 focus-visible:outline-[#9B7BDF] ${className}`;

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={handleTrigger}
        className={sharedClass}
        style={{ borderRadius: `${radius}px` }}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={rest.type ?? 'button'}
      onClick={handleTrigger}
      className={sharedClass}
      style={{ borderRadius: `${radius}px` }}
      {...rest}
    >
      {innerContent}
    </button>
  );
};
