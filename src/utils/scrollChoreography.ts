import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useExperience } from '../context/ExperienceContext';

let registered = false;
function ensureRegistered() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

let assetRefreshBound = false;
function bindAssetRefresh() {
  if (assetRefreshBound || typeof window === 'undefined') return;
  assetRefreshBound = true;
  window.addEventListener('portfolio-asset-layout', () => {
    ensureRegistered();
    ScrollTrigger.refresh();
  });
}

/**
 * Coordinates GSAP ScrollTrigger staggered entrances and subtle vertical parallax
 * without scroll-jacking native scrolling or hiding async-loaded images.
 */
export function useSectionChoreography(
  sectionRef: React.RefObject<HTMLElement | null>,
  opts?: { yOffset?: number; stagger?: number; scrubParallax?: boolean; immediate?: boolean }
) {
  const { effectiveReducedMotion, graphics, introCompleted } = useExperience();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !introCompleted || effectiveReducedMotion) {
      return;
    }

    ensureRegistered();
    bindAssetRefresh();

    const yOffset = (opts?.yOffset ?? 22) * (0.35 + graphics.animationIntensity * 0.65);
    const staggerAmount = opts?.stagger ?? 0.06;

    const ctx = gsap.context(() => {
      const targets = el.querySelectorAll('[data-choreo-item]');
      if (targets.length > 0) {
        if (opts?.immediate) {
          gsap.fromTo(
            targets,
            { y: Math.min(14, yOffset) },
            {
              y: 0,
              duration: 0.48,
              stagger: staggerAmount,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );
        } else {
          gsap.fromTo(
            targets,
            { y: yOffset, opacity: 0.85 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              stagger: staggerAmount,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'bottom top',
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }

      if (opts?.scrubParallax) {
        const parallaxLayers = el.querySelectorAll('[data-parallax-layer]');
        parallaxLayers.forEach((layer) => {
          const speed = Number((layer as HTMLElement).dataset.parallaxSpeed ?? '18');
          gsap.fromTo(
            layer,
            { y: speed },
            {
              y: -speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [
    sectionRef,
    effectiveReducedMotion,
    graphics.animationIntensity,
    introCompleted,
    opts?.yOffset,
    opts?.stagger,
    opts?.scrubParallax,
    opts?.immediate,
  ]);
}

export function refreshScrollChoreography() {
  if (typeof window === 'undefined') return;
  ensureRegistered();
  ScrollTrigger.refresh();
}
