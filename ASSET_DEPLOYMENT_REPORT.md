# Certificate, Achievement & PDF.js Deployment Report — SHAHID / CHROME

## 1. Actual Root Cause

Comparing Mohammed Shahid A's working profile photograph against the Credentials and Distinctions sections identified four root causes:

1. **No Raster Fallback on Certificate & Achievement Thumbnails**
   - `HeroSection.tsx` and `ReflectiveCard.tsx` passed both `.webp` (`shahid-portrait.webp`) and a guaranteed `.jpeg` fallback (`fallbackSrc={ASSET_PATHS.portraitFallback}`) to `SafeImage`.
   - Certificates and achievements only supplied `.webp` files with no `.jpg` `fallbackSrc` and lived outside the standardized `public/assets/certificates/thumbnails/` and `public/assets/achievements/thumbnails/` structure.
2. **GSAP ScrollTrigger & 3D Layer Compositing Interference**
   - `CertificationsSection.tsx` wrapped `<CircularGallery>` inside `[data-choreo-item]` (`gsap.fromTo` transforms & `opacity < 1`), conflicting with the 3D `perspective(1100px)` card stage inside `CircularGallery.tsx`.
   - `AchievementsSection.tsx` nested `TiltedCard` (`perspective(900px)`) and `GlareHover` around flex/aspect containers without explicit `min-height` or `width`/`height` attributes, risking collapsed or hidden image layers across remote HTTPS loads, alongside Grid View `loading="lazy"`.
3. **No Embedded PDF.js Support or PDF-URL Gallery Guard**
   - Lightbox and Resume PDF tabs lacked `pdfjs-dist` rendering, page navigation, and a bundled Vite production worker (`pdf.worker.min-*.mjs`), and gallery helpers did not explicitly filter out raw `.pdf` URLs from `<img>` / WebGL texture pipelines.
4. **Separate Ad-Hoc Arrays Instead of Unified Document Manifest**
   - Certifications, internship certificates, achievements, and resume documents were duplicated across arrays instead of flowing from one centralized typed `DocumentManifestEntry` manifest.

---

## 2. Files Corrected

- **Centralized Manifest & Pure Validation Logic**
  - `/src/data/documentsManifest.ts` — Created unified `DocumentManifestEntry` structure (`id`, `title`, `issuingOrganization`, `category`, `documentType`, `originalDocumentPath`, `thumbnailPath`, `thumbnailFallbackPath`, `issueDate`, `credentialCode`, `verificationUrl`) plus `isPdfAssetPath` and `resolveSafeThumbnailSrc`.
  - `/src/data/portfolioData.ts` — Re-wired `ASSET_PATHS`, `CERTIFICATES_DATA`, `ACHIEVEMENTS_DATA`, and `INTERNSHIPS_DATA` to read from `DOCUMENTS_MANIFEST`.
  - `/src/utils/portfolioLogic.ts` & `/src/utils/portfolioLogic.test.ts` — Added `sanitizeGalleryCertificates` and `validateDocumentManifestList` with unit tests.
- **Lazy-Loaded PDF.js Viewer & Production Worker**
  - `/package.json` — Installed `pdfjs-dist`.
  - `/src/components/documents/PdfDocumentViewer.tsx` — Built lazy-loaded PDF.js viewer (`pdfjs-dist/build/pdf.worker.min.mjs?url`) supporting zoom (`75%–200%`), page prev/next controls, automatic thumbnail + direct PDF fallback on error.
  - `/src/components/documents/CertificateLightbox.tsx` — Added lazy `PdfDocumentViewer` tab alongside instant thumbnail preview, zoom, verification link support, and PDF download/open buttons.
  - `/src/sections/ResumeSection.tsx` — Replaced `<iframe>` resume PDF tab with lazy-loaded `PdfDocumentViewer`.
- **CircularGallery, Distinctions, Internships & Scroll Choreography**
  - `/src/components/ui/SafeImage.tsx` — Rejects raw `.pdf` URLs from `<img>`, retries `fallbackSrc` automatically, and renders an accessible PDF fallback card on load failure.
  - `/src/components/react-bits/OglWebGLCircularStage.tsx` — Added OGL WebGL curved ring texture stage with non-PDF guard, natural aspect-ratio geometry scaling, `.jpg` fallback retry, and automatic failover to DOM gallery if WebGL/textures fail.
  - `/src/components/react-bits/CircularGallery.tsx` — Wired `sanitizeGalleryCertificates`, eager thumbnail loading, `.jpg` fallback on every item, mobile `"All"` grid quick-switch, and optional `"WebGL Ring"` mode with failover.
  - `/src/sections/CertificationsSection.tsx` — Removed GSAP `[data-choreo-item]` wrapper conflict around `CircularGallery`.
  - `/src/sections/AchievementsSection.tsx` — Preserved `ElectricBorder`, `TiltedCard`, `ChromaGrid`, and `GlareHover` with explicit `min-h-[190px]` aspect frames, eager loading, `.jpg` fallback, and full Lightbox/PDF.js forwarding.
  - `/src/sections/InternshipsSection.tsx` & `/src/utils/scrollChoreography.ts` — Added explicit card sizing/fallbacks and kept choreography opacity at `1`.

