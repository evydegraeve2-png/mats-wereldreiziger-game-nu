import type { CollectibleDef, PlatformDef, PropDef, Vec3, WorldDefinition } from '@/data/types';
import {
  bouncyPad,
  bridge,
  coinLine,
  collectible,
  ladder,
  lasersFor,
  lift,
  movingPlatform,
  obbyStretch,
  secretWall,
  spinningDisc,
  studsFor,
  prop,
  rotatingBar,
  scatterProps,
  staticPlatform,
  vanishingTile,
} from '@/worlds/builders';

/**
 * TURKIJE - Antalya, Pamukkale en Cappadocie
 * ==========================================
 * De reis die Mats samen met papa Bruno maakte.
 *
 *  1. Antalya: over de rotsen naast de Duden-waterval
 *  2. Pamukkale: de witte kalkterrassen omhoog
 *  3. Cappadocie: door het rotslandschap naar de luchtballonnen
 *
 * Wil je de wereld langer of korter? Pas alleen STAGES aan; alles wat
 * erna komt wordt uit de vorige positie berekend en schuift mee.
 */

const ROCK = '#c98f5c';
const ROCK_ACCENT = '#a06b3c';
const CHALK = '#f4efe4';
const CHALK_ACCENT = '#d8cfbc';
const POOL = '#5fc9d6';
const RED = '#e30a17';
const GOLD = '#e6b455';
const WHITE = '#f6f2e7';

/** Aantal obby-stages per lang stuk. */
const STAGES = 20;

function endOf(stretch: readonly PlatformDef[]): Vec3 {
  return stretch[stretch.length - 1].position;
}

function atStage(stretch: readonly PlatformDef[], i: number): Vec3 {
  return stretch[Math.min(Math.max(i, 0), stretch.length - 1)].position;
}

/* ----------------- Pamukkale: de witte kalkterrassen ---------------- */

const stretchPamukkale = obbyStretch({
  prefix: 'tr-a',
  from: [0, 3.2, 58],
  stages: STAGES,
  // Wit kalksteen met de blauwe thermaalbekkens ertussen.
  palette: [CHALK, '#dff2f5', '#bfe4ea', '#f0e8d8'],
  accent: CHALK_ACCENT,
  hazard: '#e8dcc8',
  moving: POOL,
  bouncy: POOL,
});

const [, pamukkaleEndY, pamukkaleEndZ] = endOf(stretchPamukkale);

const p6 = { y: pamukkaleEndY + 0.26, z: pamukkaleEndZ + 6 };
const p6b = { y: p6.y + 0.4, z: p6.z + 5 };
const p6c = { y: p6b.y + 0.4, z: p6b.z + 5 };
const p7 = { y: p6c.y + 0.4, z: p6c.z + 4.5 };
const p8 = { y: p7.y + 2.6, z: p7.z + 4.5 };

const TILE_COUNT = 4;
const tileY = p8.y + 0.2;
const tileZ = (i: number) => p8.z + 6 + i * 3;

/* ------------------ Cappadocie: het rotslandschap ------------------- */

const stretchCappadocie = obbyStretch({
  prefix: 'tr-b',
  from: [0, tileY + 0.4, tileZ(TILE_COUNT - 1) + 6],
  stages: STAGES,
  // Rotskegels bij zonsopgang, met ballonkleuren ertussen.
  palette: [ROCK, '#e8763f', '#f2c14e', '#d99a6c'],
  accent: ROCK_ACCENT,
  hazard: '#d8b48c',
  moving: '#8f5c34',
  bouncy: RED,
});

const [, cappaEndY, cappaEndZ] = endOf(stretchCappadocie);

const p13 = { y: cappaEndY + 0.46, z: cappaEndZ + 6 };
const p14 = { y: p13.y + 0.6, z: p13.z + 7 };
const finish = { y: p14.y + 3.6, z: p14.z + 7 };

