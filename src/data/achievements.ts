import { MEDIA_ASSETS } from '../assets/textures';

export type AchievementCategory = 'Hackathons' | 'AI & Graph' | 'Programs & Bootcamps';

export interface AchievementItem {
  id: string;
  windowFilename: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  category: AchievementCategory;
  credentialId?: string;
  description: string;
  imageUrl: string;
  featuredInXpDesktop: boolean;
  desktopPos: {
    top: string;
    left: string;
    width: string;
    rotate: number;
    zIndex: number;
  };
}

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'manus-innovation',
    windowFilename: 'Manus_Innovation.png',
    title: 'Certificate of Human-AI Innovation',
    issuer: 'Manus AI · Quad AI Bangalore',
    date: 'November 28, 2026',
    year: '2026',
    category: 'AI & Graph',
    description:
      'Awarded for demonstrated excellence in creating innovative virtual tools and use cases through Human-AI collaboration at Build with Manus at Quad AI, Bangalore. Signed by Red Xiao, CEO & Co-founder of Manus.',
    imageUrl: MEDIA_ASSETS.certificates.manus,
    featuredInXpDesktop: true,
    desktopPos: { top: '12%', left: '3%', width: '25%', rotate: -2, zIndex: 2 },
  },
  {
    id: 'google-gsa',
    windowFilename: 'Google_GSA_2026.png',
    title: 'Google Student Ambassador — Build Your Fest Stall',
    issuer: 'Google Student Ambassador Program 2026',
    date: 'October 10, 2026',
    year: '2026',
    category: 'Programs & Bootcamps',
    description:
      'Recognized for active participation in the Product Trial organised under the Google Student Ambassador Program 2026 and bringing a unique brand idea to life using Gemini and Nano Banana.',
    imageUrl: MEDIA_ASSETS.certificates.googleGsa,
    featuredInXpDesktop: true,
    desktopPos: { top: '4%', left: '30%', width: '28%', rotate: 1, zIndex: 3 },
  },
  {
    id: 'neo4j-build-sprint',
    windowFilename: 'Neo4j_Build_Sprint.png',
    title: 'Neo4j Graph Builder: Build Sprint, Bengaluru',
    issuer: 'hackFront India × Neo4j · Quad AI',
    date: 'October 17, 2026 (Issued Nov 2, 2026)',
    year: '2026',
    category: 'AI & Graph',
    credentialId: 'ct2tsw5dlcvt',
    description:
      'Hands-on building and exploration of Graph + AI and Agent Memory at Quad AI School of Technology and Management, Bengaluru, with track partners Neo4j, Arduino, Sarvam, and ArgosX.',
    imageUrl: MEDIA_ASSETS.certificates.neo4jBuildSprint,
    featuredInXpDesktop: true,
    desktopPos: { top: '8%', left: '61%', width: '26%', rotate: 2, zIndex: 2 },
  },
  {
    id: 'bharat-builds-aws',
    windowFilename: 'Bharat_Builds_AWS.png',
    title: 'Bharat Builds Tour — First Commit',
    issuer: 'WeMakeDevs × AWS',
    date: 'September 20, 2026',
    year: '2026',
    category: 'Hackathons',
    credentialId: 'S2EKRTTKY8',
    description:
      'Certificate of Participation for shipping a project during First Commit, Event 01 of the Bharat Builds Tour hackathon series by WeMakeDevs with AWS. Signed by Kunal Kushwaha.',
    imageUrl: MEDIA_ASSETS.certificates.bharatBuildsAws,
    featuredInXpDesktop: true,
    desktopPos: { top: '44%', left: '14%', width: '27%', rotate: -1, zIndex: 4 },
  },
  {
    id: 'agenthon-2026',
    windowFilename: 'Agenthon_2026.png',
    title: 'AGENTHON 2026 — Final Project Completion',
    issuer: 'AGENTHON 2026 Organising Team',
    date: 'September 27, 2026',
    year: '2026',
    category: 'Hackathons',
    description:
      'Successfully completed the final project submission for AGENTHON 2026 — building AI agent solutions under the Build / Solve / Innovate track.',
    imageUrl: MEDIA_ASSETS.certificates.agenthon,
    featuredInXpDesktop: true,
    desktopPos: { top: '40%', left: '44%', width: '29%', rotate: 1.5, zIndex: 5 },
  },
  {
    id: 'revhack-2026',
    windowFilename: 'REVHACK_2026.png',
    title: 'REVHACK 2026 Hackathon',
    issuer: 'EYFI · Polygnan Foundation',
    date: 'October 26, 2026',
    year: '2026',
    category: 'Hackathons',
    credentialId: '011876da-da07-4e34-99d6',
    description:
      'Certificate of Participation in REVHACK 2026 (Build · Ship · Grow), turning rapid product ideas into working software.',
    imageUrl: MEDIA_ASSETS.certificates.revHack,
    featuredInXpDesktop: true,
    desktopPos: { top: '38%', left: '74%', width: '23%', rotate: -2, zIndex: 3 },
  },
  {
    id: 'neo4j-graphrag',
    windowFilename: 'Neo4j_GraphRAG.png',
    title: 'GraphRAG Hackathon Attendance',
    issuer: 'Neo4j GraphAcademy',
    date: 'October 16, 2026',
    year: '2026',
    category: 'AI & Graph',
    credentialId: '638c99c8-0621-48ae-b986-c915776effef',
    description:
      'Neo4j GraphAcademy Learning & Certification attendance for building knowledge-graph-backed Retrieval-Augmented Generation workflows.',
    imageUrl: MEDIA_ASSETS.certificates.neo4jGraphRag,
    featuredInXpDesktop: true,
    desktopPos: { top: '66%', left: '4%', width: '25%', rotate: 1, zIndex: 3 },
  },
  {
    id: 'tinyfish-ignite',
    windowFilename: 'TinyFish_Hackathon.png',
    title: 'SWIM WITH TINYFISH Hackathon',
    issuer: 'Ignite Room · TinyFish',
    date: '2026',
    year: '2026',
    category: 'Hackathons',
    description:
      'Active participation in the Swim with TinyFish hackathon organized by Ignite Room.',
    imageUrl: MEDIA_ASSETS.certificates.tinyFish,
    featuredInXpDesktop: false,
    desktopPos: { top: '65%', left: '34%', width: '24%', rotate: -1, zIndex: 2 },
  },
  {
    id: 'vedam-alexa',
    windowFilename: 'Alexa_Bootcamp.png',
    title: 'Build Your Own Alexa Voice Assistant Bootcamp',
    issuer: 'Vedam School of Technology',
    date: 'July 27, 2026',
    year: '2026',
    category: 'Programs & Bootcamps',
    credentialId: '3a91e986-c429-4477-b76c-9a8a14ea4534',
    description:
      'Completed hands-on voice assistant engineering bootcamp conducted by Vedam School of Technology.',
    imageUrl: MEDIA_ASSETS.certificates.vedamAlexa,
    featuredInXpDesktop: false,
    desktopPos: { top: '64%', left: '62%', width: '24%', rotate: 2, zIndex: 2 },
  },
];

export const ACHIEVEMENT_CATEGORIES: Array<'All' | AchievementCategory> = [
  'All',
  'Hackathons',
  'AI & Graph',
  'Programs & Bootcamps',
];