---

## 3. Missing Documents

- **Supplied Certificates, Achievements & Resume:** **0 missing documents.** All supplied PDFs and generated `.webp` + `.jpg` first-page thumbnails are present under `public/assets/` and copied into `dist/assets/`.
- **Optional Future Assets (Never Uploaded):**
  - Actual project UI/hardware screenshots for Projects 01–03 (`ai-chatbot-openai`, `ai-document-assistant`, `smart-traffic-light`) remain unprovided and continue using conceptual 3D exhibits. If added later, place `.webp` images under `public/assets/projects/` and set `screenshotPath` in `src/data/portfolioData.ts`.
  - `"Technical Workshops & College IEEE Participation"` (`ach-ieee-workshops`) has no separate certificate file supplied (text-only participation record from verified resume).

---

## 4. Required Production Asset Paths

All public assets reside inside `public/assets/` and are referenced as root-relative URLs (never `/public/...`):

- **Profile Photograph (Unchanged):** `/assets/photos/shahid-portrait.webp`, `/assets/photos/shahid-portrait.jpeg`
- **Resume:** `/assets/resume/Mohammed_Shahid_A_Resume.pdf`, `/assets/resume/resume-preview-p1.webp`, `/assets/resume/resume-preview-p1.jpg`
- **Certificates (`public/assets/certificates/*.pdf`):**
  - `/assets/certificates/oci-ai-foundations.pdf`
  - `/assets/certificates/oci-foundations.pdf`
  - `/assets/certificates/genai-oracle-adroit.pdf`
  - `/assets/certificates/cisco-cybersecurity.pdf`
  - `/assets/certificates/cisco-cybersecurity-alt.pdf`
  - `/assets/certificates/cybersecurity-codsoft.pdf`
  - `/assets/certificates/vlsi-strydo.pdf`
  - `/assets/certificates/embedded-corizo-internship.pdf`
  - `/assets/certificates/embedded-corizo-training.pdf`
- **Certificate Thumbnails (`public/assets/certificates/thumbnails/*.webp` + `.jpg`):** Matching slug `.webp` & `.jpg` for all 9 certificates above.
- **Achievements (`public/assets/achievements/*.pdf`):**
  - `/assets/achievements/nm-ebpl.pdf`
  - `/assets/achievements/nm-iiot.pdf`
- **Achievement Thumbnails (`public/assets/achievements/thumbnails/*.webp` + `.jpg`):**
  - `/assets/achievements/thumbnails/nm-ebpl.webp` (`.jpg` fallback)
  - `/assets/achievements/thumbnails/nm-iiot.webp` (`.jpg` fallback)

---

## 5. Production Build Results

- **Production Build (`npm run build` / Vite):** Succeeded in `1.23s` (`dist/` total `14 MB`, including bundled `dist/assets/pdf.worker.min-CIqJB0yW.mjs` and lazy `PdfDocumentViewer` & `OglWebGLCircularStage` chunks).
- **TypeScript (`npm run lint` / `tsc --noEmit`):** 0 errors.
- **Unit Tests (`npx tsx --test src/utils/portfolioLogic.test.ts`):** 12 / 12 passed.
- **Headless Chromium Production Preview (`vite preview`, Desktop `1440x900` + Mobile `390x844`):**
  - CircularGallery (Circular Arc + Grid View), Distinctions (`#distinctions`), Certificate Lightbox + interactive PDF.js canvas (`Zoom` tested), and Mobile view rendered cleanly.
  - DOM image audit: `15 / 15` active images loaded, `0` broken images.
  - Asset HTTP audit: `38 / 38` production image and PDF URLs returned `200 OK` (non-HTML MIME types).
  - Browser console: `0 Errors, 0 Warnings`.

---

## 6. Redeployment Instructions (Vercel)

1. Push the updated `public/assets/`, `src/`, `package.json`, `vercel.json`, and `vite.config.ts` changes to your connected Git repository (ensure `private_originals/` remains ignored by `.gitignore`).
2. Confirm Vercel Project Settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Trigger a fresh production deploy without stale build cache:
   ```bash
   npx vercel --prod --force
   ```
4. After deployment, test `/assets/certificates/thumbnails/oci-ai-foundations.webp`, `/assets/achievements/thumbnails/nm-iiot.webp`, and the Lightbox **PDF Viewer** button in an incognito window to verify cached CDN assets and the PDF.js worker load cleanly.
