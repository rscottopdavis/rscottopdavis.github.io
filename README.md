# Scott Davis | Professional website

Source for https://rscottopdavis.github.io/: a static single-page site (React, Vite, Tailwind CSS) deployed to GitHub Pages.

The Intelligent Enterprise Lab is a separate project: https://rscottopdavis.github.io/iel-portfolio/

## Build locally

Requires Node.js 20.19 or later (CI uses Node 22).

```bash
npm ci
npm run build          # type-check and production build into dist/
npm run check:release  # fails if dist/ or the sources contain content that must not be published
npm run preview        # serve dist/ at http://localhost:4173
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install from the lockfile, build, run the release guard, then publish `dist/` to GitHub Pages. No server, environment variables or secrets are used.

## Content

All copy lives in `src/data/portfolioContent.ts`. Fonts are bundled locally (no third-party requests). No CV file is published; the site offers a web CV that visitors can print or save as PDF.
