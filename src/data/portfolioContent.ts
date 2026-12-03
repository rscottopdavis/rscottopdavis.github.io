import heroBerlinImg from '../assets/images/hero_berlin.jpg';
import ielStrategyDeskImg from '../assets/images/iel_strategy_desk.jpg';
import headshotImg from '../assets/images/scott_davis_headshot.jpg';

/*
 * Public website content.
 *
 * Publication rules:
 * - Titles, dates and accomplishments follow the owner's CV (master reference: Scott_Davis_CV_Dec_2026,
 *   kept outside this repository). They are owner-reported,
 *   not independently checked, and are never mixed with fictional IEL results.
 * - Lano: named in the experience timeline as a part-time role alongside the MBA.
 *   Partner-network scale, adoption and conversion figures stay unpublished until the
 *   owner confirms disclosure. Consulting case 01 stays anonymized.
 * - MBA consulting client: anonymized ("an established consumer-products company") until
 *   the client confirms permission. No implementation or realized impact is claimed.
 * - Lano reported savings and partner/adoption/conversion figures from the private CV are not
 *   published. The headshot is the original CV photograph, cropped and resized only.
 */

export interface CapabilityPillar {
  index: string;
  title: string;
  summary: string;
  evidence: string;
}

export interface CareerHighlightMetric {
  figure: string;
  label: string;
  context: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  organizationNote?: string;
  engagement?: string;
  location: string;
  category: 'Commercial & Operations' | 'Education';
  scope: string;
  accomplishments: string[];
  capabilities: string[];
}

export type CaseClassification =
  | 'All'
  | 'Professional experience'
  | 'Academic consulting'
  | 'Independent applied innovation';

export interface CaseLink {
  label: string;
  href: string;
}

export interface CaseStudyPreview {
  id: string;
  index: string;
  classification: Exclude<CaseClassification, 'All'>;
  context: string;
  title: string;
  subtitle?: string;
  featured?: boolean;
  status: string;
  summary: string[];
  note?: string;
  links?: CaseLink[];
}

export interface IelBusinessChallenge {
  index: string;
  challenge: string;
  capability: string;
}

export interface IelDistinctionLayer {
  index: string;
  classification: string;
  description: string;
  boundaryNote: string;
}

export const PORTFOLIO_ASSETS = {
  heroBerlin: heroBerlinImg,
  ielDesk: ielStrategyDeskImg,
  headshot: headshotImg,
};

export const IEL_LINKS = {
  portfolio: 'https://scottdavis.de/iel-portfolio/',
  commandCenter: 'https://iel-command-center.streamlit.app/',
};

export const SITE_PROFILE = {
  name: 'Scott Davis',
  positioning: 'Commercial Strategy · Business Transformation · Applied AI',
  location: 'Berlin, Germany',
  academicAffiliation: 'MBA Candidate, ESMT Berlin',
  email: 'scott.davis@esmt.berlin',
  linkedinUrl: 'https://www.linkedin.com/in/scottopdavis/',
  linkedinLabel: 'linkedin.com/in/scottopdavis',
  languages: [
    { language: 'English', proficiency: 'Native' },
    { language: 'German', proficiency: 'Intermediate, B1' },
  ],
};

export const HERO_CONTENT = {
  kicker: 'Commercial Strategy · Business Transformation · Applied AI',
  headline: 'Building better businesses through people, strategy and technology.',
  lead: 'More than ten years of commercial leadership: I turned an underdeveloped territory into the highest-revenue region, led an 11-person Sales & Marketing team through a commercial turnaround, and directed post-acquisition integration and international expansion. Now completing a full-time MBA at ESMT Berlin, I build commercial systems that align people across functions and put technology to practical use.',
  primaryCta: 'View Experience & CV',
  secondaryCta: 'Explore Consulting Portfolio',
  ielSummaryLabel: 'Flagship independent initiative',
  ielSummaryTitle: 'The Intelligent Enterprise Lab',
  ielSummaryCopy:
    'Working prototypes and operating models exploring how organizations improve commercial decisions, coordinate workflows and govern AI, built around a fictional enterprise with synthetic data.',
  imageCaption: 'Scott Davis · Commercial leader and MBA candidate, ESMT Berlin',
  berlinCaption: 'Berlin, where I am completing my MBA at ESMT Berlin.',
};

