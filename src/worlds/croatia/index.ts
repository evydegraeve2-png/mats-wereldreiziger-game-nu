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
 * KROATIE - Dubrovnik, Plitvice en Split
 * ======================================
 * De reis die Mats samen met mama Evy maakte.
 *
 *  1. Dubrovnik: over de rode daken en de stadsmuur
 *  2. Plitvice: houten vlonderpaden langs de zestien meren
 *  3. Split: over de daken naar het paleis van Diocletianus
 *
 * Wil je de wereld langer of korter? Pas alleen STAGES aan; alles wat
 * erna komt wordt uit de vorige positie berekend en schuift mee.
 */

const STONE = '#e6dac2';
const STONE_ACCENT = '#b9a583';
const ROOF = '#c4502e';
const ROOF_ACCENT = '#9c3a1f';
const WOOD = '#a9743f';
const LAKE = '#3fbfae';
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

/* ------------------ Plitvice: het lange vlonderpad ------------------ */

const stretchPlitvice = obbyStretch({
  prefix: 'hr-a',
  from: [0, 3.2, 58],
  stages: STAGES,
  // Hout, mos en het turquoise van de meren.
  palette: [WOOD, '#7fb08f', '#4fb8a8', '#c9a06a'],
  accent: STONE_ACCENT,
  hazard: '#c99c68',
  moving: LAKE,
  bouncy: GOLD,
});

const [, plitviceEndY, plitviceEndZ] = endOf(stretchPlitvice);

const p6 = { y: plitviceEndY + 0.26, z: plitviceEndZ + 6 };
const p6b = { y: p6.y + 0.4, z: p6.z + 5 };
const p6c = { y: p6b.y + 0.4, z: p6b.z + 5 };
const p7 = { y: p6c.y + 0.4, z: p6c.z + 4.5 };
const p8 = { y: p7.y + 2.6, z: p7.z + 4.5 };

const TILE_COUNT = 4;
const tileY = p8.y + 0.2;
const tileZ = (i: number) => p8.z + 6 + i * 3;

/* --------------------- Split: over de daken ------------------------- */

const stretchSplit = obbyStretch({
  prefix: 'hr-b',
  from: [0, tileY + 0.4, tileZ(TILE_COUNT - 1) + 6],
  stages: STAGES,
  // De rode daken en witte muren van Split.
  palette: [STONE, ROOF, '#f2e6cd', '#d9704f'],
  accent: ROOF_ACCENT,
  hazard: '#d8c4a0',
  moving: ROOF,
  bouncy: GOLD,
});

const [, splitEndY, splitEndZ] = endOf(stretchSplit);

const p13 = { y: splitEndY + 0.46, z: splitEndZ + 6 };
const p14 = { y: p13.y + 0.6, z: p13.z + 7 };
const finish = { y: p14.y + 3.6, z: p14.z + 7 };

/** De opening: meteen afwisseling en kleur, niet pas verderop. */
const intro: PlatformDef[] = [
  staticPlatform('hr-step', [0, 0.2, 21], [8, 0.4, 3], STONE, STONE_ACCENT),
  staticPlatform('hr-p1', [0, 0.5, 26], [8, 1, 8], ROOF, ROOF_ACCENT),

  // Wegvallende dakpan met rode rand.
  vanishingTile('hr-p1b', [0, 0.9, 31], [2.6, 0.6, 2.6], '#c99c68', 0.7, 2.5),

  staticPlatform('hr-p2', [0, 1.1, 35], [4.5, 1, 4], '#f2e6cd', ROOF_ACCENT),

  // Een rood dak dat heen en weer schuift boven de straat.
  movingPlatform('hr-p3', [-3.5, 1.7, 40], [3.5, 1.7, 40], [3.5, 0.8, 3.5], ROOF, 5),

  // Draaiend molenrad boven de straat.
  spinningDisc('hr-p3b', [0, 2.1, 45], [4.6, 0.7, 4.6], LAKE, 0.5),

  // --- Checkpoint op de stadsmuur -----------------------------------
  staticPlatform('hr-p4', [0, 2.3, 49.5], [4.5, 1, 4], STONE, STONE_ACCENT),

  // --- Plitvice: smalle vlonder over het meer -----------------------
  // De vlonder eindigt vlak vóór het lange stuk (dat op z=58 begint).
  bridge('hr-p5', [0, 2.7, 54], [1.6, 0.4, 6], WOOD),
];

