/*
 * Static routes. Every entry becomes a real file in dist/ (dist/<path>index.html, see vite.config.ts),
 * so GitHub Pages serves each page directly: deep links and refreshes work without a server or 404 trick.
 * Keep this file free of asset imports: vite.config.ts imports it at build time.
 */

export const SITE_ORIGIN = 'https://scottdavis.de';

export interface RouteMeta {
  path: string; // always with leading and trailing slash
  title: string;
  description: string;
}

export const CASE_ROUTES: Array<{ slug: string; title: string }> = [
  { slug: 'digital-commercial-transformation', title: 'Digital Commercial Transformation' },
  { slug: 'sustainability-led-growth', title: 'Sustainability-Led Commercial Growth' },
  { slug: 'ai-enabled-enterprise', title: 'The AI-Enabled Enterprise' },
  { slug: 'post-acquisition-integration', title: 'Commercial Turnaround & Post-Acquisition Integration' },
  { slug: 'international-commercial-expansion', title: 'International Commercial Expansion' },
  { slug: 'organizational-alignment-systems', title: 'Organizational Alignment & Systems Thinking' },
];

const SUFFIX = 'Scott Davis';

export const ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'Scott Davis | Commercial Strategy, Business Transformation & Applied AI',
    description:
      'Scott Davis: commercial leader and ESMT Berlin MBA candidate working across commercial strategy, business transformation and applied AI.',
  },
  {
    path: '/experience/',
    title: `Experience & CV | ${SUFFIX}`,
    description:
      'Professional experience, education at ESMT Berlin and the CV of Scott Davis: territory growth, national accounts, post-acquisition integration and international expansion.',
  },
  {
    path: '/consulting/',
    title: `Consulting Portfolio | ${SUFFIX}`,
    description:
      'Consulting and transformation cases by Scott Davis, labelled by origin: professional experience, academic consulting at ESMT Berlin and an independent project.',
  },
  ...CASE_ROUTES.map((c) => ({
    path: `/consulting/${c.slug}/`,
    title: `${c.title} | ${SUFFIX}`,
    description: `${c.title}: a consulting and transformation case by Scott Davis.`,
  })),
  {
    path: '/enterprise-lab/',
    title: `The Intelligent Enterprise Lab | ${SUFFIX}`,
    description:
      'The Intelligent Enterprise Lab: an independent applied AI project exploring commercial decisions, workflow coordination, AI governance and institutional knowledge, on a fictional company with synthetic data.',
  },
  {
    path: '/about/',
    title: `About | ${SUFFIX}`,
    description: 'About Scott Davis: service, curiosity and decisive execution across people, strategy and technology.',
  },
];

/** Old single-page anchors (https://scottdavis.de/#experience etc.) and where they now live. */
export function legacyAnchorTarget(hash: string): string | null {
  const id = hash.replace(/^#/, '');
  if (!id) return null;
  if (id.startsWith('case-')) {
    const slug = id.slice('case-'.length);
    return CASE_ROUTES.some((c) => c.slug === slug) ? `/consulting/${slug}/` : '/consulting/';
  }
  const map: Record<string, string> = {
    home: '/',
    experience: '/experience/',
    consulting: '/consulting/',
    'enterprise-lab': '/enterprise-lab/',
    about: '/about/',
  };
  return map[id] ?? null;
}

export function normalizePath(pathname: string): string {
  const p = pathname.replace(/\/index\.html$/, '/');
  return p.endsWith('/') ? p : `${p}/`;
}
