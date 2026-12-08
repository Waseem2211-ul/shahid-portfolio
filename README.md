# SHAHID — CHROME / INFINITY

Immersive 3D Liquid Chrome professional portfolio for **Mohammed Shahid A** (`SHAHID MD`), Final-Year B.E. Electronics & Communication Engineering Student.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`:
- Append `?autostart=1` to bypass the Genesis introduction.
- Append `?mode=recruiter` to open directly in **Recruiter Mode** (fast, high-contrast structured view sharing the same data source without WebGL overhead).

## Verification & Quality Checks

```bash
npm run lint
npx tsx --test src/utils/portfolioLogic.test.ts
npm run build
```

## Production Build & Vercel Deployment

1. Push the repository to GitHub (raw source files in `private_originals/` are excluded via `.gitignore` and excluded from Vite's `public/` directory).
2. Import the repository into **Vercel** using the **Vite** framework preset (`Build Command: npm run build`, `Output Directory: dist`).
3. No server-side API keys or environment variables are required for portfolio operation.
4. After deployment, update the `<loc>` URL in `public/sitemap.xml` with your live production domain.

## Updating Content & Assets

- **Profile, Education, Skills, Projects, Internships, Certifications, Achievements**: Edit `src/data/portfolioData.ts`.
- **Portrait Photo**: Replace `public/assets/photos/shahid-portrait.webp` (keep reference in `ASSET_PATHS.portrait`).
- **Resume PDF & Page Preview**: Replace `public/assets/resume/Mohammed_Shahid_A_Resume.pdf` and `public/assets/resume/resume-preview-p1.webp`.
- **Certificates & Distinctions**: Store optimized `.webp` previews in `public/assets/certificates/` or `public/assets/achievements/` and public PDFs in `public/assets/certificates/pdfs/`.
