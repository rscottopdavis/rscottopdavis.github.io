# Scott Davis | Professional website

Source for https://scottdavis.de/: a static multi-page site (React, Vite, Tailwind CSS) deployed to GitHub Pages.

Pages: `/`, `/experience/`, `/consulting/` and one page per case (`/consulting/<slug>/`), `/enterprise-lab/`, `/about/`. Routes are listed in `src/routes.ts`; the build writes a real `index.html` for each (plus `404.html`), so direct links and refreshes work without a server. Old single-page anchors (`/#experience`, `/#case-...`) forward to the new pages.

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

All copy lives in `src/data/portfolioContent.ts`. Fonts are bundled locally (no third-party requests).

**Public CV:** the Experience page links View CV and Download CV to `/cv/Scott_Davis_CV.pdf`. The PDF is not committed until the owner approves the exact sanitized file. To publish it: put the approved file at `public/cv/Scott_Davis_CV.pdf`, add `!public/cv/Scott_Davis_CV.pdf` to `.gitignore`, and add its SHA-256 to `scripts/approved-cv.sha256`. Until then the release guard fails, so the site cannot deploy with an unapproved or missing CV.
