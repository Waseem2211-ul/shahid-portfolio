import React, { useId } from 'react';
import { useExperience } from '../../context/ExperienceContext';

interface GlassSurfaceProps {
  children: React.ReactNode;
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: number;
  opacity?: number;
  blur?: number;
  distortionScale?: number;
}

/**
 * GlassSurface — Inspired by React Bits GlassSurface.
 * Uses SVG chromatic displacement where supported on GPU + clean obsidian glass fallback.
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  children,
  className = '',
  width,
  height,
  borderRadius = 24,
  opacity = 0.86,
  blur = 11,
  distortionScale = -180,
}) => {
  const filterId = useId().replace(/:/g, '');
  const { isSoftwareGl, graphics } = useExperience();
  const useLightweight = isSoftwareGl || graphics.quality === 'minimal' || graphics.quality === 'performance';

  return (
    <div
      className={`relative overflow-hidden border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)] ${className}`}
      style={{
        width,
        height,
        borderRadius: `${borderRadius}px`,
        backgroundColor: `rgba(10, 10, 14, ${useLightweight ? Math.max(0.84, opacity) : 0.62})`,
        backdropFilter: useLightweight ? undefined : `blur(${blur}px) saturate(1.15)`,
        WebkitBackdropFilter: useLightweight ? undefined : `blur(${blur}px) saturate(1.15)`,
      }}
    >
      {!useLightweight && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={`glass-${filterId}`}>
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={Math.abs(distortionScale) * 0.04}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: `${borderRadius}px`,
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(196,200,208,0.02) 45%, rgba(155,123,223,0.05) 100%)',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
};
