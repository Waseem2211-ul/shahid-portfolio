import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { useExperience } from '../../context/ExperienceContext';

/* 07. DecryptedText */
export const DecryptedText: React.FC<{
  text: string;
  className?: string;
  speed?: number;
}> = ({ text, className = '', speed = 20 }) => {
  const { effectiveReducedMotion, graphics } = useExperience();
  const [display, setDisplay] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal') {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const totalFrames = Math.min(12, Math.max(6, Math.ceil(text.length * 0.7)));
    const id = window.setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealCount) return ch;
          return chars[(idx + frame * 3) % chars.length];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed, effectiveReducedMotion, graphics.quality]);

  return (
    <span className={className} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
};

/* 08. SplitText (powered by Anime.js) */
export const SplitText: React.FC<{
  text: string;
  className?: string;
  delay?: number;
}> = ({ text, className = '', delay = 0 }) => {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const { effectiveReducedMotion, graphics } = useExperience();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || effectiveReducedMotion || graphics.quality === 'minimal') return;
    const letters = el.querySelectorAll('[data-split-char]');
    if (letters.length === 0) return;

    const anim = animate(letters, {
      opacity: [0.15, 1],
      translateY: [18, 0],
      duration: 650,
      delay: stagger(28, { start: delay }),
      ease: 'outExpo',
    });
    return () => {
      anim.pause();
    };
  }, [text, delay, effectiveReducedMotion, graphics.quality]);

  return (
    <span ref={rootRef} className={`inline-block ${className}`} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split('').map((ch, idx) => (
          <span
            key={`${ch}-${idx}`}
            data-split-char
            className="inline-block will-change-transform"
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
};

/* 09. RotatingText */
export const RotatingText: React.FC<{
  words: string[];
  intervalMs?: number;
  className?: string;
}> = ({ words, intervalMs = 2600, className = '' }) => {
  const { effectiveReducedMotion, graphics } = useExperience();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal' || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [words, intervalMs, effectiveReducedMotion, graphics.quality]);

  return (
    <span
      key={words[index]}
      className={`inline-block transition-all duration-300 ${className}`}
    >
      {words[index]}
    </span>
  );
};

/* 10. ScrollReveal & 77. AnimatedContent */
export const ScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const { effectiveReducedMotion, graphics } = useExperience();
  const [visible, setVisible] = useState(
    () => effectiveReducedMotion || graphics.quality === 'minimal'
  );

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal') {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: '80px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [effectiveReducedMotion, graphics.quality]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

/* 11. ShinyText */
export const ShinyText: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <span className={`chrome-shiny-text ${className}`}>{children}</span>
);

/* 12. CountUp */
export const CountUp: React.FC<{
  target: number;
  suffix?: string;
  className?: string;
}> = ({ target, suffix = '', className = '' }) => {
  const { effectiveReducedMotion, graphics } = useExperience();
  const [val, setVal] = useState(
    effectiveReducedMotion || graphics.quality === 'minimal' ? target : 0
  );
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal') {
      setVal(target);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVal(target);
      return;
    }
    let raf = 0;
    let started = false;
    const runAnimation = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const duration = 680;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setVal(Math.round(eased * target));
        if (t < 1) raf = window.requestAnimationFrame(step);
      };
      raf = window.requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        runAnimation();
      },
      { threshold: 0.01, rootMargin: '140px' }
    );
    obs.observe(el);

    const onScrollCheck = () => {
      if (started) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        obs.disconnect();
        runAnimation();
      }
    };
    window.addEventListener('scroll', onScrollCheck, { passive: true });
    onScrollCheck();

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScrollCheck);
      window.cancelAnimationFrame(raf);
    };
  }, [target, effectiveReducedMotion, graphics.quality]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {val}
      {suffix}
    </span>
  );
};

/* 13. BlurText */
export const BlurText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => (
  <ScrollReveal>
    <span className={`inline-block ${className}`}>{text}</span>
  </ScrollReveal>
);

/* 14. GradientText */
export const GradientText: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <span className={`chrome-gradient-text ${className}`}>{children}</span>
);

/* 15. GlitchText (brief digital reveal) */
export const GlitchText: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => (
  <span className={`relative inline-block ${className}`}>{text}</span>
);

/* 16. TrueFocus */
export const TrueFocus: React.FC<{
  words: string[];
  className?: string;
}> = ({ words, className = '' }) => {
  const { effectiveReducedMotion, graphics } = useExperience();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal') return;
    const id = window.setInterval(() => {
      setActive((p) => (p + 1) % words.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [words.length, effectiveReducedMotion, graphics.quality]);

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 ${className}`}>
      {words.map((word, idx) => {
        const isFocused = idx === active;
        return (
          <button
            key={word}
            type="button"
            onClick={() => setActive(idx)}
            className={`font-display text-sm transition-all duration-300 ${
              isFocused
                ? 'text-white underline decoration-[#9B7BDF] underline-offset-4'
                : 'text-[#8E94A0] hover:text-[#C4C8D0]'
            }`}
          >
            {word}
          </button>
        );
      })}
    </div>
  );
};

/* 17. TextPressure */
export const TextPressure: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  return (
    <span
      className={`inline-flex flex-wrap ${className}`}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {text.split('').map((ch, idx) => {
        const dist = hoveredIdx === null ? 99 : Math.abs(idx - hoveredIdx);
        const weight = dist === 0 ? 700 : dist === 1 ? 600 : 400;
        const scale = dist === 0 ? 1.06 : dist === 1 ? 1.02 : 1;
        return (
          <span
            key={`${ch}-${idx}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            className="inline-block transition-all duration-150"
            style={{
              fontWeight: weight,
              transform: `scale(${scale})`,
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        );
      })}
    </span>
  );
};

/* 18. TextType */
export const TextType: React.FC<{
  text: string;
  speed?: number;
  className?: string;
}> = ({ text, speed = 36, className = '' }) => {
  const { effectiveReducedMotion, graphics } = useExperience();
  const [count, setCount] = useState(
    effectiveReducedMotion || graphics.quality === 'minimal' ? text.length : 0
  );

  useEffect(() => {
    if (effectiveReducedMotion || graphics.quality === 'minimal') {
      setCount(text.length);
      return;
    }
    setCount(0);
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed, effectiveReducedMotion, graphics.quality]);

  return (
    <span className={className}>
      {text.slice(0, count)}
      {count < text.length && (
        <span className="ml-0.5 inline-block h-[1em] w-[2px] bg-[#9B7BDF] align-middle" />
      )}
    </span>
  );
};
