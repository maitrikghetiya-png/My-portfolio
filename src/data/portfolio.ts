import { MEDIA_ASSETS } from '../assets/textures';

export type ParticipationType =
  | 'Academic Enrollment'
  | 'Event Participation'
  | 'Build Sprint Participation'
  | 'Hackathon Participation'
  | 'Product Trial Participation'
  | 'Bootcamp Participation';

export interface OrganizationMark {
  id: string;
  name: string;
  shortLabel: string;
  badgeCode: string;
  participationType: ParticipationType;
  subtitle: string;
  accentBg: string;
  accentText: string;
  tiltDeg: number;
  achievementId?: string;
}

export interface CreativeCapability {
  id: string;
  title: string;
  description: string;
  iconKey:
    | 'layout'
    | 'sparkles'
    | 'terminal'
    | 'globe'
    | 'bot'
    | 'palette'
    | 'zap'
    | 'trophy';
  tone: 0 | 1 | 2 | 3;
  filterCategory: 'All' | 'AI & Agents' | 'Web Platforms' | 'Games';
}

export interface SkillGroup {
  id: 'ai-agents' | 'fullstack-web' | 'games-interactive';
  title: string;
  tone: 0 | 1 | 2 | 3;
  color: string;
  skills: Array<{
    id: string;
    label: string;
    tone: 0 | 1 | 2 | 3;
    filterCategory: string;
  }>;
}

export interface TimelineEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
}

export const PORTFOLIO_OWNER = {
  fullName: 'Maitrik Ghetiya',
  displayName: 'Maitrik Ghetiya',
  firstName: 'Maitrik',
  handle: '@maitrikghetiya',
  headline: 'Frontend Developer',
  degree: 'B.Tech CSE (AI & ML)',
  institution: 'Quad AI School of Technology and Management',
  location: 'Bengaluru, Karnataka, India',
  statusLabel: 'Open to Work',
  availability: 'Open to Internships',
  email: 'maitrikghetiya@gmail.com',
  githubUrl: 'https://github.com/maitrikghetiya-png',
  repoUrl: 'https://github.com/maitrikghetiya-png/My-portfolio',
  avatarUrl: MEDIA_ASSETS.profile.front,
  lanyardBackUrl: MEDIA_ASSETS.profile.back,
  experienceHeading: 'Student & Project Builder Includes:',
  experienceBadge: 'Hackathons, AI Sprints & Academic Builds',
  heroGreeting: "Hey, I'm Maitrik!",
  heroHeadline: 'I build ideas into reality.',
  heroDescription:
    'Frontend Developer and AI/ML student exploring technology through real-world projects.',
  heroLocation: 'Bengaluru, India.',
  heroLocationShort: 'Bengaluru, India',
  heroAvailability: 'Open to Internships',
  aboutParagraph:
    'First-year B.Tech AI/ML student passionate about artificial intelligence, frontend development and problem-solving. Interested in learning through hackathons and building innovative products with code and AI.',
  bioParagraphs: [
    'Frontend Developer and AI/ML student exploring technology through real-world projects.',
    'First-year B.Tech CSE (AI & ML) student at Quad AI School of Technology and Management building frontend apps, Hinglish AI agents, Neo4j GraphRAG systems, and interactive web tools.',
  ],
  aboutLead:
    'First-year B.Tech CSE (AI & ML) student at Quad AI School of Technology and Management building frontend products and AI tools.',
  rotatingContactWords: ['Chat', 'Build Together', 'Brainstorm', 'Connect'],
} as const;

