import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  NAVIGATION_ITEMS,
  type CertificateItem,
  type ProjectItem,
  type SectionId,
} from '../data/portfolioData';
import {
  evaluateFrameRateDowngrade,
  getEffectiveMotionState,
  getRecommendedDefaultQuality,
  type ExperienceMode,
  type GraphicsQuality,
  type GraphicsSettings,
  type ReflectionQuality,
} from '../utils/portfolioLogic';
import { detectSoftwareWebGL } from '../utils/webglDetect';
import { ambientSound } from '../utils/ambientAudio';

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'info' | 'success' | 'error';
}

interface ExperienceContextValue {
  introCompleted: boolean;
  completeIntro: () => void;
  replayIntro: () => void;
  experienceMode: ExperienceMode;
  setExperienceMode: (mode: ExperienceMode) => void;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  scrollDirectionRef: React.MutableRefObject<'down' | 'up'>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressPct: number;
  scrollToSection: (id: SectionId) => void;
  graphics: GraphicsSettings;
  setQuality: (q: GraphicsQuality) => void;
  setAnimationIntensity: (v: number) => void;
  setParticleDensity: (v: number) => void;
  setCameraIntensity: (v: number) => void;
  setReflectionQuality: (r: ReflectionQuality) => void;
  toggleParticles: () => void;
  toggleSound: () => void;
  toggleReducedMotion: () => void;
  resetGraphics: () => void;
  isSoftwareGl: boolean;
  prefersReducedMotion: boolean;
  effectiveReducedMotion: boolean;
  measuredFps: number | null;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  graphicsPanelOpen: boolean;
  setGraphicsPanelOpen: React.Dispatch<React.SetStateAction<boolean>>;
  selectedProject: ProjectItem | null;
  setSelectedProject: React.Dispatch<React.SetStateAction<ProjectItem | null>>;
  lightboxCert: CertificateItem | null;
  setLightboxCert: React.Dispatch<React.SetStateAction<CertificateItem | null>>;
  toasts: ToastMessage[];
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'shahid_chrome_graphics_v2';
const MODE_STORAGE_KEY = 'shahid_chrome_mode_v1';
const INTRO_SESSION_KEY = 'shahid_chrome_intro_seen_v1';

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function getInitialExperienceMode(): ExperienceMode {
  if (typeof window === 'undefined') return 'immersive';
  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get('mode');
  if (urlMode === 'recruiter') return 'recruiter';
  if (urlMode === 'immersive') return 'immersive';
  try {
    const saved = window.localStorage.getItem(MODE_STORAGE_KEY);
    if (saved === 'recruiter' || saved === 'immersive') return saved;
  } catch {
    // ignore
  }
  return 'immersive';
}

function getInitialIntroState(initialMode: ExperienceMode): boolean {
  if (typeof window === 'undefined') return true;
  if (initialMode === 'recruiter') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return true;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);
  const systemReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  }, []);

  const recommended = useMemo(
    () =>
      getRecommendedDefaultQuality({
        prefersReducedMotion: systemReducedMotion,
        isSoftwareGl,
        hardwareConcurrency: typeof navigator !== 'undefined' ? navigator.hardwareConcurrency : 8,
        deviceMemory:
          typeof navigator !== 'undefined'
            ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory
            : 8,
      }),
    [systemReducedMotion, isSoftwareGl]
  );

  const [experienceMode, setExperienceModeState] = useState<ExperienceMode>(
    getInitialExperienceMode
  );

  const [graphics, setGraphics] = useState<GraphicsSettings>(() => {
    if (typeof window === 'undefined') return recommended;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<GraphicsSettings>;
        return {
          quality: parsed.quality ?? recommended.quality,
          animationIntensity:
            typeof parsed.animationIntensity === 'number'
              ? parsed.animationIntensity
              : recommended.animationIntensity,
          particleDensity:
            typeof parsed.particleDensity === 'number'
              ? parsed.particleDensity
              : recommended.particleDensity,
          cameraIntensity:
            typeof parsed.cameraIntensity === 'number'
              ? parsed.cameraIntensity
              : recommended.cameraIntensity,
          reflectionQuality: parsed.reflectionQuality ?? recommended.reflectionQuality,
          particlesEnabled:
            typeof parsed.particlesEnabled === 'boolean'
              ? parsed.particlesEnabled
              : recommended.particlesEnabled,
          reducedMotionOverride:
            typeof parsed.reducedMotionOverride === 'boolean'
              ? parsed.reducedMotionOverride
              : recommended.reducedMotionOverride,
          soundEnabled: false,
        };
      }
    } catch {
      // ignore storage errors
    }
    return recommended;
  });

  const [introCompleted, setIntroCompleted] = useState<boolean>(() =>
    getInitialIntroState(getInitialExperienceMode())
  );
  const [activeSection, setActiveSection] = useState<SectionId>('identity');
  const [scrollProgressPct, setScrollProgressPct] = useState<number>(0);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [graphicsPanelOpen, setGraphicsPanelOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [measuredFps, setMeasuredFps] = useState<number | null>(null);

  const scrollProgressRef = useRef(0);
  const scrollDirectionRef = useRef<'down' | 'up'>('down');
  const prevScrollYRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const fpsDowngradedRef = useRef(false);

  const effectiveReducedMotion = useMemo(
    () =>
      getEffectiveMotionState({
        prefersReducedMotion: systemReducedMotion,
        reducedMotionOverride: graphics.reducedMotionOverride,
        quality: graphics.quality,
        experienceMode,
      }),
    [
      systemReducedMotion,
      graphics.reducedMotionOverride,
      graphics.quality,
      experienceMode,
    ]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(graphics));
    } catch {
      // ignore
    }
  }, [graphics]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, experienceMode);
    } catch {
      // ignore
    }
  }, [experienceMode]);

  useEffect(() => {
    if (graphics.soundEnabled) {
      ambientSound.start();
    } else {
      ambientSound.stop();
    }
    return () => {
      ambientSound.stop();
    };
  }, [graphics.soundEnabled]);

  useEffect(() => {
    document.body.dataset.state = introCompleted ? 'ready' : 'genesis';
    document.body.dataset.quality = graphics.quality;
    document.body.dataset.mode = experienceMode;
    document.body.dataset.reducedMotion = effectiveReducedMotion ? 'true' : 'false';
  }, [introCompleted, graphics.quality, experienceMode, effectiveReducedMotion]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  // Subtle hardware-GPU frame-rate monitor to protect low-spec devices automatically
  useEffect(() => {
    if (
      isSoftwareGl ||
      experienceMode === 'recruiter' ||
      graphics.quality === 'minimal' ||
      graphics.quality === 'performance' ||
      !introCompleted
    ) {
      return;
    }

    let rafId = 0;
    let frames = 0;
    let windowStart = performance.now();

    const measure = (now: number) => {
      frames += 1;
      const elapsed = now - windowStart;
      if (elapsed >= 2200) {
        const fps = Math.round((frames * 1000) / elapsed);
        setMeasuredFps(fps);
        const targetNext = evaluateFrameRateDowngrade({
          avgFps: fps,
          currentQuality: graphics.quality,
          isSoftwareGl,
          alreadySuggested: fpsDowngradedRef.current,
        });
        if (targetNext) {
          fpsDowngradedRef.current = true;
          setGraphics((prev) => ({ ...prev, quality: targetNext }));
          pushToast(
            `Adjusted graphics quality to ${targetNext} to sustain smooth frame pacing.`,
            'info'
          );
        }
        frames = 0;
        windowStart = now;
      }
      rafId = window.requestAnimationFrame(measure);
    };

    rafId = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(rafId);
  }, [isSoftwareGl, experienceMode, graphics.quality, introCompleted, pushToast]);

  useEffect(() => {
    let rafTick = 0;
    const updateScroll = () => {
      rafTick = 0;
      const currentY = window.scrollY;
      if (Math.abs(currentY - prevScrollYRef.current) > 2) {
        scrollDirectionRef.current = currentY >= prevScrollYRef.current ? 'down' : 'up';
        prevScrollYRef.current = currentY;
      }

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;
      scrollProgressRef.current = progress;
      setScrollProgressPct(Math.round(progress * 100));

      let current: SectionId = 'identity';
      const offset = window.innerHeight * 0.35;
      for (const item of NAVIGATION_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafTick) {
        rafTick = window.requestAnimationFrame(updateScroll);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointerRef.current.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafTick) window.cancelAnimationFrame(rafTick);
    };
  }, [introCompleted, experienceMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        if (lightboxCert) setLightboxCert(null);
        else if (selectedProject) setSelectedProject(null);
        else if (commandPaletteOpen) setCommandPaletteOpen(false);
        else if (graphicsPanelOpen) setGraphicsPanelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxCert, selectedProject, commandPaletteOpen, graphicsPanelOpen]);

  const completeIntro = useCallback(() => {
    setIntroCompleted(true);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  const replayIntro = useCallback(() => {
    setExperienceModeState('immersive');
    try {
      window.sessionStorage.removeItem(INTRO_SESSION_KEY);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setIntroCompleted(false);
  }, []);

  const setExperienceMode = useCallback((mode: ExperienceMode) => {
    setExperienceModeState(mode);
    if (mode === 'recruiter') {
      setIntroCompleted(true);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveSection(id);
      target.scrollIntoView({
        behavior: effectiveReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [effectiveReducedMotion]
  );

  const setQuality = useCallback((quality: GraphicsQuality) => {
    fpsDowngradedRef.current = true;
    setGraphics((prev) => ({
      ...prev,
      quality,
      particlesEnabled: quality === 'minimal' ? false : prev.particlesEnabled,
      reducedMotionOverride: quality === 'minimal' ? true : false,
    }));
  }, []);

  const setAnimationIntensity = useCallback((animationIntensity: number) => {
    setGraphics((prev) => ({ ...prev, animationIntensity }));
  }, []);

  const setParticleDensity = useCallback((particleDensity: number) => {
    setGraphics((prev) => ({ ...prev, particleDensity }));
  }, []);

  const setCameraIntensity = useCallback((cameraIntensity: number) => {
    setGraphics((prev) => ({ ...prev, cameraIntensity }));
  }, []);

  const setReflectionQuality = useCallback((reflectionQuality: ReflectionQuality) => {
    setGraphics((prev) => ({ ...prev, reflectionQuality }));
  }, []);

  const toggleParticles = useCallback(() => {
    setGraphics((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }));
  }, []);

  const toggleSound = useCallback(() => {
    setGraphics((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setGraphics((prev) => ({
      ...prev,
      reducedMotionOverride: !prev.reducedMotionOverride,
    }));
  }, []);

  const resetGraphics = useCallback(() => {
    fpsDowngradedRef.current = false;
    setGraphics(recommended);
    pushToast('Experience settings reset to recommended profile.', 'info');
  }, [recommended, pushToast]);

  const value: ExperienceContextValue = {
    introCompleted,
    completeIntro,
    replayIntro,
    experienceMode,
    setExperienceMode,
    activeSection,
    setActiveSection,
    scrollProgressRef,
    scrollDirectionRef,
    pointerRef,
    scrollProgressPct,
    scrollToSection,
    graphics,
    setQuality,
    setAnimationIntensity,
    setParticleDensity,
    setCameraIntensity,
    setReflectionQuality,
    toggleParticles,
    toggleSound,
    toggleReducedMotion,
    resetGraphics,
    isSoftwareGl,
    prefersReducedMotion: effectiveReducedMotion,
    effectiveReducedMotion,
    measuredFps,
    commandPaletteOpen,
    setCommandPaletteOpen,
    graphicsPanelOpen,
    setGraphicsPanelOpen,
    selectedProject,
    setSelectedProject,
    lightboxCert,
    setLightboxCert,
    toasts,
    pushToast,
    dismissToast,
  };

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
};

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error('useExperience must be used inside ExperienceProvider');
  return ctx;
}