/** De opening: meteen afwisseling en kleur, niet pas verderop. */
const intro: PlatformDef[] = [
  staticPlatform('tr-step', [0, 0.2, 21], [8, 0.4, 3], ROCK, ROCK_ACCENT),
  staticPlatform('tr-p1', [0, 0.5, 26], [8, 1, 8], RED, ROCK_ACCENT),

  // Afbrokkelende kalkrand met rode rand eromheen.
  vanishingTile('tr-p1b', [0, 0.9, 31], [2.6, 0.6, 2.6], CHALK_ACCENT, 0.7, 2.5),

  staticPlatform('tr-p2', [0, 1.1, 35], [4.5, 1, 4], '#f2c14e', ROCK_ACCENT),

  // Houten vlot in de baai waar de Duden-waterval in zee stort.
  movingPlatform('tr-p3', [-3.5, 1.7, 40], [3.5, 1.7, 40], [3.5, 0.8, 3.5], '#8f5c34', 5),

  // Draaiend rad boven het water.
  spinningDisc('tr-p3b', [0, 2.1, 45], [4.6, 0.7, 4.6], POOL, 0.5),

  // --- Checkpoint op de rotspunt ------------------------------------
  staticPlatform('tr-p4', [0, 2.3, 49.5], [4.5, 1, 4], ROCK, ROCK_ACCENT),

  // --- Pamukkale: smalle rand langs het thermaalbad -----------------
  // De rand eindigt vlak vóór het lange stuk (dat op z=58 begint).
  bridge('tr-p5', [0, 2.7, 54], [1.6, 0.4, 6], CHALK_ACCENT),
];

