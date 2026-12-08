import {
  ACHIEVEMENTS_DATA,
  CERTIFICATES_DATA,
  INTERNSHIPS_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
  type CertificateItem,
  type ProjectItem,
  type SkillItem,
} from '../data/portfolioData';

export type GraphicsQuality = 'cinematic' | 'balanced' | 'performance' | 'minimal';
export type ReflectionQuality = 'high' | 'balanced' | 'standard';
export type ExperienceMode = 'immersive' | 'recruiter';

export interface GraphicsSettings {
  quality: GraphicsQuality;
  animationIntensity: number; // 0 to 1
  particleDensity: number; // 0.2 to 1
  cameraIntensity: number; // 0 to 1
  reflectionQuality: ReflectionQuality;
  particlesEnabled: boolean;
  soundEnabled: boolean;
  reducedMotionOverride: boolean;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export interface SculptureMorphState {
  stageIndex: number; // 0..9
  stageName: string;
  morphBlend: number; // 0..1 within stage
  layerSeparation: number; // 0..1 (spikes in Capabilities)
  ringSpread: number; // 0..1
  ribbonAmplitude: number;
  globeStrength: number; // 0..1 (high in Contact)
  calmSurfaceStrength: number; // 0..1 (high in Footer)
  cameraTargetX: number;
  cameraTargetY: number;
  cameraTargetZ: number;
}

export const SCULPTURE_STAGES = [
  'Liquid Droplet',
  'Chrome Sphere',
  'Flowing Ribbon',
  'Segmented Layers',
  'Twisted Torus',
  'Architectural Pathway',
  'Exhibition Chamber',
  'Orbital Rings',
  'Communication Globe',
  'Calm Liquid Surface',
] as const;

export function getVerifiedStats() {
  return {
    projectsCount: PROJECTS_DATA.length,
    internshipsCount: INTERNSHIPS_DATA.length,
    certificationsCount: CERTIFICATES_DATA.length,
    achievementsCount: ACHIEVEMENTS_DATA.length,
  };
}

export function filterSkillsByCategory(
  skills: SkillItem[],
  category: string
): SkillItem[] {
  if (!category || category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: string
): ProjectItem[] {
  if (!category || category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function filterCertificatesByCategory(
  certificates: CertificateItem[],
  category: string
): CertificateItem[] {
  if (!category || category === 'All') {
    return certificates;
  }
  return certificates.filter((cert) => cert.category === category);
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedSubject = input.subject.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(toEmail: string, input: ContactFormInput): string {
  const subject = encodeURIComponent(`[Portfolio Inquiry] ${input.subject.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`
  );
  return `mailto:${toEmail}?subject=${subject}&body=${body}`;
}

export function computeSculptureState(scrollProgress: number): SculptureMorphState {
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  const totalStages = SCULPTURE_STAGES.length;
  const scaled = clamped * (totalStages - 1);
  const stageIndex = Math.min(totalStages - 1, Math.floor(scaled));
  const morphBlend = scaled - stageIndex;

  // Capabilities (Skills) peaks around scrollProgress 0.22 - 0.34
  const skillsDistance = Math.abs(clamped - 0.27);
  const layerSeparation = Math.max(0, 1 - skillsDistance / 0.14);

  // Communication Globe peaks around 0.80 - 0.92
  const globeDistance = Math.abs(clamped - 0.86);
  const globeStrength = Math.max(0, 1 - globeDistance / 0.12);

  // Calm liquid surface peaks in Footer >= 0.88
  const calmSurfaceStrength = clamped > 0.88 ? Math.min(1, (clamped - 0.88) / 0.12) : 0;

  const ringSpread = 0.38 + 0.55 * Math.sin(clamped * Math.PI);
  const ribbonAmplitude = 0.3 + 0.55 * Math.sin(clamped * Math.PI * 2);

  // Gentle choreographed camera sweep through the infinite dimension
  const cameraTargetX = Math.sin(clamped * Math.PI * 2.1) * 0.55;
  const cameraTargetY = 0.42 - clamped * 0.72 + Math.sin(clamped * Math.PI * 3) * 0.12;
  const cameraTargetZ = 7.45 - Math.sin(clamped * Math.PI) * 1.25;

  return {
    stageIndex,
    stageName: SCULPTURE_STAGES[stageIndex],
    morphBlend,
    layerSeparation,
    ringSpread,
    ribbonAmplitude,
    globeStrength,
    calmSurfaceStrength,
    cameraTargetX,
    cameraTargetY,
    cameraTargetZ,
  };
}

export function getRecommendedDefaultQuality(opts: {
  prefersReducedMotion: boolean;
  isSoftwareGl: boolean;
  hardwareConcurrency?: number;
  deviceMemory?: number;
}): GraphicsSettings {
  if (opts.prefersReducedMotion) {
    return {
      quality: 'minimal',
      animationIntensity: 0.15,
      particleDensity: 0.25,
      cameraIntensity: 0.1,
      reflectionQuality: 'standard',
      particlesEnabled: false,
      soundEnabled: false,
      reducedMotionOverride: true,
    };
  }
  if (opts.isSoftwareGl) {
    return {
      quality: 'performance',
      animationIntensity: 0.7,
      particleDensity: 0.45,
      cameraIntensity: 0.65,
      reflectionQuality: 'standard',
      particlesEnabled: true,
      soundEnabled: false,
      reducedMotionOverride: false,
    };
  }
  const cores = opts.hardwareConcurrency ?? 8;
  const memory = opts.deviceMemory ?? 8;
  if (cores <= 4 || memory <= 4) {
    return {
      quality: 'performance',
      animationIntensity: 0.75,
      particleDensity: 0.55,
      cameraIntensity: 0.7,
      reflectionQuality: 'standard',
      particlesEnabled: true,
      soundEnabled: false,
      reducedMotionOverride: false,
    };
  }
  return {
    quality: 'balanced',
    animationIntensity: 0.9,
    particleDensity: 0.8,
    cameraIntensity: 0.85,
    reflectionQuality: 'balanced',
    particlesEnabled: true,
    soundEnabled: false,
    reducedMotionOverride: false,
  };
}

export function getQualityBudget(
  quality: GraphicsQuality,
  isSoftwareGl: boolean,
  particleDensity = 0.8,
  reflectionQuality: ReflectionQuality = 'balanced'
) {
  const clampedDensity = Math.max(0.2, Math.min(1, particleDensity));

  if (quality === 'minimal') {
    return {
      webglActive: false,
      dpr: 1,
      sphereSegments: 24,
      particleCount: 0,
      fragmentCount: 0,
      showRibbons: false,
      envMapSize: 64,
      highSpecReflections: false,
    };
  }
  if (quality === 'performance' || isSoftwareGl) {
    return {
      webglActive: true,
      dpr: 1,
      sphereSegments: 32,
      particleCount: Math.round(180 * clampedDensity),
      fragmentCount: Math.max(12, Math.round(24 * clampedDensity)),
      showRibbons: true,
      envMapSize: 128,
      highSpecReflections: false,
    };
  }
  if (quality === 'cinematic') {
    return {
      webglActive: true,
      dpr: 1.75,
      sphereSegments: 72,
      particleCount: Math.round(580 * clampedDensity),
      fragmentCount: Math.max(24, Math.round(52 * clampedDensity)),
      showRibbons: true,
      envMapSize: reflectionQuality === 'high' ? 256 : 192,
      highSpecReflections: reflectionQuality !== 'standard',
    };
  }
  // balanced
  return {
    webglActive: true,
    dpr: 1.35,
    sphereSegments: 48,
    particleCount: Math.round(340 * clampedDensity),
    fragmentCount: Math.max(16, Math.round(36 * clampedDensity)),
    showRibbons: true,
    envMapSize: reflectionQuality === 'high' ? 256 : 160,
    highSpecReflections: reflectionQuality !== 'standard',
  };
}

export function evaluateFrameRateDowngrade(opts: {
  avgFps: number;
  currentQuality: GraphicsQuality;
  isSoftwareGl: boolean;
  alreadySuggested: boolean;
}): GraphicsQuality | null {
  if (opts.alreadySuggested || opts.isSoftwareGl) return null;
  if (opts.currentQuality === 'minimal' || opts.currentQuality === 'performance') return null;
  if (opts.avgFps > 0 && opts.avgFps < 26) {
    return opts.currentQuality === 'cinematic' ? 'balanced' : 'performance';
  }
  return null;
}

export function getEffectiveMotionState(opts: {
  prefersReducedMotion: boolean;
  reducedMotionOverride: boolean;
  quality: GraphicsQuality;
  experienceMode: ExperienceMode;
}): boolean {
  return (
    opts.prefersReducedMotion ||
    opts.reducedMotionOverride ||
    opts.quality === 'minimal' ||
    opts.experienceMode === 'recruiter'
  );
}

export function getAllSkillCategories(): string[] {
  const categories = Array.from(new Set(SKILLS_DATA.map((s) => s.category)));
  return ['All', ...categories];
}

export function getAllProjectCategories(): string[] {
  const categories = Array.from(new Set(PROJECTS_DATA.map((p) => p.category)));
  return ['All', ...categories];
}

export function getAllCertificateCategories(): string[] {
  const categories = Array.from(new Set(CERTIFICATES_DATA.map((c) => c.category)));
  return ['All', ...categories];
}

export interface GalleryReadyCertificate extends CertificateItem {
  resolvedThumbnail: string;
}

/**
 * Guards CircularGallery and texture loaders so raw PDF URLs can never reach
 * HTML <img> elements or WebGL textures.
 */
export function sanitizeGalleryCertificates(
  items: CertificateItem[]
): GalleryReadyCertificate[] {
  return items
    .map((cert) => {
      const primaryOk =
        cert.previewImage && !cert.previewImage.toLowerCase().endsWith('.pdf');
      const fallbackOk =
        cert.fallbackImage && !cert.fallbackImage.toLowerCase().endsWith('.pdf');
      const resolvedThumbnail = primaryOk
        ? cert.previewImage
        : fallbackOk
          ? cert.fallbackImage!
          : '';
      return {
        ...cert,
        resolvedThumbnail,
      };
    })
    .filter((item) => item.resolvedThumbnail.length > 0);
}

export function validateDocumentManifestList(
  entries: ReadonlyArray<{
    id: string;
    originalDocumentPath: string;
    thumbnailPath: string;
    thumbnailFallbackPath: string;
    documentType: 'pdf' | 'image';
  }>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const entry of entries) {
    if (!entry.id || seen.has(entry.id)) {
      errors.push(`Duplicate or empty manifest id: ${entry.id}`);
    }
    seen.add(entry.id);
    if (entry.thumbnailPath.toLowerCase().endsWith('.pdf')) {
      errors.push(`Thumbnail path must be an image, got PDF: ${entry.thumbnailPath}`);
    }
    if (entry.thumbnailFallbackPath.toLowerCase().endsWith('.pdf')) {
      errors.push(
        `Fallback thumbnail path must be an image, got PDF: ${entry.thumbnailFallbackPath}`
      );
    }
    if (
      !entry.originalDocumentPath.startsWith('/assets/') ||
      !entry.thumbnailPath.startsWith('/assets/')
    ) {
      errors.push(`Manifest entry ${entry.id} must use root-relative /assets/ paths`);
    }
  }
  return { valid: errors.length === 0, errors };
}

