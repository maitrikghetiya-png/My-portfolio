import { MEDIA_ASSETS } from '../assets/textures';
import { ACHIEVEMENTS_DATA, AchievementCategory, AchievementItem } from './achievements';

export type GalleryKind =
  | 'Certificates'
  | 'Project Screenshots'
  | 'Hackathon Photos'
  | 'Event Photos'
  | 'Development Process'
  | 'Creative Work';

export type GalleryFilterCategory =
  | 'All'
  | GalleryKind
  | AchievementCategory;

export interface GalleryItem {
  id: string;
  windowFilename: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  kind: GalleryKind;
  subCategory?: AchievementCategory;
  credentialId?: string;
  caption: string;
  imageUrl: string;
  aspectVariant: 'landscape' | 'wide' | 'square';
  featuredInXpDesktop: boolean;
  desktopPos?: {
    top: string;
    left: string;
    width: string;
    rotate: number;
    zIndex: number;
  };
}

/**
 * Verified Project Screenshots from /public/media/projects.
 * Note: Any hackathon/event photographs, development-process snaps, or personal creative
 * artwork placed in public/gallery/ can be appended here with their corresponding `kind`.
 * Items without a valid `imageUrl` are automatically omitted so no broken images appear.
 */
const PROJECT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-kirana-ai',
    windowFilename: 'KiranaAI_Agent.png',
    title: 'KiranaAI — Hinglish Bookkeeping Agent',
    issuer: 'Project Screenshot · AI & Agents',
    date: '2026',
    year: '2026',
    kind: 'Project Screenshots',
    caption:
      'Shopkeeper chat workspace and DynamoDB Udhaar Khata ledger processing Hinglish credit and payment entries via AWS Bedrock.',
    imageUrl: MEDIA_ASSETS.projects.kiranaAi,
    aspectVariant: 'landscape',
    featuredInXpDesktop: true,
    desktopPos: { top: '4%', left: '30%', width: '28%', rotate: 1, zIndex: 3 },
  },
  {
    id: 'gallery-castora-pro',
    windowFilename: 'Castora_Pro_Studio.png',
    title: 'Castora Pro — Multi-Screen Casting Studio',
    issuer: 'Project Screenshot · Cross-Platform',
    date: '2026',
    year: '2026',
    kind: 'Project Screenshots',
    caption:
      'Host control console for local-network screen sharing across macOS (ScreenCaptureKit) and Android (Kotlin/WebRTC).',
    imageUrl: MEDIA_ASSETS.projects.castora,
    aspectVariant: 'wide',
    featuredInXpDesktop: true,
    desktopPos: { top: '41%', left: '43%', width: '29%', rotate: 1.5, zIndex: 5 },
  },
  {
    id: 'gallery-teammatch',
    windowFilename: 'TeamMatch_Graph.png',
    title: 'teammatch — Hackathon Discovery Concept',
    issuer: 'Project Screenshot · Platform Concept',
    date: '2026',
    year: '2026',
    kind: 'Project Screenshots',
    caption:
      'Graph-powered student discovery concept matching complementary engineering and design skills for hackathons.',
    imageUrl: MEDIA_ASSETS.projects.teamMatchAi,
    aspectVariant: 'landscape',
    featuredInXpDesktop: false,
  },
  {
    id: 'gallery-ai-chess',
    windowFilename: 'AI_Chess_Board.png',
    title: 'AI Chess Game — Browser Interface',
    issuer: 'Project Screenshot · Games',
    date: '2026',
    year: '2026',
    kind: 'Project Screenshots',
    caption:
      'Dark-mode browser chess application packaged with Node.js and Docker featuring move history and difficulty selection.',
    imageUrl: MEDIA_ASSETS.projects.aiChess,
    aspectVariant: 'landscape',
    featuredInXpDesktop: false,
  },
  {
    id: 'gallery-space-shooter-title',
    windowFilename: 'SpaceShooter_Title.png',
    title: 'Space Shooter — Retro Title Screen',
    issuer: 'Project Screenshot · First HTML Game',
    date: '2025',
    year: '2025',
    kind: 'Project Screenshots',
    caption:
      'Title screen from Space Shooter, my first browser arcade game built directly in HTML.',
    imageUrl: MEDIA_ASSETS.projects.spaceShooterStart,
    aspectVariant: 'square',
    featuredInXpDesktop: false,
  },
  {
    id: 'gallery-space-shooter-live',
    windowFilename: 'SpaceShooter_Gameplay.png',
    title: 'Space Shooter — Live Wave Gameplay',
    issuer: 'Project Screenshot · First HTML Game',
    date: '2025',
    year: '2025',
    kind: 'Project Screenshots',
    caption:
      'Active arcade wave combat HUD with laser, rocket, and bomb controls running in the browser.',
    imageUrl: MEDIA_ASSETS.projects.spaceShooterPlay,
    aspectVariant: 'square',
    featuredInXpDesktop: true,
    desktopPos: { top: '38%', left: '74%', width: '22%', rotate: -2, zIndex: 3 },
  },
  {
    id: 'gallery-board-quiz',
    windowFilename: 'BoardQuiz_CBSE.png',
    title: 'Board Quiz — CBSE Class XII Prototype',
    issuer: 'Project Screenshot · Academic App',
    date: '2026',
    year: '2026',
    kind: 'Project Screenshots',
    caption:
      'Trilingual CBSE Class 12 mock-test interface prototype supporting English, Gujarati, and Hindi mediums (status under verification).',
    imageUrl: MEDIA_ASSETS.projects.boardQuiz,
    aspectVariant: 'wide',
    featuredInXpDesktop: false,
  },
];

