import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { ROUTES, SITE_ORIGIN, type RouteMeta } from './src/routes';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Give the built page the route's own title, description and canonical URL. */
function pageHtml(base: string, route: RouteMeta, noindex = false): string {
  const url = `${SITE_ORIGIN}${route.path}`;
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`)
    .replace(/(<meta\s+(?:name="description"|property="og:description"|name="twitter:description")\s+content=")[\s\S]*?(")/g, `$1${esc(route.description)}$2`)
    .replace(/(<meta\s+(?:property="og:title"|name="twitter:title")\s+content=")[\s\S]*?(")/g, `$1${esc(route.title)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  if (noindex) {
    html = html
      .replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex" />')
      .replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '');
  }
  return html;
}

/**
 * Static pages for GitHub Pages: after the build, write dist/<route>/index.html for every route in src/routes.ts,
 * so each page exists as a real file (direct loads and refreshes work, no SPA fallback needed), plus 404.html.
 * The home page keeps the original dist/index.html untouched.
 */
function staticPages(): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    closeBundle() {
      const dist = 'dist';
      const base = readFileSync(join(dist, 'index.html'), 'utf8');
      for (const route of ROUTES) {
        if (route.path === '/') continue;
        const dir = join(dist, ...route.path.split('/').filter(Boolean));
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), pageHtml(base, route));
      }
      writeFileSync(
        join(dist, '404.html'),
        pageHtml(base, { path: '/404.html', title: 'Page not found | Scott Davis', description: 'This page does not exist.' }, true),
      );
    },
  };
}

// Static build for a GitHub Pages user site (https://scottdavis.de/).
// No server, no environment variables, no API keys.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), staticPages()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
});
