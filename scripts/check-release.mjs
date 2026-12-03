// Release guard: fails if the built site (dist/) contains anything that must not be published.
// Run after `npm run build`: `npm run check:release`.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const SCAN_ROOTS = [DIST, 'src', 'public', 'index.html', 'README.md'];
const FORBIDDEN = [
  // Private contact details and the original CV
  { label: 'private phone number', re: /\+?49[\s-]?151|29871526/ },
  { label: 'PDF reference', re: /\.pdf\b/i },
  { label: 'AI Studio CV asset path', re: /aistudio/i },
  // Unapproved disclosures
  { label: 'client name pending permission (Vorwerk)', re: /vorwerk/i },
  { label: 'unapproved Lano network scale', re: /170\+?\s*countr/i },
  { label: 'unapproved Lano adoption figure', re: /60%\s*(adoption|month)|month-1|first month/i },
  { label: 'unapproved conversion figure', re: /90%/ },
  { label: 'unapproved partner count', re: /200\s*partners/i },
  // Internal notes and placeholders
  { label: 'internal review placeholder', re: /pending owner|owner review|owner note|review placeholder|narrative\]|reserved frame|\[pending/i },
  { label: 'audited/verified claim', re: /verified (from|cv)|audited/i },
  // Backend / secrets / third parties
  { label: 'Gemini or API key reference', re: /gemini|api[_ ]?key|genai/i },
  { label: 'third-party font CDN', re: /fonts\.(googleapis|gstatic)\.com/i },
  // Custom domain: every public URL must use https://scottdavis.de (the old address only redirects)
  { label: 'old github.io address (use https://scottdavis.de)', re: /rscottopdavis\.github\.io/i, skip: ['README.md'] },
  { label: 'insecure link to own domain', re: /http:\/\/(www\.)?scottdavis\.de/i, skip: ['README.md'] },
];
const REQUIRED = [
  '<link rel="canonical" href="https://scottdavis.de/" />',
  'Sitemap: https://scottdavis.de/sitemap.xml',
  'https://scottdavis.de/iel-portfolio/',
  'https://iel-command-center.streamlit.app/',
  'Part-time, alongside the full-time MBA',
  'og:image',
];

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(DIST);
for (const root of SCAN_ROOTS.slice(1)) {
  try {
    if (statSync(root).isDirectory()) (function walk(dir) {
      for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) walk(p); else files.push(p);
      }
    })(root);
    else files.push(root);
  } catch { /* optional path */ }
}

let failures = 0;
const textExt = new Set(['.html', '.js', '.css', '.txt', '.xml', '.json', '.svg', '.ts', '.tsx', '.md']);
let corpus = '';
for (const f of files) {
  if (extname(f).toLowerCase() === '.pdf') {
    console.error(`FAIL  PDF file in build: ${f}`);
    failures++;
  }
  if (!textExt.has(extname(f).toLowerCase())) continue;
  const text = readFileSync(f, 'utf8');
  corpus += text;
  for (const { label, re, skip = [] } of FORBIDDEN) {
    if (skip.some((s) => f.replaceAll('\\', '/').endsWith(s))) continue;
    const m = text.match(re);
    if (m) {
      console.error(`FAIL  ${label}: "${m[0]}" in ${f}`);
      failures++;
    }
  }
}
for (const needle of REQUIRED) {
  if (!corpus.includes(needle)) {
    console.error(`FAIL  missing required content: ${needle}`);
    failures++;
  }
}
// Custom domain must survive every build: dist/CNAME documents it (GitHub Pages keeps the domain in repo
// settings for Actions deployments; the file guards against accidental removal of the configuration).
try {
  if (readFileSync(join(DIST, 'CNAME'), 'utf8').trim() !== 'scottdavis.de') throw new Error();
} catch {
  console.error('FAIL  dist/CNAME missing or not "scottdavis.de"');
  failures++;
}
console.log(`Scanned ${files.length} files in ${SCAN_ROOTS.join(', ')}.`);
if (failures) {
  console.error(`${failures} release check(s) failed.`);
  process.exit(1);
}
console.log('All release checks passed.');