export const PARTICIPATED_ORGANIZATIONS: OrganizationMark[] = [
  {
    id: 'quad-ai',
    name: 'Quad AI School of Technology and Management',
    shortLabel: 'QUAD AI',
    badgeCode: 'QAI',
    participationType: 'Academic Enrollment',
    subtitle: 'First-Year B.Tech CSE (AI & ML) Student · Bengaluru',
    accentBg: '#172e50',
    accentText: '#ffffff',
    tiltDeg: -14,
    achievementId: 'neo4j-build-sprint',
  },
  {
    id: 'manus',
    name: 'Manus AI',
    shortLabel: 'manus',
    badgeCode: 'MNS',
    participationType: 'Event Participation',
    subtitle: 'Build with Manus Human-AI Innovation Event',
    accentBg: '#111111',
    accentText: '#ffffff',
    tiltDeg: 9,
    achievementId: 'manus-innovation',
  },
  {
    id: 'neo4j',
    name: 'Neo4j & hackFront India',
    shortLabel: 'neo4j',
    badgeCode: 'N4J',
    participationType: 'Build Sprint Participation',
    subtitle: 'Neo4j Graph Builder Sprint & GraphRAG Hackathon',
    accentBg: '#0b5394',
    accentText: '#ffffff',
    tiltDeg: -10,
    achievementId: 'neo4j-graphrag',
  },
  {
    id: 'google-gsa',
    name: 'Google Student Ambassador Program 2026',
    shortLabel: 'Google GSA',
    badgeCode: 'GSA',
    participationType: 'Product Trial Participation',
    subtitle: 'Build Your Fest Stall Edition — Gemini Trial',
    accentBg: '#ffffff',
    accentText: '#1a73e8',
    tiltDeg: 7,
    achievementId: 'google-gsa',
  },
  {
    id: 'aws-wemakedevs',
    name: 'WeMakeDevs × AWS',
    shortLabel: 'AWS × WMD',
    badgeCode: 'AWS',
    participationType: 'Hackathon Participation',
    subtitle: 'Bharat Builds Tour — First Commit Hackathon',
    accentBg: '#232f3e',
    accentText: '#ff9900',
    tiltDeg: -6,
    achievementId: 'bharat-builds-aws',
  },
  {
    id: 'agenthon-2026',
    name: 'AGENTHON 2026',
    shortLabel: 'Agenthon',
    badgeCode: 'AGN',
    participationType: 'Hackathon Participation',
    subtitle: 'AI Agent Hackathon — Final Project Submission',
    accentBg: '#1d4ed8',
    accentText: '#ffffff',
    tiltDeg: 5,
    achievementId: 'agenthon-2026',
  },
  {
    id: 'revhack-2026',
    name: 'EYFI · Polygnan Foundation',
    shortLabel: 'REVHACK',
    badgeCode: 'REV',
    participationType: 'Hackathon Participation',
    subtitle: 'REVHACK 2026 Hackathon Participant',
    accentBg: '#111827',
    accentText: '#f4d84a',
    tiltDeg: -4,
    achievementId: 'revhack-2026',
  },
  {
    id: 'tinyfish-ignite',
    name: 'Ignite Room · TinyFish',
    shortLabel: 'TinyFish',
    badgeCode: 'TNF',
    participationType: 'Hackathon Participation',
    subtitle: 'Swim with TinyFish Hackathon Participant',
    accentBg: '#0f766e',
    accentText: '#ffffff',
    tiltDeg: 4,
    achievementId: 'tinyfish-ignite',
  },
  {
    id: 'vedam-alexa',
    name: 'Vedam School of Technology',
    shortLabel: 'Vedam',
    badgeCode: 'VDM',
    participationType: 'Bootcamp Participation',
    subtitle: 'Build Your Own Alexa Voice Assistant Bootcamp',
    accentBg: '#3730a3',
    accentText: '#ffffff',
    tiltDeg: -5,
    achievementId: 'vedam-alexa',
  },
];

export const FEATURED_ORGANIZATIONS: OrganizationMark[] = PARTICIPATED_ORGANIZATIONS.slice(0, 4);