export const SELECTED_CV_ACHIEVEMENTS: CareerHighlightMetric[] = [
  {
    figure: '$4.7M',
    label: 'New revenue in 2024',
    context:
      'Silver City Brewery: led an 11-person Sales & Marketing team, building a culture of coaching, accountability and shared success.',
  },
  {
    figure: '−18% OpEx',
    label: 'Commercial efficiency',
    context:
      'Silver City Brewery: used CRM analytics and performance insights to refine sales strategy and reduce operating expenses.',
  },
  {
    figure: '50 states · 13 markets',
    label: 'Post-acquisition expansion',
    context:
      'Ackley Brands: led post-acquisition commercial integration and an international multi-brand portfolio, adding partnerships in Sweden and Japan.',
  },
  {
    figure: '1,177%',
    label: 'Territory sales growth',
    context:
      '2 Towns Ciderhouse: turned an underdeveloped territory into the highest-revenue region over two years.',
  },
];

export const CORE_CAPABILITIES: CapabilityPillar[] = [
  {
    index: '01',
    title: 'Commercial Strategy & International Growth',
    summary:
      'Building revenue, pricing discipline and go-to-market partnerships across U.S. national accounts, international market entry and global partner networks.',
    evidence: '50 U.S. states · 13 international markets · international partner networks',
  },
  {
    index: '02',
    title: 'Business Transformation & Post-Acquisition Integration',
    summary:
      'Translating strategy into execution by aligning Sales, Marketing, Operations and distributor networks through acquisitions and turnarounds.',
    evidence: 'Ackley Brands integration · Silver City commercial turnaround · MBA consulting',
  },
  {
    index: '03',
    title: 'People Leadership & Team Development',
    summary:
      'Leading through service, trust and clear accountability, and building coaching cultures and enablement programs that lift retention and performance.',
    evidence: '11-person Sales & Marketing team · four-person MBA consulting team · 50+ employees trained',
  },
  {
    index: '04',
    title: 'Applied AI & Technology Adoption',
    summary:
      'Introducing practical AI where it solves real commercial friction, with clear information ownership, human review and attention to adoption.',
    evidence: 'AI-assisted digital pricing infrastructure in practice · Founder, The Intelligent Enterprise Lab',
  },
];

export const ABOUT_CONTENT = {
  sectionLabel: '04. About',
  heading: 'Service, curiosity and decisive execution across people, strategy and technology.',
  paragraphs: [
    'Service has shaped my career, curiosity drives my growth, and decisiveness turns ideas into action. Across more than ten years of professional experience, from scaling regional territories and national accounts in the United States to international commercial work in Berlin, I have led by building trust, empowering teams and leaving organizations stronger than I found them.',
    'My career grew from frontline commercial performance into broader business transformation. At 2 Towns Ciderhouse, turning an underdeveloped territory into the highest-revenue region taught me that individual wins only last when they become coaching and team education. At Silver City Brewery, I led an 11-person Sales and Marketing team through a commercial turnaround built on CRM-driven analytics and brand alignment across Sales, Marketing and Production. After the acquisition by Ackley Brands, I led commercial integration and an international multi-brand portfolio.',
    'My full-time MBA at ESMT Berlin builds on that operational foundation. Alongside it, I work part-time in Commercial Operations, Sales & Business Development at Lano Software, where I designed and implemented AI-assisted digital pricing infrastructure and work with international partners.',
    'My interest in applied AI grows out of commercial leadership rather than software engineering. In practice and through The Intelligent Enterprise Lab, the independent initiative I founded in 2026, I focus on how leaders govern technology, align incentives and turn operational information into clearer decisions.',
  ],
  leadershipValues: [
    {
      index: '01',
      title: 'Service & Trust First',
      detail:
        'Organizations change when people feel supported and aligned, especially through uncertain integrations.',
    },
    {
      index: '02',
      title: 'Curiosity Into Action',
      detail:
        'Challenging legacy workflows with analytical discipline and practical technology that teams actually adopt.',
    },
    {
      index: '03',
      title: 'Leaving Teams Stronger',
      detail:
        'Building coaching cultures, clear governance and repeatable operating systems that outlast any individual.',
    },
  ],
};