const platforms: PlatformDef[] = [
  // --- Antalya: van het strand de rotsen op -------------------------
  ...intro,

  // Lasers, noppen en een ladder al in de opening.
  ...lasersFor(intro, { every: 2, color: '#ff2d55' }),
  ...studsFor(intro),
  staticPlatform('tr-intro-ladder-foot', [5.6, 0.5, 26], [3.6, 0.8, 3.6], ROCK, ROCK_ACCENT),
  ...ladder('tr-intro-ladder', [5.6, 0.9, 26], 5, '#8f5c34'),
  staticPlatform('tr-intro-ledge', [5.6, 6.2, 26], [3.2, 0.6, 3.2], ROCK, GOLD),

  // De lange klim over de witte kalkterrassen.
  ...stretchPamukkale,

  staticPlatform('tr-p6', [0, p6.y, p6.z], [5, 1, 5], CHALK, CHALK_ACCENT),

  // Kalkterras dat op het warme water deint.
  movingPlatform(
    'tr-p6b',
    [-3.5, p6b.y, p6b.z],
    [3.5, p6b.y, p6b.z],
    [3.5, 0.8, 3.5],
    POOL,
    4.2,
  ),
  staticPlatform('tr-p6c', [0, p6c.y, p6c.z], [4.5, 1, 4], CHALK, CHALK_ACCENT),

  // --- Warmwaterbron schiet je omhoog -------------------------------
  bouncyPad('tr-p7', [0, p7.y, p7.z], [2.6, 0.6, 3], POOL, 15),
  staticPlatform('tr-p8', [0, p8.y, p8.z], [5, 1, 5], CHALK, CHALK_ACCENT),

  // Draaiende molenwiek boven het terras.
  rotatingBar('tr-obst-1', [0, p8.y + 1.1, p8.z], [9, 0.6, 0.8], ROCK_ACCENT, 1.3),

  // --- Kalkranden die snel afbrokkelen ------------------------------
  vanishingTile('tr-p9', [0, tileY, tileZ(0)], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p10', [0, tileY, tileZ(1)], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p11', [0, tileY, tileZ(2)], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p12', [0, tileY, tileZ(3)], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),

  // Door het rotslandschap van Cappadocie.
  ...stretchCappadocie,

  // --- Cappadocie: quizplein tussen de rotswoningen -----------------
  staticPlatform('tr-p13', [0, p13.y, p13.z], [6, 1, 5], ROCK, ROCK_ACCENT),

  // --- Ballonmand brengt je naar boven ------------------------------
  lift('tr-p14', [0, p14.y, p14.z], 3.5, [4, 0.8, 4], '#8f5c34', 8),

  // --- Uitkijkpunt bij zonsopgang (finish) --------------------------
  staticPlatform('tr-p15', [0, finish.y, finish.z], [12, 1, 9], ROCK, GOLD),

  staticPlatform('tr-rail-l', [-6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),
  staticPlatform('tr-rail-r', [6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),

  // Laserstralen in de gaten.
  ...lasersFor(stretchPamukkale, { color: '#4fd1ff' }),
  ...lasersFor(stretchCappadocie, { color: '#ff9f0a' }),

  // Legonoppen op de brede blokken.
  ...studsFor(stretchPamukkale),
  ...studsFor(stretchCappadocie),

  // Geheime muren met munten erachter.
  secretWall('tr-secret-1', [4.6, atStage(stretchPamukkale, 12)[1] + 1.4, atStage(stretchPamukkale, 12)[2]], [2.6, 2.6, 0.5], CHALK),
  secretWall('tr-secret-2', [-4.6, atStage(stretchCappadocie, 8)[1] + 1.4, atStage(stretchCappadocie, 8)[2]], [2.6, 2.6, 0.5], ROCK),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  ...intro.map((p) => p.id),
  ...stretchPamukkale.map((p) => p.id),
  'tr-p6',
  'tr-p6b',
  'tr-p6c',
  'tr-p7',
  'tr-p8',
  'tr-p9',
  'tr-p10',
  'tr-p11',
  'tr-p12',
  ...stretchCappadocie.map((p) => p.id),
  'tr-p13',
  'tr-p14',
  'tr-p15',
];

/** Checkpointvlag op een bepaalde stage van een obby-reeks. */
function stageCheckpoint(id: string, stretch: readonly PlatformDef[], stage: number, label: string) {
  const [x, y, z] = atStage(stretch, stage);
  return { id, position: [x, y + 0.5, z] as Vec3, label };
}

/** Quizpoort vlak achter een checkpoint. */
function stageGate(
  id: string,
  stretch: readonly PlatformDef[],
  stage: number,
  label: string,
  quizId: string,
  color: string,
) {
  const [x, y, z] = atStage(stretch, stage);
  return {
    id,
    position: [x, y + 0.5, z + 2.5] as Vec3,
    label,
    requirement: { type: 'quiz' as const, quizId },
    color,
  };
}

function starAt(id: string, stretch: readonly PlatformDef[], stage: number): CollectibleDef {
  // De ster volgt de rijbaan van het platform, want de obby slingert.
  const [x, y, z] = atStage(stretch, stage);
  return collectible(id, 'star', [x, y + 1.5, z]);
}

const quarter = Math.floor(STAGES / 4);
const half = Math.floor(STAGES / 2);
const threeQuarter = Math.floor((STAGES * 3) / 4);

const collectibles: CollectibleDef[] = [
  // Acht wereldsterren: de hoofdmissie.
  collectible('tr-star-1', 'star', [0, 2.1, 26]),
  collectible('tr-star-2', 'star', [0, 4.0, 43]),
  starAt('tr-star-3', stretchPamukkale, quarter),
  starAt('tr-star-4', stretchPamukkale, half),
  starAt('tr-star-5', stretchPamukkale, threeQuarter),
  collectible('tr-star-6', 'star', [0, p8.y + 1.5, p8.z]),
  starAt('tr-star-7', stretchCappadocie, quarter),
  starAt('tr-star-8', stretchCappadocie, threeQuarter),

  ...coinLine('tr-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('tr-coin-b', [0, 2.0, 27], [0, 2.6, 34], 4),
  ...coinLine('tr-coin-c', [0, 3.8, 46], [0, 3.8, 52], 4),
  ...coinLine(
    'tr-coin-d',
    [0, 4.4, 63],
    [0, pamukkaleEndY + 1.3, pamukkaleEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine('tr-coin-e', [0, tileY + 1.2, tileZ(0)], [0, tileY + 1.2, tileZ(3)], 4),
  ...coinLine(
    'tr-coin-f',
    [0, tileY + 1.8, tileZ(3) + 11],
    [0, cappaEndY + 1.3, cappaEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine(
    'tr-coin-g',
    [-4, finish.y + 1.5, finish.z - 2],
    [4, finish.y + 1.5, finish.z - 2],
    4,
    2,
  ),

  // Achter de geheime muren.
  collectible('tr-secret-coin-1', 'coin', [6.4, atStage(stretchPamukkale, 12)[1] + 1.2, atStage(stretchPamukkale, 12)[2]], 5),
  collectible('tr-secret-coin-2', 'coin', [-6.4, atStage(stretchCappadocie, 8)[1] + 1.2, atStage(stretchCappadocie, 8)[2]], 5),
];

const props: PropDef[] = [
  // Antalya: witte hotels en de oude haven.
  prop('tr-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f7f2e6', accent: RED }),
  prop('tr-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#f2ead8', accent: ROCK_ACCENT }),
  prop('tr-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#f7f2e6', accent: '#2f6f8f' }),
  prop('tr-sign-start', 'sign', [-5, 0, -14], { label: 'Antalya', color: RED }),
  prop('tr-flag', 'flag', [7, 0, -20], { color: RED }),
  prop('tr-sign-pamukkale', 'sign', [-6, 3.7, 52], { label: 'Pamukkale', color: '#4f9fb0' }),
  prop('tr-sign-cappadocie', 'sign', [-6, p13.y + 0.5, p13.z - 3], {
    label: 'Cappadocië',
    color: ROCK_ACCENT,
  }),

  // Cappadocie: rotskegels en cactussen, ver buiten de looplijn.
  ...scatterProps('tr-cone-l', 'obelisk', 6, { x: [-30, -10], z: [90, 118], y: 0 }, { color: ROCK }),
  ...scatterProps('tr-cone-r', 'obelisk', 6, { x: [10, 30], z: [90, 118], y: 0 }, { color: ROCK }),
  ...scatterProps('tr-cactus-l', 'cactus', 5, { x: [-28, -10], z: [0, 40], y: 0 }, { color: '#5f8f4a' }),
  ...scatterProps('tr-cactus-r', 'cactus', 5, { x: [10, 28], z: [0, 40], y: 0 }, { color: '#5f8f4a' }),

  // De luchtballonnen: parasols hoog in de lucht boven de finish.
  prop('tr-balloon-1', 'parasol', [-18, finish.y + 5, finish.z - 12], { scale: 2.6, color: RED }),
  prop('tr-balloon-2', 'parasol', [16, finish.y + 8, finish.z - 4], { scale: 3, color: '#f2c14e' }),
  prop('tr-balloon-3', 'parasol', [-22, finish.y + 11, finish.z + 4], { scale: 2.8, color: '#4f9fb0' }),
  prop('tr-balloon-4', 'parasol', [20, finish.y + 3, finish.z + 8], { scale: 2.4, color: '#e4572e' }),
  prop('tr-balloon-5', 'parasol', [-12, finish.y + 15, finish.z + 12], { scale: 3.2, color: '#7b6cd9' }),

  prop('tr-boat-1', 'boat', [-16, -1, 30], { scale: 1.4, color: '#f2f2f2', accent: RED }),
  prop('tr-boat-2', 'boat', [18, -1, 58], { scale: 1.2, color: '#f7f2e0', accent: '#2f6f8f' }),

  prop('tr-torch-1', 'torch', [-5, finish.y + 0.5, finish.z - 4], { color: GOLD }),
  prop('tr-torch-2', 'torch', [5, finish.y + 0.5, finish.z - 4], { color: GOLD }),
];

export const TURKEY_WORLD: WorldDefinition = {
  id: 'turkey',
  name: 'Turkije',
  subtitle: 'Antalya, Pamukkale en Cappadocië',
  order: 5,
  unlockedBy: 'croatia',
  description:
    'De reis met papa Bruno. Klim langs de Düden-waterval, beklim de witte kalkterrassen van Pamukkale en kijk uit over de luchtballonnen van Cappadocië.',
  flag: {
    direction: 'horizontal',
    bands: [RED, RED],
    emblem: { color: '#ffffff', shape: 'star' },
  },
  badgeId: 'badge-turkey',
  stampLabel: 'CAPPADOCIË · TURKIJE',
  missionIds: [
    'turkey-stars',
    'turkey-checkpoint',
    'turkey-quiz',
    'turkey-balloons',
    'turkey-talk-bruno',
    'turkey-terraces',
    'turkey-quiz-pamukkale',
    'turkey-quiz-taal',
    'turkey-quiz-rekenen',
  ],
  quizIds: [
    'quiz-turkey-pamukkale',
    'quiz-turkey-1',
    'quiz-turkey-taal',
    'quiz-rekenen-turkey',
  ],
  npcs: [{ npcId: 'npc-papa-bruno', position: [5, 0, -13], rotationY: Math.PI }],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'desert',
  sky: {
    top: '#e8763f',
    bottom: '#ffd9a0',
    fog: '#ffdcb0',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#ffdca8',
    ambient: 0.82,
    sunIntensity: 1.2,
    sunPosition: [20, 30, 80],
  },
  ground: {
    color: '#d9b083',
    size: [76, 60],
    y: 0,
    water: { color: POOL, y: -1.2 },
  },
  platforms,
  route,
  props,
  collectibles,
  checkpoints: [
    { id: 'cp-turkey-1', position: [0, 2.8, 49.5], label: 'Rotsvlag' },
    stageCheckpoint('cp-turkey-terras-1', stretchPamukkale, 5, 'Terras, eerste bekken'),
    stageCheckpoint('cp-turkey-terras-2', stretchPamukkale, 10, 'Terras, halverwege'),
    stageCheckpoint('cp-turkey-terras-3', stretchPamukkale, 15, 'Terras, bovenste bekken'),
    { id: 'cp-turkey-2', position: [0, p8.y + 0.5, p8.z], label: 'Terrasvlag' },
    stageCheckpoint('cp-turkey-rots-1', stretchCappadocie, 5, 'Rotsen, eerste kegel'),
    stageCheckpoint('cp-turkey-rots-2', stretchCappadocie, 10, 'Rotsen, halverwege'),
    stageCheckpoint('cp-turkey-rots-3', stretchCappadocie, 15, 'Rotsen, laatste kegel'),
    { id: 'cp-turkey-3', position: [0, p13.y + 0.5, p13.z], label: 'Ballonplein' },
  ],
  gates: [
    // Bij de checkpoints onderweg staat telkens een eigen vraag.
    stageGate('gate-tr-terras-1', stretchPamukkale, 5, 'Poort: Turks', 'quiz-turkey-taal', RED),
    stageGate('gate-tr-terras-2', stretchPamukkale, 15, 'Poort: rekenen', 'quiz-rekenen-turkey', '#5c6470'),
    stageGate('gate-tr-rots-1', stretchCappadocie, 10, 'Poort: Turkije-quiz', 'quiz-turkey-1', '#2f6f8f'),

    // Halverwege staat een quizpoort over de kalkterrassen.
    {
      id: 'gate-turkey-pamukkale',
      position: [0, p6.y + 0.5, p6.z + 2.5],
      label: 'Poort van Pamukkale',
      requirement: { type: 'quiz', quizId: 'quiz-turkey-pamukkale' },
      color: POOL,
    },
    {
      id: 'gate-turkey-quiz',
      position: [0, p13.y + 0.5, p13.z + 3],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-turkey-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-turkey-finish',
      position: [0, finish.y + 0.5, finish.z + 5],
      label: 'Ballonpoort',
      requirement: { type: 'collect', kind: 'star', amount: 8 },
      isFinish: true,
      color: RED,
    },
  ],
  screens: [],
  completionReward: {
    xp: 200,
    coins: 70,
    badge: 'badge-turkey',
    stamp: 'turkey',
    unlockCountry: 'france',
    souvenir: 'souvenir-turkey-lamp',
  },
};
