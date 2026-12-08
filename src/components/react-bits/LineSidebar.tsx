import React, { useRef, useState } from 'react';
import { NAVIGATION_ITEMS, type SectionId } from '../../data/portfolioData';
import { useExperience } from '../../context/ExperienceContext';

/**
 * LineSidebar — Inspired by React Bits LineSidebar.
 * Fixed right-centre desktop navigation with proximity magnetic tick marks,
 * index numbers, active violet accent (#9B7BDF), and smooth section jumping.
 */
export const LineSidebar: React.FC = () => {
  const { activeSection, scrollToSection, introCompleted, prefersReducedMotion } =
    useExperience();
  const [mouseY, setMouseY] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<SectionId | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  if (!introCompleted) return null;

  const proximityRadius = 100;
  const maxShift = 22;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    setMouseY(e.clientY);
  };

  return (
    <nav
      aria-label="Section navigation sidebar"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setMouseY(null);
        setHoveredId(null);
      }}
      className="fixed right-3 xl:right-4 top-1/2 z-40 hidden -translate-y-1/2 lg:flex flex-col items-end gap-3 select-none rounded-2xl bg-[#030303]/55 px-2.5 py-3 backdrop-blur-sm border border-white/5"
    >
      {NAVIGATION_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        const isHovered = hoveredId === item.id;

        let proximity = 0;
        const el = itemRefs.current[item.id];
        if (mouseY !== null && el && !prefersReducedMotion) {
          const rect = el.getBoundingClientRect();
          const centerY = rect.top + rect.height / 2;
          const dist = Math.abs(mouseY - centerY);
          if (dist < proximityRadius) {
            const norm = 1 - dist / proximityRadius;
            proximity = norm * norm * (3 - 2 * norm);
          }
        }

        const shiftX = -proximity * 12;
        const tickWidth = isActive ? 32 : 12 + Math.round(proximity * 18);

        return (
          <button
            key={item.id}
            ref={(node) => {
              itemRefs.current[item.id] = node;
            }}
            type="button"
            onClick={() => scrollToSection(item.id)}
            onMouseEnter={() => setHoveredId(item.id)}
            aria-current={isActive ? 'location' : undefined}
            aria-label={`${item.index} ${item.label}`}
            className="group flex items-center gap-2.5 py-0.5 text-right transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-[#9B7BDF]"
            style={{
              transform: `translate3d(${shiftX}px, 0, 0)`,
            }}
          >
            <span
              className={`font-mono-label text-[11px] tracking-wider transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'opacity-100 text-white font-medium'
                  : isHovered || proximity > 0.25
                  ? 'opacity-95 text-[#E5E7EB]'
                  : 'opacity-55 text-[#C4C8D0]'
              }`}
            >
              <span className={isActive ? 'text-[#9B7BDF]' : 'text-[#8E94A0]'}>
                {item.index}
              </span>{' '}
              <span className="hidden 2xl:inline">{item.label}</span>
            </span>

            <span
              className="block h-[2px] rounded-full transition-all duration-200"
              style={{
                width: `${tickWidth}px`,
                backgroundColor: isActive
                  ? '#9B7BDF'
                  : isHovered
                  ? '#FFFFFF'
                  : '#6C6C6C',
              }}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </nav>
  );
};
