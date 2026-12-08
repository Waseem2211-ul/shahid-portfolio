# Asset & Vercel Deployment Audit Report — SHAHID / CHROME

## 1. Root Cause of the Issue

1. **Missing Vercel Routing & Explicit Vite Base Configuration**
   - The repository had no `vercel.json` and no explicit `base: '/'` in `vite.config.ts`. Without an explicit asset-safe rewrite rule (`"/((?!assets/|robots\\.txt|sitemap\\.xml|favicon\\.ico).*)" -> "/index.html"`) and `outputDirectory: "dist"`, static `/assets/*` requests on Vercel deployments are vulnerable to SPA HTML catch-all rewrites or non-root base misconfiguration.
2. **Unisolated Private Originals & Duplicate PNGs in `public/`**
   - Unedited uploaded originals under `public/assets/aistudio/` (~7.2 MB) and redundant uncompressed PNG/JPEG duplicates were sitting inside `public/`. Vite copies everything in `public/` verbatim into `dist/`, which risked exposing private raw files publicly and bloated the deployment bundle.
3. **GSAP ScrollTrigger & Transformed Lazy-Loading Race on Production HTTPS**
   - `src/utils/scrollChoreography.ts` animated section containers from `opacity: 0.15` using `toggleActions: 'play none none reverse'` without refreshing triggers after images finished decoding over remote HTTPS latency.
   - CSS 3D `translate3d(...)` containers (such as the `CircularGallery` arc stage, Card Swap, and modal lightboxes) used `loading="lazy"`, which can stall image decoding in transformed layers when scrolling rapidly over remote CDNs.
4. **No `onError` Asset Fallback Recovery**
   - Standard `<img>` tags rendered directly without `onError` recovery, leaving `ASSET_PATHS.portraitFallback` unused and giving users no PDF fallback link if an image preview failed to decode.

### Non-Image Audit Findings (Verified Clean)
- **CSS Backgrounds (`src/index.css`):** Pure CSS gradients only (`radial-gradient(...)`); zero external `url(...)` assets.
- **Three.js Textures & Reflections (`src/scenes/materials/chromeMaterials.ts`):** Uses procedural `CanvasTexture` and procedural `PMREMGenerator` studio lightboxes; zero external `.hdr`, `.mp4`, or `.glb` URLs.
- **Favicon & UI Icons (`index.html`, `src/`):** Inline SVG data-URI favicon + `lucide-react` / `react-icons`; zero missing `/favicon.ico` references.

---

## 2. Files Corrected

- **Deployment & Build Config**
  - `/vercel.json` — Added Vite framework config, `outputDirectory: "dist"`, long-lived cache headers for `/assets/(.*)`, and asset-safe SPA rewrite excluding `/assets/*`, `robots.txt`, `sitemap.xml`, and `favicon.ico`.
  - `/vite.config.ts` — Added explicit `base: '/'`.
  - `/.gitignore` — Excluded `private_originals/` and `.playwright-cli/`.
- **Asset Isolation**
  - Moved raw uploads from `public/assets/aistudio/` -> `/private_originals/` (gitignored, excluded from `dist/`).
  - Moved redundant unoptimized PNG duplicates -> `/private_originals/unoptimized_pngs/` (gitignored, excluded from `dist/`).
- **Resilient Image Loading & Scroll Refresh**
  - `/src/components/ui/SafeImage.tsx` — Added automatic `fallbackSrc` retry (`.webp` -> `.jpeg` on portraits), debounced `portfolio-asset-layout` events on load, and a clean fallback card with an `Open Document PDF` action (`fallbackHref`) if an image cannot load.
  - `/src/utils/scrollChoreography.ts` — Adjusted initial section opacity to `0.85`, changed `toggleActions` to `'play none none none'`, and wired `portfolio-asset-layout` to `ScrollTrigger.refresh()`.
- **Updated Image Consumers (`<SafeImage>`)**
  - `/src/sections/HeroSection.tsx`
  - `/src/components/react-bits/ReflectiveCard.tsx`
  - `/src/components/recruiter/RecruiterModeView.tsx`
  - `/src/components/documents/CertificateLightbox.tsx`
  - `/src/components/react-bits/CircularGallery.tsx` (`loading="eager"` in CSS 3D arc cards)
  - `/src/sections/InternshipsSection.tsx` (`loading="eager"` in Card Swap cards)
  - `/src/sections/AchievementsSection.tsx` (`loading="eager"`)
  - `/src/sections/ResumeSection.tsx` (`loading="eager"`)

---

## 3. Missing Assets