export const COMMUNITY_INVOLVEMENT = [
  'Co-President, TEDxESMT Berlin 2027',
  'Head of Operations: Generations Talk 2026',
  'ESMT Run Club Co-Lead',
  'ESMT Choir · Net Impact Club',
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'lano-software',
    period: '06/26 – Present',
    role: 'Commercial Operations, Sales & Business Development (Part-time)',
    organization: 'Lano Software GmbH',
    organizationNote: 'Global hiring platform',
    engagement: 'Part-time, alongside the full-time MBA',
    location: 'Berlin, Germany',
    category: 'Commercial & Operations',
    scope:
      'AI-assisted digital pricing infrastructure, international partner relationships, commercial negotiations and deal execution across five teams.',
    accomplishments: [
      'Designed and implemented AI-assisted digital pricing infrastructure, strengthening cross-team consistency and enabling more reliable quoting, margin management and billing verification.',
      'Manage international partner relationships, strategic partnerships, commercial negotiations and new business development.',
      'Coordinate pricing, contract negotiations and commercial execution across five teams.',
    ],
    capabilities: [
      'AI-assisted pricing infrastructure',
      'International partner networks',
      'Cross-functional commercial execution',
    ],
  },
  {
    id: 'esmt-mba',
    period: '01/26 – Present',
    role: 'Master of Business Administration (MBA)',
    organization: 'ESMT Berlin',
    organizationNote: 'Full-time program',
    location: 'Berlin, Germany',
    category: 'Education',
    scope:
      'Building on 10+ years of commercial experience with corporate strategy, organizational transformation, circular business models and leadership.',
    accomplishments: [
      'Led a four-person MBA consulting team (2026) for an established European consumer-products company: managed client and stakeholder engagement, coordinated international market research, competitive benchmarking and customer experience analysis, and delivered strategic recommendations with a proposed twelve-month transformation roadmap.',
      'Co-President, TEDxESMT Berlin 2027, and Head of Operations for Generations Talk 2026.',
      'Co-Lead of the ESMT Run Club; member of the ESMT Choir and Net Impact Club.',
    ],
    capabilities: [
      'Corporate & circular strategy',
      'Consulting team leadership',
      'Community leadership',
    ],
  },
  {
    id: 'intelligent-enterprise-lab',
    period: '2026 – Present',
    role: 'Founder',
    organization: 'The Intelligent Enterprise Lab',
    organizationNote: 'Independent applied innovation initiative',
    location: 'Berlin, Germany',
    category: 'Commercial & Operations',
    scope:
      'Exploring enterprise AI adoption from a business leader’s perspective, using a fictional enterprise with synthetic data.',
    accomplishments: [
      'Founded an independent applied innovation initiative and developed a portfolio of public interactive demonstrations and operating-model prototypes covering commercial intelligence, organizational knowledge, AI governance and workflow coordination.',
    ],
    capabilities: ['Applied AI', 'AI governance', 'Operating model design'],
  },
  {
    id: 'ackley-brands',
    period: '01/25 – 01/26',
    role: 'Director of Business Development',
    organization: 'Ackley Brands (Acquired Silver City Brewery)',
    organizationNote: 'Large international beverage supplier',
    location: 'Seattle, WA, USA',
    category: 'Commercial & Operations',
    scope:
      'Post-acquisition commercial integration and leadership of an international multi-brand portfolio.',
    accomplishments: [
      'Led post-acquisition commercial integration, bringing teams together, creating joint goals and rebuilding trust while aligning sales, marketing, systems and distributor networks.',
      'Directed business development and international expansion for a multi-brand portfolio representing the majority of company revenue, distributed across 50 U.S. states and 13 international markets, including new partnerships in Sweden and Japan.',
      'Promoted following Silver City’s acquisition, recognized for leading the company’s highest-margin portfolio and delivering strong commercial performance.',
    ],
    capabilities: [
      'Post-acquisition integration',
      'International expansion',
      'Portfolio & distributor leadership',
    ],
  },
  {
    id: 'silver-city',
    period: '08/23 – 01/25',
    role: 'Director of Sales & Marketing',
    organization: 'Silver City Brewery',
    organizationNote: 'Award-winning U.S. craft brewery',
    location: 'Seattle, WA, USA',
    category: 'Commercial & Operations',
    scope:
      'Leading an 11-person Sales and Marketing team, aligning teams with Production, using CRM analytics for cost discipline and managing strategic key accounts.',
    accomplishments: [
      'Led an 11-person Sales and Marketing team, building a culture of coaching, accountability and shared success while driving $4.7M in new revenue in 2024.',
      'Used CRM analytics and performance insights to identify commercial inefficiencies, refine sales strategy and reduce operating expenses by 18%.',
      'United Sales, Marketing and Production around a shared brand vision, launching a cross-functional rebranding initiative that raised market awareness by 50%.',
      'Cultivated long-term strategic customer relationships through trust and collaborative problem-solving, securing contracts representing 63% of repeat business.',
    ],
    capabilities: [
      'Commercial turnaround & cost discipline',
      'CRM analytics',
      'Cross-functional alignment',
    ],
  },
  {
    id: 'two-towns',
    period: '08/19 – 08/23',
    role: 'Regional Sales Lead & National Account Manager',
    organization: '2 Towns Ciderhouse',
    organizationNote: 'Leading U.S. craft cider producer',
    location: 'Seattle, WA, USA',
    category: 'Commercial & Operations',
    scope:
      'Territory growth, national account development and repeatable commercial education for 50+ employees.',
    accomplishments: [
      'Transformed an underdeveloped territory into the company’s highest-revenue region, with 1,177% sales growth over two years.',
      'Strengthened strategic relationships with national accounts, generating $2.7M in additional revenue in 2022.',
      'Turned individual sales success into team-wide improvement, developing training programs for 50+ employees that contributed to a 20% increase in retention and 33% sales growth.',
    ],
    capabilities: [
      'Go-to-market scaling',
      'National account strategy',
      'People development & enablement',
    ],
  },
  {
    id: 'berklee',
    period: '08/09 – 12/12',
    role: 'Bachelor of Music, Contemporary Writing and Production; Film Scoring (Cum Laude)',
    organization: 'Berklee College of Music',
    location: 'Boston, MA, USA',
    category: 'Education',
    scope: 'Undergraduate degree in composition, production and collaborative creative work.',
    accomplishments: [],
    capabilities: ['Structured production', 'Creative collaboration'],
  },
];

