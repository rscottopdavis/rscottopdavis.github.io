# Scott Davis | Professional website

Source for https://scottdavis.de/: a static single-page site (React, Vite, Tailwind CSS) deployed to GitHub Pages.

The Intelligent Enterprise Lab is a separate project: https://scottdavis.de/iel-portfolio/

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

## Custom domain

The site is served at **https://scottdavis.de** (activated 3 Dec 2026). The old address `rscottopdavis.github.io` redirects there, and so does the project site `/iel-portfolio/`.

- **Where the domain lives:** the domain is stored in the repository's **Settings → Pages → Custom domain** and persists across deployments.
- **The CNAME file:** with Actions-based deployments, GitHub ignores `public/CNAME`. It is kept as a record, and the release guard requires `dist/CNAME` to read `scottdavis.de`.
- **Enforce HTTPS** must stay ticked in the same settings page.
- **DNS** is at Porkbun:
  - apex A records 185.199.108–111.153;
  - AAAA records 2606:50c0:8000–8003::153;
  - `www` CNAME → `rscottopdavis.github.io`;
  - the TXT record `_github-pages-challenge-rscottopdavis`, which verifies the domain. Never delete it, and do not add a wildcard `*` record.
- **Canonical URLs, metadata, sitemap and robots** all use `https://scottdavis.de`. The release guard fails the build if any published file still names the old `github.io` address or links to `http://scottdavis.de`.

## Content

All copy lives in `src/data/portfolioContent.ts`. Fonts are bundled locally (no third-party requests). No CV file is published; the site offers a web CV that visitors can print or save as PDF.