- **Referenced Portfolio Assets (`ASSET_PATHS` in `src/data/portfolioData.ts`):** **0 missing files** (`26 / 26` present with exact case-sensitive match in both `public/assets/` and `dist/assets/`).
- **Optional Future Assets (Not Uploaded):**
  - Actual UI/hardware screenshots for the 3 featured projects (`Project 01: AI Virtual Chatbot`, `Project 02: Document-to-Excel AI Data Extraction System`, `Project 03: Automatic Traffic Light Control System`) were not included in the original uploads. Currently these use verified conceptual 3D exhibits and telemetry diagrams.
  - If you want real screenshots displayed later, place them in:
    - `public/assets/projects/chatbot-ui.webp`
    - `public/assets/projects/doc-excel-extractor.webp`
    - `public/assets/projects/traffic-control-hardware.webp`
    and add `screenshotPath: '/assets/projects/<filename>.webp'` to the matching entries in `src/data/portfolioData.ts`.

---

## 4. Correct Production Asset Paths

All static files live under `public/assets/` and are referenced in code using root-relative URLs (never `/public/...`):

### Photographs & Resume
- `/assets/photos/shahid-portrait.webp`
- `/assets/photos/shahid-portrait.jpeg` *(automatic portrait fallback)*
- `/assets/resume/Mohammed_Shahid_A_Resume.pdf`
- `/assets/resume/resume-preview-p1.webp`

### Certificate Preview Images
- `/assets/certificates/oci-ai-foundations.webp`
- `/assets/certificates/oci-foundations.webp`
- `/assets/certificates/cisco-cybersecurity.webp`
- `/assets/certificates/cisco-cybersecurity-alt.webp`
- `/assets/certificates/vlsi-strydo.webp`
- `/assets/certificates/embedded-corizo-internship.webp`
- `/assets/certificates/embedded-corizo-training.webp`
- `/assets/certificates/cybersecurity-codsoft.webp`
- `/assets/certificates/genai-oracle-adroit.webp`

### Achievement Preview Images
- `/assets/achievements/nm-ebpl.webp`
- `/assets/achievements/nm-iiot.webp`

### Certificate & Achievement PDFs
- `/assets/certificates/pdfs/oci-ai-foundations.pdf`
- `/assets/certificates/pdfs/oci-foundations.pdf`
- `/assets/certificates/pdfs/cisco-cybersecurity.pdf`
- `/assets/certificates/pdfs/cisco-cybersecurity-alt.pdf`
- `/assets/certificates/pdfs/vlsi-strydo.pdf`
- `/assets/certificates/pdfs/embedded-corizo-internship.pdf`
- `/assets/certificates/pdfs/embedded-corizo-training.pdf`
- `/assets/certificates/pdfs/cybersecurity-codsoft.pdf`
- `/assets/certificates/pdfs/genai-oracle-adroit.pdf`
- `/assets/certificates/pdfs/nm-ebpl.pdf`
- `/assets/certificates/pdfs/nm-iiot.pdf`

---

## 5. Build & Production Verification Results

- **Production Build (`npm run build`):** Succeeded (`dist/` size: `9.9 MB`; `26 / 26` static asset files + 5 bundled JS/CSS assets + `index.html`, `robots.txt`, `sitemap.xml`; zero `aistudio/` raw files in `dist/`).
- **Type Check (`npm run lint` / `tsc --noEmit`):** 0 errors.
- **Unit Tests (`npx tsx --test src/utils/portfolioLogic.test.ts`):** 10 / 10 passing.
- **Live Production Bundle Audit (`vite preview` + headless Chromium):**
  - All 26 `/assets/*` image and PDF URLs returned HTTP `200` with valid non-HTML MIME types.
  - Rendered `<img>` audit across Hero, Internships Card Swap, Achievements, Resume, and Credentials Grid: `17 / 17` loaded, `0` broken images, `0` console errors, `0` warnings.

---

## 6. Redeployment Instructions (Vercel)

1. Confirm `public/assets/` is committed to your Git repository (and `private_originals/` remains ignored by `.gitignore`).
2. Verify Vercel Project Settings (`Settings -> Build & Development Settings`):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Root Directory:** `./` (repo root containing `vercel.json`, `vite.config.ts`, and `public/`)
3. Deploy via Git push or Vercel CLI:
   ```bash
   npx vercel --prod --force
   ```
4. After deployment, open DevTools -> Network in an incognito window and verify `/assets/photos/shahid-portrait.webp` and `/assets/certificates/oci-ai-foundations.webp` return HTTP `200` with `image/webp` Content-Type.