export const CASE_CLASSIFICATIONS: CaseClassification[] = [
  'All',
  'Professional experience',
  'Academic consulting',
  'Independent applied innovation',
];

export const CASE_STUDIES: CaseStudyPreview[] = [
  {
    id: 'case-digital-commercial-transformation',
    index: '01',
    classification: 'Professional experience',
    context: 'Global B2B technology company',
    title: 'Digital Commercial Transformation',
    featured: true,
    status: 'Case preview',
    summary: [
      'Fragmented partner pricing and inconsistent documentation created uncertainty for commercial and billing teams. I designed an AI-assisted digital rate-card process that standardized partner-maintained pricing and connected it to internal quoting and billing verification.',
      'The initiative focused on clear information ownership and stakeholder adoption, enabling more consistent quoting and financial checks.',
    ],
    note: 'Lesson: earlier involvement from Business Intelligence would have supported broader integration and impact measurement.',
  },
  {
    id: 'case-sustainability-led-growth',
    index: '02',
    classification: 'Academic consulting',
    context: 'ESMT Berlin MBA consulting engagement, 2026 · Established European consumer-products company',
    title: 'Sustainability-Led Commercial Growth',
    subtitle: 'Turning sustainability strategy into customer value through advisor empowerment.',
    featured: true,
    status: 'Recommendations delivered',
    summary: [
      'An established European consumer-products company sought to translate sustainability strategy into meaningful customer value and commercial growth. I led a four-person ESMT Berlin MBA consulting team, managed client and stakeholder engagement, and coordinated international market research, competitive benchmarking and customer experience analysis.',
      'Drawing on my commercial leadership experience, I led the development of an implementation strategy focused on frontline advisor empowerment, customer demonstrations and credible sustainability communication. Our team delivered strategic recommendations and a proposed twelve-month transformation roadmap.',
    ],
    note: 'Team consulting engagement. Recommendations received positive feedback from commercial stakeholders. Subsequent implementation and realized outcomes have not been established. Client details are withheld for confidentiality.',
  },
  {
    id: 'case-ai-enabled-enterprise',
    index: '03',
    classification: 'Independent applied innovation',
    context: 'The Intelligent Enterprise Lab',
    title: 'The AI‑Enabled Enterprise',
    featured: true,
    status: 'Live portfolio',
    summary: [
      'The Intelligent Enterprise Lab is an independent initiative exploring how organizations can improve commercial decisions, coordinate workflows, govern AI and make institutional knowledge more accessible.',
      'It uses Common Chord Global, an entirely fictional enterprise with synthetic internal data. The portfolio includes working interactive prototypes, proposed operating models and bounded evaluation evidence.',
    ],
    note: 'Business outcomes are hypothetical, not measured ROI.',
    links: [
      { label: 'Explore the portfolio', href: IEL_LINKS.portfolio },
      { label: 'Try the Command Center', href: IEL_LINKS.commandCenter },
    ],
  },
  {
    id: 'case-post-acquisition-integration',
    index: '04',
    classification: 'Professional experience',
    context: 'Silver City Brewery / Ackley Brands — 2023–2026',
    title: 'Commercial Turnaround & Post-Acquisition Integration',
    status: 'Case study',
    summary: [
      'As Director of Sales & Marketing at Silver City Brewery, I addressed declining brand momentum and portfolio performance through brand revitalization, portfolio optimization, data-driven planning and structured employee development.',
      'Leading an 11-person Sales and Marketing team, my approach centered on measurable freedom: clear objectives, accountability and coaching combined with individual autonomy.',
      'In 2024, the business generated $4.7 million in new revenue while operating expenses declined by 18%. Following the acquisition, I led commercial integration activities, strengthened cross-functional communication and maintained strategic customer relationships. I was promoted to Director of Business Development, with expanded international commercial responsibilities.',
    ],
    note: 'Financial outcomes relate to the pre-acquisition Silver City period. Post-acquisition responsibilities and career progression are distinct outcomes.',
  },
  {
    id: 'case-international-commercial-expansion',
    index: '05',
    classification: 'Professional experience',
    context: 'Consumer goods and international distribution',
    title: 'International Commercial Expansion',
    status: 'Full case study in development',
    summary: [
      'Developing new markets requires a repeatable commercial approach: identifying opportunity, establishing partnerships, adapting to local conditions and building sustainable distribution. This case examines my experience growing underdeveloped territories and developing international partnerships.',
    ],
  },
  {
    id: 'case-organizational-alignment-systems',
    index: '06',
    classification: 'Academic consulting',
    context: 'ESMT Berlin MBA',
    title: 'Organizational Alignment & Systems Thinking',
    status: 'Full case study in development',
    summary: [
      'This case explores how organizational structures, communication and decision rights influence cross-functional alignment. The academic work uses systems thinking to investigate underlying feedback dynamics and develop potential interventions.',
    ],
    note: 'Academic analysis: proposed interventions only.',
  },
];

