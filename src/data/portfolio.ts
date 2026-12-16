export interface NavLink {
  label: string;
  href: string;
  sectionId: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'devto';
  label: string;
  handle: string;
  href: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  story: string;
  stack: string[];
  featured?: boolean;
  accent: 'cyan' | 'coral';
  badge?: string;
  features?: ProjectFeature[];
  links: ProjectLink[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface SkillDomain {
  id: string;
  title: string;
  shortLabel: string;
  accent: 'cyan' | 'coral';
  description: string;
  skills: string[];
  groups?: SkillGroup[];
  wide?: boolean;
}

export type GlobeLocationId = 'br' | 'au' | 'jp' | 'tw' | 'ae' | 'za' | 'it';
export type TrajectoryLocationId = 'br' | 'au';

export interface GlobeLocation {
  id: GlobeLocationId;
  code: string;
  label: string;
  city: string;
  country: string;
  chapter: string;
  lat: number;
  lon: number;
  color: string;
  coordinatesLabel: string;
}

export interface TrajectoryLocation {
  id: TrajectoryLocationId;
  label: string;
  city: string;
  country: string;
  chapter: string;
  color: string;
  coordinatesLabel: string;
}

export interface GlobeArc {
  id: string;
  from: GlobeLocationId;
  to: GlobeLocationId;
  color: string;
  primary?: boolean;
}

export interface JourneyMilestone {
  id: string;
  locationId: TrajectoryLocationId;
  period: string;
  title: string;
  locationOrOrg: string;
  summary: string;
  accent: 'cyan' | 'coral';
  highlights: string[];
}

export interface BeyondItem {
  id: string;
  emoji: string;
  title: string;
  description: string;
  accent: 'cyan' | 'coral';
}

export const PROFILE = {
  brand: 'micael.tech',
  name: 'Micael Inácio',
  handle: '@micaelmi',
  email: 'micaelmiranda124@gmail.com',
  statusText: 'Online • VPS Hosted',
  eyebrow: 'FULL-STACK ENGINEER • SAAS FOUNDER • IOT TINKERER',
  headline: 'Building resilient systems, fast web apps, and playful digital experiences.',
  subheadlinePrefix: 'I’m ',
  subheadlineHighlight: 'Micael Inácio',
  subheadlineSuffix:
    ' — a full-stack software engineer from Brazil. After completing my Graduate Certificate in Information Technology at Kaplan Business School in Melbourne, I’m back home in São Paulo / Piracaia, focused on independent full-stack product engineering and AI workflows. From shipping a SaaS in 30 days to wiring ESP32 robots and competing in national coding marathons, I turn complex ideas into clean production code.',
  primaryCta: 'Explore My Work ↓',
  secondaryCta: 'Get in Touch',
  imageSrc: '/images/micael-2026.jpeg',
  imageAlt: 'Micael Inácio in front of snow-capped Mt. Fuji',
  locationTag: 'SÃO PAULO / PIRACAIA, BR',
  metaDescription:
    'Personal portfolio of Micael Inácio (@micaelmi) — full-stack software engineer and SaaS founder from Brazil. Graduate Certificate in IT (Kaplan Business School, Melbourne), now building independent full-stack products and AI workflows from São Paulo / Piracaia.',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: '// projects', href: '#projects', sectionId: 'projects' },
  { label: '// stack', href: '#stack', sectionId: 'stack' },
  { label: '// journey', href: '#journey', sectionId: 'journey' },
  { label: '// lab', href: '#lab', sectionId: 'lab' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub (@micaelmi)',
    handle: '@micaelmi',
    href: 'https://github.com/micaelmi',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn (/in/micaelmi)',
    handle: '/in/micaelmi',
    href: 'https://www.linkedin.com/in/micaelmi',
  },
  {
    id: 'devto',
    label: 'Dev.to (@micaelmi)',
    handle: '@micaelmi',
    href: 'https://dev.to/micaelmi',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'rallies',
    title: 'Rallies',
    subtitle: 'The Ultimate Table Tennis Platform',
    role: 'Creator & Developer (2026)',
    story:
      'A full-stack ecosystem for table tennis: discover clubs and events, run tournaments and leagues end-to-end, and score matches live — with automated CI/CD pipelines deploying directly to custom VPS infrastructure.',
    stack: [
      'Next.js',
      'TypeScript',
      'Node.js (Fastify)',
      'PostgreSQL',
      'WebSockets',
      'Stripe',
      'S3 / R2 Storage',
    ],
    featured: true,
    accent: 'cyan',
    badge: 'Flagship • Table Tennis Ecosystem',
    features: [
      {
        title: 'Clubs & Events Marketplace',
        description:
          'Discover clubs, local tournaments, and events with filtering, maps integration, and registration flows.',
      },
      {
        title: 'Tournament & League Engine',
        description:
          'Automated group stages, knockout/hybrid brackets, configurable set formats, live web league rankings, and animated podiums.',
      },
      {
        title: 'Real-Time Live Scoreboard & Match Tracking',
        description:
          'Low-latency point-by-point scoring, match history, and player profile stats.',
      },
    ],
    links: [
      {
        label: 'GitHub Repositories',
        href: 'https://github.com/micaelmi?tab=repositories&q=rallies',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'ninco',
    title: 'Ninco',
    subtitle: 'AI-Powered Personal Finance SaaS',
    role: 'Founder & Full-Stack Engineer (2026)',
    story:
      'Conceived, architected, and launched in 30 days using AI-assisted engineering workflows. Designed to eliminate friction in personal expense tracking with real-time dashboards and smart categorization.',
    stack: ['Next.js', 'Fastify', 'PostgreSQL', 'Docker', 'VPS CI/CD', 'AI Integration'],
    accent: 'coral',
    badge: 'SaaS Launch • 30 Days',
    links: [
      {
        label: 'Live App (ninco.app)',
        href: 'https://ninco.app',
        variant: 'primary',
      },
      {
        label: 'GitHub (micaelmi/ninco)',
        href: 'https://github.com/micaelmi/ninco',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'robotics-lab',
    title: 'Physical Computing & Robotics Lab',
    subtitle: 'Star Seg & R&D Hardware Systems',
    role: 'Full-Stack & Embedded Developer',
    story:
      'Bridged software and the physical world by integrating facial recognition access control (Control iD) into enterprise web apps, alongside prototyping autonomous surveillance robots and smart locker systems.',
    stack: ['Arduino', 'ESP32', 'C++', 'Node.js', 'REST APIs'],
    accent: 'cyan',
    badge: 'Embedded • IoT • Access Control',
    links: [
      {
        label: 'Explore GitHub Lab',
        href: 'https://github.com/micaelmi',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'fly-tm',
    title: 'Fly TM',
    subtitle: 'Table Tennis Club & Tournament Platform',
    role: 'Full-Stack Architect & Developer • FATEC 2024',
    story:
      'An earlier foundational university project (FATEC 2024): an end-to-end web platform built with strict software engineering principles, relational modeling, and containerized microservices to manage players, rankings, and match brackets.',
    stack: ['Next.js', 'TypeScript', 'Fastify', 'PostgreSQL', 'Docker'],
    accent: 'coral',
    badge: 'FATEC 2024 • Foundational Project',
    // Update exact repository slugs here if using dedicated repo names
    links: [
      {
        label: 'Frontend Repo',
        href: 'https://github.com/micaelmi?tab=repositories&q=fly',
        variant: 'primary',
      },
      {
        label: 'Backend API Repo',
        href: 'https://github.com/micaelmi?tab=repositories&q=fly',
        variant: 'secondary',
      },
    ],
  },
];

const AI_GROUPS: SkillGroup[] = [
  {
    label: 'LLM Integration & Agentic Engineering',
    skills: [
      'Google Gemini API',
      'AI-Assisted Full-Stack Workflows (Google Antigravity IDE)',
      'Prompt Engineering',
      'Structured Agent Specifications',
    ],
  },
  {
    label: 'Generative Media & Audio Pipelines',
    skills: [
      'Suno & Udio (AI Music)',
      'Google Flow',
      'Dreamina AI (Visual / Video Loops)',
      'CapCut',
    ],
  },
  {
    label: 'Automation & Growth Workflows',
    skills: ['ManyChat DM Automation', 'Faceless AI Content Pipelines'],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'frontend',
    title: 'Frontend & Motion',
    shortLabel: 'Frontend & Motion',
    accent: 'cyan',
    description: 'High-contrast interfaces, interactive WebGL shaders, and fluid layout choreography.',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Three.js / R3F',
      'Framer Motion',
      'Figma',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Architecture',
    shortLabel: 'Backend & Architecture',
    accent: 'coral',
    description: 'Low-latency APIs, strict relational schemas, and real-time event pipelines.',
    skills: [
      'Node.js',
      'Fastify',
      'Express',
      'NestJS',
      'PostgreSQL',
      'MySQL',
      'Prisma',
      'WebSockets',
      'REST APIs',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Self-Hosted Infrastructure',
    shortLabel: 'DevOps & Self-Hosted',
    accent: 'cyan',
    description: 'Containerized deployments, zero-downtime reverse proxies, and automated VPS pipelines.',
    skills: [
      'Docker',
      'Linux VPS',
      'GitHub Actions (CI/CD)',
      'Nginx / Reverse Proxy',
      'Git',
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware, Algorithms & Languages',
    shortLabel: 'Hardware & Algorithms',
    accent: 'coral',
    description: 'Microcontroller prototyping, competitive problem-solving, and multilingual collaboration.',
    skills: [
      'Arduino',
      'ESP32',
      'C++',
      'Competitive Programming',
      'Portuguese (Native)',
      'English (Advanced)',
      'Spanish (Advanced)',
    ],
  },
  {
    id: 'ai',
    title: 'AI Tools, Workflows & Research',
    shortLabel: 'AI Tools & Workflows',
    accent: 'cyan',
    description:
      'Practical AI engineering, generative media, and automation — applied daily to ship products faster.',
    skills: AI_GROUPS.flatMap((g) => g.skills),
    groups: AI_GROUPS,
    wide: true,
  },
];

export const GLOBE_LOCATIONS: GlobeLocation[] = [
  {
    id: 'br',
    code: 'BR',
    label: 'BR · São Paulo',
    city: 'São Paulo / Piracaia',
    country: 'Brazil',
    chapter: 'Home Base & Independent Full-Stack Product Engineering',
    lat: -23.05,
    lon: -46.36,
    color: '#38BDF8',
    coordinatesLabel: '23.05° S, 46.36° W',
  },
  {
    id: 'au',
    code: 'AU',
    label: 'AU · Melbourne',
    city: 'Melbourne',
    country: 'Australia',
    chapter: 'Graduate Certificate in IT • Kaplan Business School',
    lat: -37.81,
    lon: 144.96,
    color: '#FB7185',
    coordinatesLabel: '37.81° S, 144.96° E',
  },
  {
    id: 'jp',
    code: 'JP',
    label: 'JP · Tokyo',
    city: 'Tokyo / Mt. Fuji',
    country: 'Japan',
    chapter: 'Visited',
    lat: 35.36,
    lon: 138.72,
    color: '#A78BFA',
    coordinatesLabel: '35.36° N, 138.72° E',
  },
  {
    id: 'tw',
    code: 'TW',
    label: 'TW · Taipei',
    city: 'Taipei',
    country: 'Taiwan',
    chapter: 'Visited',
    lat: 25.03,
    lon: 121.56,
    color: '#2DD4BF',
    coordinatesLabel: '25.03° N, 121.56° E',
  },
  {
    id: 'ae',
    code: 'AE',
    label: 'AE · Dubai',
    city: 'Dubai',
    country: 'UAE',
    chapter: 'Visited',
    lat: 25.2,
    lon: 55.27,
    color: '#FBBF24',
    coordinatesLabel: '25.20° N, 55.27° E',
  },
  {
    id: 'za',
    code: 'ZA',
    label: 'ZA · Cape Town',
    city: 'Cape Town',
    country: 'South Africa',
    chapter: 'Visited',
    lat: -33.92,
    lon: 18.42,
    color: '#34D399',
    coordinatesLabel: '33.92° S, 18.42° E',
  },
  {
    id: 'it',
    code: 'IT',
    label: 'IT · Rome',
    city: 'Rome',
    country: 'Italy',
    chapter: 'Visited',
    lat: 41.9,
    lon: 12.5,
    color: '#F472B6',
    coordinatesLabel: '41.90° N, 12.50° E',
  },
];

export const TRAJECTORY_LOCATIONS: TrajectoryLocation[] = [
  {
    id: 'br',
    label: 'BR · HOME BASE',
    city: 'São Paulo / Piracaia',
    country: 'Brazil',
    chapter: 'Home Base & Independent Full-Stack Product Engineering',
    color: '#38BDF8',
    coordinatesLabel: '23.05° S, 46.36° W',
  },
  {
    id: 'au',
    label: 'AU · MELBOURNE',
    city: 'Melbourne',
    country: 'Australia',
    chapter: 'Graduate Certificate in IT • Kaplan Business School',
    color: '#FB7185',
    coordinatesLabel: '37.81° S, 144.96° E',
  },
];

export const GLOBE_ARCS: GlobeArc[] = [
  { id: 'br-au', from: 'br', to: 'au', color: '#38BDF8', primary: true },
  { id: 'br-za', from: 'br', to: 'za', color: '#34D399' },
  { id: 'za-ae', from: 'za', to: 'ae', color: '#FBBF24' },
  { id: 'ae-it', from: 'ae', to: 'it', color: '#F472B6' },
  { id: 'au-jp', from: 'au', to: 'jp', color: '#A78BFA' },
  { id: 'jp-tw', from: 'jp', to: 'tw', color: '#2DD4BF' },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'brazil-2026',
    locationId: 'br',
    period: '2026 • Now',
    title: 'Independent Full-Stack Product Engineer',
    locationOrOrg: 'São Paulo / Piracaia, Brazil',
    summary:
      'Back in Brazil after completing my studies in Australia, building and shipping Ninco, Rallies, and self-hosted infrastructure projects with a focus on independent full-stack product engineering and AI workflows.',
    accent: 'cyan',
    highlights: ['Ninco SaaS (30 days)', 'Rallies Platform', 'AI-Assisted Workflows'],
  },
  {
    id: 'melbourne-completed',
    locationId: 'au',
    period: 'Completed',
    title: 'Graduate Certificate in Information Technology',
    locationOrOrg: 'Kaplan Business School • Melbourne, AU',
    summary:
      'Completed my Graduate Certificate in Information Technology at Kaplan Business School in Melbourne, Australia — a finished chapter that broadened my engineering perspective before returning to Brazil.',
    accent: 'coral',
    highlights: ['Graduate Certificate in IT', 'Melbourne, Australia', 'Returned to Brazil'],
  },
  {
    id: 'starseg-2023-2025',
    locationId: 'br',
    period: '2023–2025',
    title: 'Full-Stack Developer @ Star Seg',
    locationOrOrg: 'Piracaia, Brazil',
    summary:
      'Led full-stack web development (Next.js + Node.js), relational database design, VPS deployments, Control iD facial recognition integrations, and Arduino/ESP32 prototypes.',
    accent: 'cyan',
    highlights: ['Next.js + Node.js', 'Control iD Biometrics', 'Arduino / ESP32 R&D'],
  },
  {
    id: 'interfatecs-2023-2024',
    locationId: 'br',
    period: '2023 & 2024',
    title: 'Interfatecs Programming Marathon Finalist',
    locationOrOrg: 'National Competitive Programming • Brazil',
    summary:
      'Competed against 250+ university teams across Brazil, reaching the finals twice and securing 5th Place overall in 2024.',
    accent: 'coral',
    highlights: ['250+ University Teams', '2x National Finalist', '5th Place Overall (2024)'],
  },
  {
    id: 'fatec-2022-2024',
    locationId: 'br',
    period: '2022–2024',
    title: 'B.Sc. in Systems Analysis & Development',
    locationOrOrg: 'FATEC Bragança Paulista',
    summary:
      'Graduated with strong foundations in software engineering, algorithms, and database systems.',
    accent: 'cyan',
    highlights: ['Software Engineering', 'Algorithms & Data Structures', 'Database Systems'],
  },
  {
    id: 'etec-freelance-2020-2023',
    locationId: 'br',
    period: '2020–2023',
    title: 'Freelance Web Developer & ETEC Technical Degree',
    locationOrOrg: 'Brazil',
    summary:
      'Delivered custom business websites (HTML/CSS/JS/PHP/WordPress) and built an Environmental Crime Reporting mobile app (React Native).',
    accent: 'coral',
    highlights: ['Client Web Systems', 'React Native Mobile App', 'ETEC Technical Degree'],
  },
];

export const BEYOND_ITEMS: BeyondItem[] = [
  {
    id: 'table-tennis',
    emoji: '🏓',
    title: 'Table Tennis',
    description: 'Competitive player and coach — always down for a fast-paced rally.',
    accent: 'coral',
  },
  {
    id: 'global-explorer',
    emoji: '🌏',
    title: 'Global Explorer',
    description:
      'I love traveling and exploring new cultures, languages, and food — having visited places like Brazil, Australia, Japan, Taiwan, Dubai, South Africa, and Italy.',
    accent: 'cyan',
  },
  {
    id: 'self-hosted',
    emoji: '🖥️',
    title: 'Self-Hosted Tinkerer',
    description:
      'Running custom Docker containers, CI/CD pipelines, and side projects on bare-metal VPS instances (including this very site!).',
    accent: 'coral',
  },
];

export const FOOTER_COPY = {
  headline: 'Have an idea, a project, or want to talk tech?',
  subcopy:
    'Always open to discussing full-stack engineering roles, SaaS architecture, AI workflows, IoT experiments, or a match at the table tennis club.',
  toastText: 'Copied to clipboard!',
  vpsBadge: 'Self-hosted on VPS • Docker + Nginx Alpine',
} as const;
