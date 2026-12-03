// SVG data-URI torn paper edges and vector ornaments inspired by the reference design

export const TORN_EDGE_BOTTOM_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 28' preserveAspectRatio='none'%3E%3Cpath fill='%23faf7ef' d='M0,0 L1200,0 L1200,14 L1175,20 L1140,12 L1102,22 L1065,13 L1030,21 L995,11 L956,22 L918,14 L876,20 L835,11 L798,23 L755,14 L718,19 L680,10 L642,22 L601,13 L564,21 L525,11 L486,23 L445,14 L405,20 L365,12 L322,22 L285,13 L244,21 L202,12 L162,22 L120,13 L82,20 L40,12 L0,19 Z'/%3E%3C/svg%3E")`;

export const TORN_EDGE_TOP_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 28' preserveAspectRatio='none'%3E%3Cpath fill='%23faf7ef' d='M0,28 L1200,28 L1200,12 L1168,6 L1132,16 L1095,5 L1054,15 L1018,7 L978,17 L938,6 L898,15 L858,8 L818,18 L778,6 L738,16 L695,7 L656,17 L614,5 L574,16 L534,8 L495,18 L454,6 L414,16 L372,8 L334,17 L292,6 L252,16 L212,7 L172,18 L130,6 L92,16 L52,8 L18,15 L0,10 Z'/%3E%3C/svg%3E")`;

export const MEDIA_ASSETS = {
  profile: {
    front: '/media/profile/maitrik.jpg',
    back: '/media/profile/maitrik-back.png',
  },
  projects: {
    castora: '/media/projects/castora.png',
    kiranaAi: '/media/projects/kirana-ai.png',
    boardQuiz: '/media/projects/board-quiz.png',
    teamMatchAi: '/media/projects/teammatch-ai.png',
    aiChess: '/media/projects/ai-chess.png',
    spaceShooterStart: '/media/projects/spaceshooter-01.png',
    spaceShooterPlay: '/media/projects/spaceshooter-02.png',
  },
  certificates: {
    manus: '/media/certificates/manus-innovation.png',
    googleGsa: '/media/certificates/google-gsa.png',
    neo4jBuildSprint: '/media/certificates/neo4j-build-sprint.png',
    neo4jGraphRag: '/media/certificates/neo4j-graphrag.png',
    agenthon: '/media/certificates/agenthon-2026.png',
    bharatBuildsAws: '/media/certificates/bharat-builds-aws.png',
    revHack: '/media/certificates/revhack-2026.png',
    tinyFish: '/media/certificates/tinyfish-ignite.png',
    vedamAlexa: '/media/certificates/vedam-alexa.png',
  },
} as const;