const platforms: PlatformDef[] = [
  // --- Dubrovnik: van de kade de stadsmuur op ------------------------
  ...intro,

  // Lasers, noppen en een ladder al in de opening.
  ...lasersFor(intro, { every: 2, drop: 1.0, color: '#ff2d55' }),
  ...studsFor(intro),
  staticPlatform('hr-intro-ladder-foot', [5.6, 0.5, 26], [3.6, 0.8, 3.6], STONE, STONE_ACCENT),
  ...ladder('hr-intro-ladder', [5.6, 0.9, 26], 5, WOOD),
  staticPlatform('hr-intro-ledge', [5.6, 6.2, 26], [3.2, 0.6, 3.2], STONE, GOLD),

  // Lang vlonderpad langs de zestien meren.
  ...stretchPlitvice,

  staticPlatform('hr-p6', [0, p6.y, p6.z], [5, 1, 5], WOOD, STONE_ACCENT),

  // Vlot op het turquoise meer.
  movingPlatform(
    'hr-p6b',
    [-3.5, p6b.y, p6b.z],
    [3.5, p6b.y, p6b.z],
    [3.5, 0.8, 3.5],
    LAKE,
    4.2,
  ),
  staticPlatform('hr-p6c', [0, p6c.y, p6c.z], [4.5, 1, 4], WOOD, STONE_ACCENT),

  // --- Springpad naar het bovenste watervalterras -------------------
  bouncyPad('hr-p7', [0, p7.y, p7.z], [2.6, 0.6, 3], GOLD, 15),
  staticPlatform('hr-p8', [0, p8.y, p8.z], [5, 1, 5], WOOD, STONE_ACCENT),

  // Boomstam die over het pad draait: eroverheen springen.
  rotatingBar('hr-obst-1', [0, p8.y + 1.1, p8.z], [9, 0.6, 0.8], '#6f4a2a', 1.25),

  // --- Vlonderplanken die snel wegvallen ----------------------------
  vanishingTile('hr-p9', [0, tileY, tileZ(0)], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p10', [0, tileY, tileZ(1)], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p11', [0, tileY, tileZ(2)], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p12', [0, tileY, tileZ(3)], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),

  // Over de daken van Split.
  ...stretchSplit,

  // --- Split: quizplein voor het paleis -----------------------------
  staticPlatform('hr-p13', [0, p13.y, p13.z], [6, 1, 5], STONE, STONE_ACCENT),

  // --- Lift langs de klokkentoren -----------------------------------
  lift('hr-p14', [0, p14.y, p14.z], 3.5, [4, 0.8, 4], STONE_ACCENT, 8),

  // --- Paleisdak (finish) -------------------------------------------
  staticPlatform('hr-p15', [0, finish.y, finish.z], [12, 1, 9], STONE, GOLD),

  // Reling zodat je er niet zomaar afvalt.
  staticPlatform('hr-rail-l', [-6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),
  staticPlatform('hr-rail-r', [6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),

  // Laserstralen in de gaten.
  ...lasersFor(stretchPlitvice, { color: '#4fd1ff' }),
  ...lasersFor(stretchSplit, { color: '#ff2d55' }),

  // Legonoppen op de brede blokken.
  ...studsFor(stretchPlitvice),
  ...studsFor(stretchSplit),

  // Geheime muren met munten erachter.
  secretWall('hr-secret-1', [4.6, atStage(stretchPlitvice, 12)[1] + 1.4, atStage(stretchPlitvice, 12)[2]], [2.6, 2.6, 0.5], WOOD),
  secretWall('hr-secret-2', [-4.6, atStage(stretchSplit, 8)[1] + 1.4, atStage(stretchSplit, 8)[2]], [2.6, 2.6, 0.5], ROOF),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  ...intro.map((p) => p.id),
  ...stretchPlitvice.map((p) => p.id),
  'hr-p6',
  'hr-p6b',
  'hr-p6c',
  'hr-p7',
  'hr-p8',
  'hr-p9',
  'hr-p10',
  'hr-p11',
  'hr-p12',
  ...stretchSplit.map((p) => p.id),
  'hr-p13',
  'hr-p14',
  'hr-p15',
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
  collectible('hr-star-1', 'star', [0, 2.1, 26]),
  collectible('hr-star-2', 'star', [0, 4.0, 43]),
  starAt('hr-star-3', stretchPlitvice, quarter),
  starAt('hr-star-4', stretchPlitvice, half),
  starAt('hr-star-5', stretchPlitvice, threeQuarter),
  collectible('hr-star-6', 'star', [0, p8.y + 1.5, p8.z]),
  starAt('hr-star-7', stretchSplit, quarter),
  starAt('hr-star-8', stretchSplit, threeQuarter),

  // Munten als broodkruimelspoor.
  ...coinLine('hr-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('hr-coin-b', [0, 2.0, 27], [0, 2.6, 34], 4),
  ...coinLine('hr-coin-c', [0, 3.8, 46], [0, 3.8, 52], 4),
  ...coinLine(
    'hr-coin-d',
    [0, 4.4, 63],
    [0, plitviceEndY + 1.3, plitviceEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine('hr-coin-e', [0, tileY + 1.2, tileZ(0)], [0, tileY + 1.2, tileZ(3)], 4),
  ...coinLine(
    'hr-coin-f',
    [0, tileY + 1.8, tileZ(3) + 11],
    [0, splitEndY + 1.3, splitEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine(
    'hr-coin-g',
    [-4, finish.y + 1.5, finish.z - 2],
    [4, finish.y + 1.5, finish.z - 2],
    4,
    2,
  ),

  // Achter de geheime muren.
  collectible('hr-secret-coin-1', 'coin', [6.4, atStage(stretchPlitvice, 12)[1] + 1.2, atStage(stretchPlitvice, 12)[2]], 5),
  collectible('hr-secret-coin-2', 'coin', [-6.4, atStage(stretchSplit, 8)[1] + 1.2, atStage(stretchSplit, 8)[2]], 5),
];

const props: PropDef[] = [
  // De oude stad achter de startplek: rode daken en witte muren.
  prop('hr-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f2e6cd', accent: ROOF }),
  prop('hr-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#efe2c6', accent: ROOF_ACCENT }),
  prop('hr-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#f5ead4', accent: ROOF }),
  prop('hr-house-4', 'housing', [24, 0, -16], { scale: 2, color: '#f2e6cd', accent: ROOF_ACCENT }),
  prop('hr-sign-start', 'sign', [-5, 0, -14], { label: 'Dubrovnik', color: '#2f6f8f' }),
  prop('hr-flag', 'flag', [7, 0, -20], { color: '#c8102e' }),
  prop('hr-sign-plitvice', 'sign', [-6, 3.7, 52], { label: 'Plitvice', color: '#2f8f6f' }),
  prop('hr-sign-split', 'sign', [-6, p13.y + 0.5, p13.z - 3], { label: 'Split', color: '#8f6f2f' }),

  // Decor blijft buiten de loopcorridor (x tussen -8 en 8).
  ...scatterProps('hr-pine-l', 'palm', 8, { x: [-30, -9], z: [40, 90], y: 0 }, { color: '#2f6f4a' }),
  ...scatterProps('hr-pine-r', 'palm', 8, { x: [9, 30], z: [40, 90], y: 0 }, { color: '#2f6f4a' }),
  ...scatterProps('hr-parasol-l', 'parasol', 3, { x: [-22, -9], z: [2, 20], y: 0 }, { color: '#c8102e' }),
  ...scatterProps('hr-parasol-r', 'parasol', 3, { x: [9, 22], z: [2, 20], y: 0 }, { color: '#f2f2f2' }),

  // Bootjes in de Adriatische Zee en op de meren.
  prop('hr-boat-1', 'boat', [-16, -1, 30], { scale: 1.4, color: '#f2f2f2', accent: '#c8102e' }),
  prop('hr-boat-2', 'boat', [18, -1, 58], { scale: 1.2, color: '#f7f2e0', accent: '#2f6f8f' }),
  prop('hr-boat-3', 'boat', [-20, -1, p14.z], { scale: 1.6, color: '#eaeaea', accent: '#1b5fa8' }),

  // Paleisplein.
  prop('hr-lamp-1', 'lamp', [-5, finish.y + 0.5, finish.z - 4], { color: WHITE }),
  prop('hr-lamp-2', 'lamp', [5, finish.y + 0.5, finish.z - 4], { color: WHITE }),
  prop('hr-obelisk', 'obelisk', [0, finish.y + 0.5, finish.z + 6], {
    scale: 1.6,
    color: STONE,
    accent: GOLD,
  }),
];

export const CROATIA_WORLD: WorldDefinition = {
  id: 'croatia',
  name: 'Kroatië',
  subtitle: 'Dubrovnik, Plitvice en Split',
  order: 4,
  unlockedBy: 'egypt',
  description:
    'De reis met mama Evy. Klim over de rode daken van Dubrovnik, loop langs de watervallen van Plitvice en bereik het paleis in Split.',
  flag: {
    direction: 'horizontal',
    bands: ['#ff0000', '#ffffff', '#171796'],
  },
  badgeId: 'badge-croatia',
  stampLabel: 'DUBROVNIK · KROATIË',
  missionIds: [
    'croatia-stars',
    'croatia-checkpoint',
    'croatia-quiz',
    'croatia-palace',
    'croatia-talk-evy',
    'croatia-waterfall',
    'croatia-quiz-plitvice',
    'croatia-quiz-taal',
    'croatia-quiz-rekenen',
  ],
  quizIds: [
    'quiz-croatia-plitvice',
    'quiz-croatia-1',
    'quiz-croatia-taal',
    'quiz-rekenen-croatia',
  ],
  npcs: [{ npcId: 'npc-mama-evy', position: [5, 0, -13], rotationY: Math.PI }],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'sea',
  sky: {
    top: '#2f7fd6',
    bottom: '#cfe9ff',
    fog: '#d4ecff',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#fff0d0',
    ambient: 0.78,
    sunIntensity: 1.1,
    sunPosition: [-30, 60, 10],
  },
  ground: {
    color: '#8fbf9f',
    size: [76, 60],
    y: 0,
    water: { color: LAKE, y: -1.2 },
  },
  platforms,
  route,
  props,
  collectibles,
  checkpoints: [
    { id: 'cp-croatia-1', position: [0, 2.8, 49.5], label: 'Stadsmuurvlag' },
    stageCheckpoint('cp-croatia-meer-1', stretchPlitvice, 5, 'Meer, eerste vlonder'),
    stageCheckpoint('cp-croatia-meer-2', stretchPlitvice, 10, 'Meer, halverwege'),
    stageCheckpoint('cp-croatia-meer-3', stretchPlitvice, 15, 'Meer, laatste vlonder'),
    { id: 'cp-croatia-2', position: [0, p8.y + 0.5, p8.z], label: 'Watervalvlag' },
    stageCheckpoint('cp-croatia-dak-1', stretchSplit, 5, 'Daken, eerste rij'),
    stageCheckpoint('cp-croatia-dak-2', stretchSplit, 10, 'Daken, halverwege'),
    stageCheckpoint('cp-croatia-dak-3', stretchSplit, 15, 'Daken, laatste rij'),
    { id: 'cp-croatia-3', position: [0, p13.y + 0.5, p13.z], label: 'Paleisplein' },
  ],
  gates: [
    // Bij de checkpoints onderweg staat telkens een eigen vraag.
    stageGate('gate-hr-meer-1', stretchPlitvice, 5, 'Poort: Kroatisch', 'quiz-croatia-taal', '#c8102e'),
    stageGate('gate-hr-meer-2', stretchPlitvice, 15, 'Poort: rekenen', 'quiz-rekenen-croatia', '#5c6470'),
    stageGate('gate-hr-dak-1', stretchSplit, 10, 'Poort: Kroatië-quiz', 'quiz-croatia-1', '#2f6f8f'),

    // Halverwege staat een quizpoort over de meren van Plitvice.
    {
      id: 'gate-croatia-plitvice',
      position: [0, p6.y + 0.5, p6.z + 2.5],
      label: 'Poort van Plitvice',
      requirement: { type: 'quiz', quizId: 'quiz-croatia-plitvice' },
      color: LAKE,
    },
    {
      id: 'gate-croatia-quiz',
      position: [0, p13.y + 0.5, p13.z + 3],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-croatia-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-croatia-finish',
      position: [0, finish.y + 0.5, finish.z + 5],
      label: 'Paleispoort',
      requirement: { type: 'collect', kind: 'star', amount: 8 },
      isFinish: true,
      color: GOLD,
    },
  ],
  screens: [],
  completionReward: {
    xp: 180,
    coins: 65,
    badge: 'badge-croatia',
    stamp: 'croatia',
    unlockCountry: 'turkey',
    souvenir: 'souvenir-croatia-stone',
  },
};