export const CREATIVE_CAPABILITIES: CreativeCapability[] = [
  {
    id: 'frontend-dev',
    title: 'Frontend development',
    description:
      'Building responsive user interfaces and reusable components with React, TypeScript, and Tailwind CSS.',
    iconKey: 'layout',
    tone: 0,
    filterCategory: 'Web Platforms',
  },
  {
    id: 'ai-assisted-dev',
    title: 'AI-assisted development',
    description:
      'Exploring LLM-assisted coding workflows and prompt iteration to build and test software ideas.',
    iconKey: 'sparkles',
    tone: 1,
    filterCategory: 'AI & Agents',
  },
  {
    id: 'python-prog',
    title: 'Python programming',
    description:
      'Writing Python scripts and API utilities for AI prototypes, data handling, and student projects.',
    iconKey: 'terminal',
    tone: 2,
    filterCategory: 'AI & Agents',
  },
  {
    id: 'web-app-dev',
    title: 'Web application development',
    description:
      'Structuring interactive multi-screen web apps, client state, and cloud-backed student projects.',
    iconKey: 'globe',
    tone: 3,
    filterCategory: 'Web Platforms',
  },
  {
    id: 'ai-agents-automation',
    title: 'AI agents and automation',
    description:
      'Experimenting with tool-calling agents, GraphRAG memory, and Hinglish voice-to-ledger workflows.',
    iconKey: 'bot',
    tone: 0,
    filterCategory: 'AI & Agents',
  },
  {
    id: 'ui-implementation',
    title: 'UI implementation',
    description:
      'Translating layout references, typography scales, and subtle motion into clean frontend code.',
    iconKey: 'palette',
    tone: 1,
    filterCategory: 'Web Platforms',
  },
  {
    id: 'rapid-prototyping',
    title: 'Rapid prototyping',
    description:
      'Turning rough sketches into testable browser demos during short build sprints and study projects.',
    iconKey: 'zap',
    tone: 2,
    filterCategory: 'Games',
  },
  {
    id: 'hackathon-dev',
    title: 'Hackathon project development',
    description:
      'Collaborating with student builders under tight event timelines to ship working project demos.',
    iconKey: 'trophy',
    tone: 3,
    filterCategory: 'All',
  },
];

export const SKILLS_NOTEBOOK_GROUPS: SkillGroup[] = [
  {
    id: 'ai-agents',
    title: 'AI & Agents',
    tone: 0,
    color: '#075e61',
    skills: [
      { id: 'bedrock-llms', label: 'Bedrock & LLMs', tone: 0, filterCategory: 'AI & Agents' },
      { id: 'graphrag-neo4j', label: 'GraphRAG & Neo4j', tone: 0, filterCategory: 'AI & Agents' },
      { id: 'agent-memory', label: 'Agent Memory', tone: 0, filterCategory: 'AI & Agents' },
      { id: 'hinglish-nlp', label: 'Voice & Hinglish NLP', tone: 3, filterCategory: 'AI & Agents' },
    ],
  },
  {
    id: 'fullstack-web',
    title: 'Frontend & Web',
    tone: 1,
    color: '#563167',
    skills: [
      { id: 'react-ts', label: 'React & TypeScript', tone: 1, filterCategory: 'Web Platforms' },
      { id: 'dynamodb', label: 'DynamoDB & Cloud', tone: 2, filterCategory: 'Web Platforms' },
      { id: 'webrtc-casting', label: 'Multi-Screen Casting', tone: 2, filterCategory: 'Web Platforms' },
      { id: 'ui-ux-systems', label: 'UI/UX Systems', tone: 1, filterCategory: 'Web Platforms' },
    ],
  },
  {
    id: 'games-interactive',
    title: 'Games & Play',
    tone: 3,
    color: '#213e89',
    skills: [
      { id: 'game-ai', label: 'Game AI & Minimax', tone: 3, filterCategory: 'Games' },
      { id: 'arcade-canvas', label: 'Canvas & Arcade Loops', tone: 2, filterCategory: 'Games' },
    ],
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'quad-ai-student',
    role: 'B.Tech CSE (AI & ML) — First-Year Student',
    organization: 'Quad AI School of Technology and Management',
    period: 'Present',
    location: 'Bengaluru, Karnataka, India',
    summary:
      'Focusing on computer science fundamentals, artificial intelligence, frontend engineering, and rapid project building alongside campus technical sprints.',
  },
  {
    id: 'hackathon-builder',
    role: 'Student & Hackathon Project Builder',
    organization: 'Agenthon · Neo4j Build Sprint · WeMakeDevs × AWS · REVHACK · TinyFish',
    period: '2026 Hackathons',
    location: 'Bengaluru & Remote',
    summary:
      'Built hands-on hackathon prototypes including KiranaAI, TeamMatch AI, GraphRAG workflows, and responsive frontend tools while collaborating with fellow student builders.',
  },
  {
    id: 'google-gsa-2026',
    role: 'Student Participant — Gemini Product Trial',
    organization: 'Google Student Ambassador Program 2026',
    period: 'October 2026',
    location: 'India',
    summary:
      'Participated in the Build Your Fest Stall Edition product trial, crafting and presenting a creative brand concept powered by Gemini.',
  },
];