export const ENTERPRISE_LAB_CONTENT = {
  sectionLabel: '03. Flagship Independent Initiative',
  title: 'The Intelligent Enterprise Lab',
  subtitle: 'Commercial decisions · Workflow coordination · AI governance · Institutional knowledge',
  overview:
    'The Intelligent Enterprise Lab is an independent initiative exploring how organizations can improve commercial decisions, coordinate workflows, govern AI and make institutional knowledge more accessible. I founded it in 2026 and designed it from a business leader’s perspective: each prototype starts from a commercial or organizational problem, not from the technology.',
  demonstrations:
    'The public demonstrations run on synthetic data. They include Chord (governed commercial decisions), Tempo (accountable follow-up), Soundcheck (AI-assurance evidence) and Echo (retrieves source-cited evidence from company documents rather than generating answers). The Enterprise Command Center brings them together in one guided journey. Harmony, a proposed operating model, is shown as a design, not a working system.',
  commonChordTitle: 'Common Chord Global: a fictional enterprise',
  commonChordDescription:
    'Every scenario runs on Common Chord Global, an entirely fictional enterprise with synthetic internal data. It is not a real company, and nothing in the lab uses employer or client information. Humans make every decision; prototypes simulate tasks and do not approve real transactions.',
  businessChallengesHeading: 'Business challenges explored',
  businessChallenges: [
    {
      index: '01',
      challenge: 'Fragmented commercial decision-making',
      capability:
        'Connecting pricing, policy and account signals into transparent, reviewable decisions rather than black-box automation.',
    },
    {
      index: '02',
      challenge: 'Governance & human accountability',
      capability:
        'Designing explicit human checkpoints, escalation rules and audit trails for commercial teams.',
    },
    {
      index: '03',
      challenge: 'Accessible institutional knowledge',
      capability:
        'Retrieving source-cited evidence from company documents so teams can see exactly where information comes from.',
    },
  ] as IelBusinessChallenge[],
  distinctionHeading: 'A clear line between my career record and the lab',
  distinctionLayers: [
    {
      index: '01',
      classification: 'Professional accomplishments',
      description:
        'Results from my roles at Silver City Brewery, Ackley Brands and 2 Towns Ciderhouse, as stated in my CV.',
      boundaryNote: 'Owner-reported career history',
    },
    {
      index: '02',
      classification: 'Working prototypes',
      description:
        'Interactive applications in the public IEL portfolio that test commercial and organizational workflows.',
      boundaryNote: 'Live demonstrations',
    },
    {
      index: '03',
      classification: 'Proposed operating models',
      description:
        'Governance designs covering decision rights, cross-functional handoffs and human review.',
      boundaryNote: 'Design proposals',
    },
    {
      index: '04',
      classification: 'Synthetic scenarios',
      description:
        'Exercises on Common Chord Global’s synthetic data, exploring trade-offs without real company data.',
      boundaryNote: 'Fictional enterprise · Synthetic data',
    },
    {
      index: '05',
      classification: 'Hypothetical benefits',
      description:
        'Illustrative upside modeled inside the fictional company, kept separate from any realized results.',
      boundaryNote: 'Not measured ROI',
    },
  ] as IelDistinctionLayer[],
};