const CERTIFICATE_GALLERY_ITEMS: GalleryItem[] = ACHIEVEMENTS_DATA.map((cert) => ({
  id: cert.id,
  windowFilename: cert.windowFilename,
  title: cert.title,
  issuer: cert.issuer,
  date: cert.date,
  year: cert.year,
  kind: 'Certificates',
  subCategory: cert.category,
  credentialId: cert.credentialId,
  caption: cert.description,
  imageUrl: cert.imageUrl,
  aspectVariant: 'landscape',
  featuredInXpDesktop:
    cert.id === 'manus-innovation' ||
    cert.id === 'neo4j-build-sprint' ||
    cert.id === 'bharat-builds-aws' ||
    cert.id === 'neo4j-graphrag',
  desktopPos: cert.desktopPos,
}));

// Combined verified gallery items (omit any entry lacking a real imageUrl)
export const GALLERY_ITEMS: GalleryItem[] = [
  ...CERTIFICATE_GALLERY_ITEMS,
  ...PROJECT_GALLERY_ITEMS,
].filter((item) => Boolean(item.imageUrl && item.imageUrl.trim().length > 0));

const POTENTIAL_CATEGORIES: GalleryFilterCategory[] = [
  'All',
  'Certificates',
  'Project Screenshots',
  'Hackathon Photos',
  'Event Photos',
  'Development Process',
  'Creative Work',
  'Hackathons',
  'AI & Graph',
  'Programs & Bootcamps',
];

// Only expose categories that actually have verified images so empty placeholder states are omitted
export const ACTIVE_GALLERY_CATEGORIES: GalleryFilterCategory[] = POTENTIAL_CATEGORIES.filter(
  (category) => {
    if (category === 'All') return GALLERY_ITEMS.length > 0;
    return GALLERY_ITEMS.some(
      (item) => item.kind === category || item.subCategory === category
    );
  }
);

export const achievementToGalleryItem = (cert: AchievementItem): GalleryItem => ({
  id: cert.id,
  windowFilename: cert.windowFilename,
  title: cert.title,
  issuer: cert.issuer,
  date: cert.date,
  year: cert.year,
  kind: 'Certificates',
  subCategory: cert.category,
  credentialId: cert.credentialId,
  caption: cert.description,
  imageUrl: cert.imageUrl,
  aspectVariant: 'landscape',
  featuredInXpDesktop: cert.featuredInXpDesktop,
  desktopPos: cert.desktopPos,
});
