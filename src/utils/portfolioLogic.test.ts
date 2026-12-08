import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  computeSculptureState,
  evaluateFrameRateDowngrade,
  filterCertificatesByCategory,
  filterProjectsByCategory,
  filterSkillsByCategory,
  getEffectiveMotionState,
  getQualityBudget,
  getRecommendedDefaultQuality,
  getVerifiedStats,
  validateContactForm,
} from './portfolioLogic';
import {
  CERTIFICATES_DATA,
  PROJECTS_DATA,
  SKILLS_DATA,
} from '../data/portfolioData';

test('getVerifiedStats computes exact counts from verified data arrays', () => {
  const stats = getVerifiedStats();
  assert.equal(stats.projectsCount, 3);
  assert.equal(stats.internshipsCount, 4);
  assert.equal(stats.certificationsCount, CERTIFICATES_DATA.length);
  assert.ok(stats.achievementsCount >= 3);
});

test('filterSkillsByCategory returns all skills on All and exact matches on category', () => {
  assert.equal(filterSkillsByCategory(SKILLS_DATA, 'All').length, SKILLS_DATA.length);
  const vlsi = filterSkillsByCategory(SKILLS_DATA, 'VLSI');
  assert.equal(vlsi.length, 1);
  assert.equal(vlsi[0].id, 'vlsi');
});

test('filterProjectsByCategory filters AI Systems vs Embedded & Hardware', () => {
  assert.equal(filterProjectsByCategory(PROJECTS_DATA, 'All').length, 3);
  const ai = filterProjectsByCategory(PROJECTS_DATA, 'AI Systems');
  assert.equal(ai.length, 2);
  const hw = filterProjectsByCategory(PROJECTS_DATA, 'Embedded & Hardware');
  assert.equal(hw.length, 1);
  assert.equal(hw[0].id, 'smart-traffic-light');
});

test('filterCertificatesByCategory filters accurately', () => {
  const cyber = filterCertificatesByCategory(CERTIFICATES_DATA, 'Cybersecurity');
  assert.equal(cyber.length, 2);
  assert.ok(cyber.every((c) => c.category === 'Cybersecurity'));
});

test('validateContactForm rejects invalid inputs and accepts valid inquiries', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@example.com',
    subject: 'Embedded Systems Opportunity',
    message: 'Hello Shahid, we would like to discuss an engineering role with you.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref formats mailto URL safely', () => {
  const href = buildMailtoHref('alanjishahid05@gmail.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    subject: 'Collaboration',
    message: 'Let us connect regarding AI systems.',
  });
  assert.ok(href.startsWith('mailto:alanjishahid05@gmail.com?subject='));
  assert.ok(href.includes('Collaboration'));
});

test('computeSculptureState evolves smoothly across scroll progress', () => {
  const start = computeSculptureState(0);
  assert.equal(start.stageIndex, 0);
  assert.equal(start.calmSurfaceStrength, 0);

  const skillsPeak = computeSculptureState(0.27);
  assert.ok(skillsPeak.layerSeparation > 0.9);

  const contactPeak = computeSculptureState(0.86);
  assert.ok(contactPeak.globeStrength > 0.9);

  const footerEnd = computeSculptureState(1.0);
  assert.equal(footerEnd.stageIndex, 9);
  assert.equal(footerEnd.calmSurfaceStrength, 1);
});

test('getRecommendedDefaultQuality respects reduced motion, software WebGL, and particle/reflection budgets', () => {
  const reduced = getRecommendedDefaultQuality({
    prefersReducedMotion: true,
    isSoftwareGl: false,
  });
  assert.equal(reduced.quality, 'minimal');
  assert.equal(reduced.particlesEnabled, false);
  assert.equal(reduced.reducedMotionOverride, true);

  const sw = getRecommendedDefaultQuality({
    prefersReducedMotion: false,
    isSoftwareGl: true,
  });
  assert.equal(sw.quality, 'performance');
  assert.equal(getQualityBudget('cinematic', true).dpr, 1);

  const fullCinematic = getQualityBudget('cinematic', false, 1.0, 'high');
  const halfCinematic = getQualityBudget('cinematic', false, 0.5, 'standard');
  assert.ok(fullCinematic.particleCount > halfCinematic.particleCount);
  assert.equal(fullCinematic.highSpecReflections, true);
  assert.equal(halfCinematic.highSpecReflections, false);
});

test('evaluateFrameRateDowngrade steps down quality on slow hardware GPUs only', () => {
  assert.equal(
    evaluateFrameRateDowngrade({
      avgFps: 18,
      currentQuality: 'cinematic',
      isSoftwareGl: false,
      alreadySuggested: false,
    }),
    'balanced'
  );
  assert.equal(
    evaluateFrameRateDowngrade({
      avgFps: 18,
      currentQuality: 'balanced',
      isSoftwareGl: false,
      alreadySuggested: false,
    }),
    'performance'
  );
  assert.equal(
    evaluateFrameRateDowngrade({
      avgFps: 14,
      currentQuality: 'balanced',
      isSoftwareGl: true,
      alreadySuggested: false,
    }),
    null
  );
});

test('getEffectiveMotionState activates minimal motion for Recruiter mode or reduced-motion override', () => {
  assert.equal(
    getEffectiveMotionState({
      prefersReducedMotion: false,
      reducedMotionOverride: false,
      quality: 'balanced',
      experienceMode: 'recruiter',
    }),
    true
  );
  assert.equal(
    getEffectiveMotionState({
      prefersReducedMotion: false,
      reducedMotionOverride: true,
      quality: 'balanced',
      experienceMode: 'immersive',
    }),
    true
  );
  assert.equal(
    getEffectiveMotionState({
      prefersReducedMotion: false,
      reducedMotionOverride: false,
      quality: 'balanced',
      experienceMode: 'immersive',
    }),
    false
  );
});

import { DOCUMENTS_MANIFEST, isPdfAssetPath, resolveSafeThumbnailSrc } from '../data/documentsManifest';
import { sanitizeGalleryCertificates, validateDocumentManifestList } from './portfolioLogic';

test('DOCUMENTS_MANIFEST entries contain valid root-relative non-PDF thumbnails and PDF paths', () => {
  const result = validateDocumentManifestList(DOCUMENTS_MANIFEST);
  assert.equal(result.valid, true, result.errors.join('; '));
  assert.ok(DOCUMENTS_MANIFEST.length >= 13);
});

test('sanitizeGalleryCertificates prevents PDF paths from entering CircularGallery images', () => {
  const mixed = [
    ...CERTIFICATES_DATA.slice(0, 2),
    {
      ...CERTIFICATES_DATA[0],
      id: 'broken-pdf-preview',
      previewImage: '/assets/certificates/oci-ai-foundations.pdf',
      fallbackImage: '/assets/certificates/thumbnails/oci-ai-foundations.jpg',
    },
    {
      ...CERTIFICATES_DATA[0],
      id: 'unrecoverable-pdf-only',
      previewImage: '/assets/certificates/oci-ai-foundations.pdf',
      fallbackImage: '/assets/certificates/oci-ai-foundations.pdf',
    },
  ];
  const sanitized = sanitizeGalleryCertificates(mixed);
  assert.equal(sanitized.length, 3);
  assert.ok(sanitized.every((item) => !isPdfAssetPath(item.resolvedThumbnail)));
  assert.equal(
    resolveSafeThumbnailSrc('/assets/certificates/a.pdf', '/assets/certificates/thumbnails/a.jpg'),
    '/assets/certificates/thumbnails/a.jpg'
  );
  assert.equal(resolveSafeThumbnailSrc('/assets/certificates/a.pdf'), null);
});

