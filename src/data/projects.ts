import { MEDIA_ASSETS } from '../assets/textures';

export type ProjectCategory = 'AI & Agents' | 'Web Platforms' | 'Games';

export type ProjectStatus =
  | 'Built Prototype'
  | 'Platform Concept'
  | 'Early Game Build'
  | 'Verify Status Before Publishing';

export interface ProjectItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortOrg: string;
  orgBadgeText: string;
  period: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusNote?: string;
  featuredOnHome: boolean;
  artifactVariant: 'sleeve-card' | 'foil-pack' | 'hardcover-book';
  tiltDeg: number;
  summary: string;
  overview: string;
  role: string;
  technologies: string[];
  highlights: string[];
  skills: Array<{ label: string; tone: 0 | 1 | 2 | 3 }>;
  imageUrl?: string;
  secondaryImageUrl?: string;
  imageLabels?: [string, string];
  /** Add verified repository URL when published; leave undefined if not yet public */
  repoUrl?: string;
  /** Add verified live deployment URL when hosted; leave undefined if local/offline */
  liveUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'kirana-ai',
    number: '01',
    slug: 'kirana-ai',
    title: 'KiranaAI',
    shortOrg: 'AI Bookkeeping Agent',
    orgBadgeText: 'KiranaAI',
    period: '2026',
    category: 'AI & Agents',
    status: 'Built Prototype',
    featuredOnHome: true,
    artifactVariant: 'sleeve-card',
    tiltDeg: -2,
    summary:
      'AI bookkeeping agent for Indian kirana shopkeepers. Understands Hinglish credit messages, tracks dues and records payments.',
    overview:
      'Designed around everyday shopkeeper workflows in India where credit (udhaar) and payments are communicated in Hinglish or Hindi. KiranaAI translates natural chat and voice commands into structured ledger actions backed by serverless Python services and DynamoDB.',
    role: 'AI Agent & Full-Stack Builder',
    technologies: ['Python', 'FastAPI', 'AWS Lambda', 'DynamoDB', 'Bedrock'],
    highlights: [
      'Parses Hinglish credit and payment entries into structured tool actions (add credit, check dues, record payment, prepare reminder).',
      'Maintains per-customer balances and total pending udhaar inside DynamoDB via FastAPI and AWS Lambda endpoints.',
      'Uses Amazon Bedrock models for multilingual intent interpretation alongside a guided 4-step shopkeeper interface.',
    ],
    skills: [
      { label: 'Python & FastAPI', tone: 0 },
      { label: 'AWS Lambda & Bedrock', tone: 2 },
      { label: 'DynamoDB', tone: 3 },
    ],
    imageUrl: MEDIA_ASSETS.projects.kiranaAi,
  },
  {
    id: 'castora',
    number: '02',
    slug: 'castora-pro',
    title: 'Castora Pro',
    shortOrg: 'Cross-Platform Screen Casting',
    orgBadgeText: 'Castora Pro',
    period: '2026',
    category: 'Web Platforms',
    status: 'Built Prototype',
    featuredOnHome: true,
    artifactVariant: 'foil-pack',
    tiltDeg: 2,
    summary:
      'Cross-platform local-network screen-casting system for macOS and Android.',
    overview:
      'Built to explore low-friction screen sharing over a local network between macOS hosts and Android receivers. Combines native Apple capture APIs and mobile receivers with a clean studio workspace for managing rooms and connected displays.',
    role: 'System & UI Developer',
    technologies: ['Swift', 'SwiftUI', 'Kotlin', 'WebRTC', 'ScreenCaptureKit'],
    highlights: [
      'Captures macOS displays natively with ScreenCaptureKit inside a Swift and SwiftUI host interface.',
      'Streams peer-to-peer screen sessions over local Wi-Fi using WebRTC to Kotlin-based Android receivers.',
      'Provides a room-code workflow in the studio controller to organize active screens and connected devices.',
    ],
    skills: [
      { label: 'Swift & SwiftUI', tone: 1 },
      { label: 'Kotlin & WebRTC', tone: 0 },
      { label: 'ScreenCaptureKit', tone: 2 },
    ],
    imageUrl: MEDIA_ASSETS.projects.castora,
  },
  {
    id: 'teammatch-ai',
    number: '03',
    slug: 'teammatch',
    title: 'teammatch',
    shortOrg: 'Graph-Powered Concept',
    orgBadgeText: 'teammatch',
    period: '2026',
    category: 'AI & Agents',
    status: 'Platform Concept',
    statusNote: 'Graph-powered platform concept exploring skill complementarity.',
    featuredOnHome: true,
    artifactVariant: 'sleeve-card',
    tiltDeg: -1.5,
    summary:
      'A graph-powered platform concept that helps students discover complementary teammates for projects and hackathons.',
    overview:
      'Explores how graph relationships between student builders, technical skills, and shared domains can replace random team-formation threads during hackathons. Built as an interactive concept interface showing balanced squad suggestions and rationale breakdowns.',
    role: 'Concept Designer & Frontend Builder',
    technologies: ['Neo4j', 'Graph Concept', 'React', 'TypeScript', 'UI Prototyping'],
    highlights: [
      'Models student skills, tracks, and collaboration interests as connected graph nodes to highlight complementary gaps.',
      'Visualizes balanced trio recommendations (for example pairing AI/ML, UI/UX, and Frontend roles) with transparent match explanations.',
      'Includes an interactive network view, sample profile loader, and API console prototype screen.',
    ],
    skills: [
      { label: 'Graph Discovery', tone: 0 },
      { label: 'React & TypeScript', tone: 1 },
      { label: 'Hackathon UX', tone: 3 },
    ],
    imageUrl: MEDIA_ASSETS.projects.teamMatchAi,
  },
  {
    id: 'ai-chess',
    number: '04',
    slug: 'ai-chess-game',
    title: 'AI Chess Game',
    shortOrg: 'Browser Strategy Build',
    orgBadgeText: 'AI Chess',
    period: '2026',
    category: 'Games',
    status: 'Built Prototype',
    featuredOnHome: true,
    artifactVariant: 'hardcover-book',
    tiltDeg: 1.5,
    summary: 'Browser-based chess application.',
    overview:
      'A dark-mode browser chess build packaged cleanly for repeatable local runs. Players can pick White or Black, choose opponent difficulty, inspect the algebraic move list, undo turns, and flip board orientation on demand.',
    role: 'Developer',
    technologies: ['Node.js', 'Docker'],
    highlights: [
      'Supports playing as White or Black against selectable Easy, Medium, and Hard computer opponent modes.',
      'Tracks turn order, algebraic move history, undo controls, and instant board orientation flipping in the browser.',
      'Containerized with Docker and served via Node.js for straightforward local setup.',
    ],
    skills: [
      { label: 'Node.js', tone: 0 },
      { label: 'Docker', tone: 3 },
      { label: 'Game Logic', tone: 2 },
    ],
    imageUrl: MEDIA_ASSETS.projects.aiChess,
  },
  {
    id: 'space-shooter',
    number: '05',
    slug: 'space-shooter',
    title: 'Space Shooter',
    shortOrg: 'First Browser Game',
    orgBadgeText: 'Space Shooter',
    period: '2025',
    category: 'Games',
    status: 'Early Game Build',
    featuredOnHome: true,
    artifactVariant: 'foil-pack',
    tiltDeg: -2,
    summary: 'My first browser game.',
    overview:
      'My first browser game project built directly in HTML to learn game loops, keyboard input handling, collision checks, and arcade wave pacing without external game engines.',
    role: 'Creator & Game Builder',
    technologies: ['HTML'],
    highlights: [
      'Built from scratch in HTML with keyboard controls for movement, lasers, rockets, and bombs.',
      'Features timed wave survival transitioning into boss waves with an on-screen best-score tracker.',
      'Includes both a retro arcade start screen and active HUD gameplay state.',
    ],
    skills: [
      { label: 'HTML', tone: 2 },
      { label: 'Arcade Loop', tone: 3 },
    ],
    imageUrl: MEDIA_ASSETS.projects.spaceShooterStart,
    secondaryImageUrl: MEDIA_ASSETS.projects.spaceShooterPlay,
    imageLabels: ['Title Screen', 'Active Gameplay'],
  },
  {
    id: 'scope-shield-ai',
    number: '06',
    slug: 'scope-shield-ai',
    title: 'Scope Shield AI',
    shortOrg: 'Freelancer Workflow Concept',
    orgBadgeText: 'Scope Shield AI',
    period: '2026',
    category: 'AI & Agents',
    status: 'Platform Concept',
    statusNote: 'Product concept in progress — screenshot and live repo not yet published.',
    featuredOnHome: true,
    artifactVariant: 'hardcover-book',
    tiltDeg: 1.5,
    summary: 'AI-powered revenue protection tool for freelancers.',
    overview:
      'An early product concept focused on helping independent freelancers spot out-of-scope client requests early, draft clear change-order summaries, and protect agreed project deliverables.',
    role: 'Product Concept & Builder',
    technologies: ['AI Workflows', 'Prompt Engineering', 'Scope Analysis'],
    highlights: [
      'Explores comparing incoming client messages against an agreed statement of work to flag scope creep.',
      'Focuses on generating polite, structured scope-change replies and deliverable summaries for solo builders.',
      'Currently documented as an active concept build while core screens and repositories are being prepared.',
    ],
    skills: [
      { label: 'AI Workflows', tone: 0 },
      { label: 'Scope Detection', tone: 1 },
    ],
  },
  {
    id: 'board-quiz',
    number: '07',
    slug: 'board-quiz',
    title: 'Board Quiz',
    shortOrg: 'Quad AI · Academic Study App',
    orgBadgeText: 'Board Quiz',
    period: '2026',
    category: 'Web Platforms',
    status: 'Verify Status Before Publishing',
    statusNote: 'CBSE Class 12 mock test application — verify implementation status before publishing.',
    featuredOnHome: true,
    artifactVariant: 'sleeve-card',
    tiltDeg: -1.5,
    summary:
      'CBSE Class 12 mock test application. Verify implementation status before publishing.',
    overview:
      'A study and mock-testing web application prototype for CBSE Class 12 Science students covering Physics (042), Chemistry (043), and Mathematics (041) with English, Gujarati, and Hindi medium selectors. Implementation completeness is marked for final verification before public release.',
    role: 'Student Builder',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Multilingual UI'],
    highlights: [
      'Organizes syllabus practice across Physics (042), Chemistry (043), and Mathematics (041) chapters.',
      'Includes an interface switcher for English, Gujarati, and Hindi language mediums.',
      'Flagged explicitly to verify full question bank and scoring implementation status prior to publishing.',
    ],
    skills: [
      { label: 'React & TypeScript', tone: 1 },
      { label: 'Multilingual UI', tone: 3 },
    ],
    imageUrl: MEDIA_ASSETS.projects.boardQuiz,
  },
];

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI & Agents',
  'Web Platforms',
  'Games',
];
