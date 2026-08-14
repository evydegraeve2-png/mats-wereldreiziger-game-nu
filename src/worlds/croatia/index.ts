import type { CollectibleDef, PlatformDef, PropDef, WorldDefinition } from '@/data/types';
import {
  bouncyPad,
  bridge,
  coinLine,
  collectible,
  lift,
  movingPlatform,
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
 * De route loopt in drie stukken:
 *  1. z = 21 .. 43   Dubrovnik: over de rode daken en de stadsmuur
 *  2. z = 49 .. 79   Plitvice: houten vlonderpaden langs de watervallen
 *  3. z = 84 .. 98   Split: omhoog naar het paleis van Diocletianus
 *
 * Sprongen blijven bewust ruim: gaten van maximaal ~3 eenheden,
 * hoogteverschillen van maximaal ~1,5.
 */

const STONE = '#e6dac2';
const STONE_ACCENT = '#b9a583';
const ROOF = '#c4502e';
const ROOF_ACCENT = '#9c3a1f';
const WOOD = '#a9743f';
const LAKE = '#3fbfae';
const GOLD = '#e6b455';
const WHITE = '#f6f2e7';

const platforms: PlatformDef[] = [
  // --- Dubrovnik: van de kade de stadsmuur op ------------------------
  staticPlatform('hr-step', [0, 0.2, 21], [8, 0.4, 3], STONE, STONE_ACCENT),
  staticPlatform('hr-p1', [0, 0.5, 26], [8, 1, 8], STONE, STONE_ACCENT),
  staticPlatform('hr-p2', [0, 1.1, 33], [4.5, 1, 4], ROOF, ROOF_ACCENT),

  // Een rood dak dat heen en weer schuift boven de straat.
  movingPlatform('hr-p3', [-3.5, 1.7, 38], [3.5, 1.7, 38], [3.5, 0.8, 3.5], ROOF, 5),

  // --- Checkpoint op de stadsmuur -----------------------------------
  staticPlatform('hr-p4', [0, 2.3, 43], [4.5, 1, 4], STONE, STONE_ACCENT),

  // --- Plitvice: houten vlonderpad over het meer --------------------
  bridge('hr-p5', [0, 2.8, 49], [1.6, 0.4, 8], WOOD),

  staticPlatform('hr-p6', [0, 3.2, 55.5], [5, 1, 5], WOOD, STONE_ACCENT),

  // Vlot op het turquoise meer.
  movingPlatform('hr-p6b', [-3.5, 3.6, 61], [3.5, 3.6, 61], [3.5, 0.8, 3.5], LAKE, 4.2),
  staticPlatform('hr-p6c', [0, 4.0, 66], [4.5, 1, 4], WOOD, STONE_ACCENT),

  // --- Springpad naar het bovenste watervalterras -------------------
  bouncyPad('hr-p7', [0, 4.4, 70.5], [2.6, 0.6, 3], GOLD, 15),
  staticPlatform('hr-p8', [0, 7.0, 75], [5, 1, 5], WOOD, STONE_ACCENT),

  // Boomstam die over het pad draait: eroverheen springen.
  rotatingBar('hr-obst-1', [0, 8.1, 75], [9, 0.6, 0.8], '#6f4a2a', 1.25),

  // --- Vlonderplanken die snel wegvallen ----------------------------
  vanishingTile('hr-p9', [0, 7.2, 80], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p10', [0, 7.2, 83], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p11', [0, 7.2, 86], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),
  vanishingTile('hr-p12', [0, 7.2, 89], [2.4, 0.6, 2.4], '#c99c68', 0.55, 2.5),

  // --- Split: quizplein voor het paleis -----------------------------
  staticPlatform('hr-p13', [0, 7.2, 94], [6, 1, 5], STONE, STONE_ACCENT),

  // --- Lift langs de klokkentoren -----------------------------------
  lift('hr-p14', [0, 7.8, 101], 3.5, [4, 0.8, 4], STONE_ACCENT, 8),

  // --- Paleisdak (finish) -------------------------------------------
  staticPlatform('hr-p15', [0, 11.2, 108], [12, 1, 9], STONE, GOLD),

  // Reling zodat je er niet zomaar afvalt.
  staticPlatform('hr-rail-l', [-6.2, 12.1, 108], [0.4, 0.8, 9], WHITE),
  staticPlatform('hr-rail-r', [6.2, 12.1, 108], [0.4, 0.8, 9], WHITE),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  'hr-step',
  'hr-p1',
  'hr-p2',
  'hr-p3',
  'hr-p4',
  'hr-p5',
  'hr-p6',
  'hr-p6b',
  'hr-p6c',
  'hr-p7',
  'hr-p8',
  'hr-p9',
  'hr-p10',
  'hr-p11',
  'hr-p12',
  'hr-p13',
  'hr-p14',
  'hr-p15',
];

const collectibles: CollectibleDef[] = [
  // Vijf wereldsterren: de hoofdmissie.
  collectible('hr-star-1', 'star', [0, 2.1, 26]),
  collectible('hr-star-2', 'star', [0, 2.7, 33]),
  collectible('hr-star-3', 'star', [0, 4.0, 43]),
  collectible('hr-star-4', 'star', [0, 5.7, 66]),
  collectible('hr-star-5', 'star', [0, 8.4, 86]),

  // Munten als broodkruimelspoor.
  ...coinLine('hr-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('hr-coin-b', [0, 2.0, 27], [0, 2.6, 34], 4),
  ...coinLine('hr-coin-c', [0, 3.8, 46], [0, 3.8, 52], 4),
  ...coinLine('hr-coin-d', [0, 8.2, 80], [0, 8.2, 89], 4),
  ...coinLine('hr-coin-e', [-4, 12.7, 106], [4, 12.7, 106], 4, 2),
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
  prop('hr-sign-split', 'sign', [-6, 7.7, 92], { label: 'Split', color: '#8f6f2f' }),

  // Decor blijft buiten de loopcorridor (x tussen -8 en 8).
  ...scatterProps('hr-pine-l', 'palm', 8, { x: [-30, -9], z: [40, 90], y: 0 }, { color: '#2f6f4a' }),
  ...scatterProps('hr-pine-r', 'palm', 8, { x: [9, 30], z: [40, 90], y: 0 }, { color: '#2f6f4a' }),
  ...scatterProps('hr-parasol-l', 'parasol', 3, { x: [-22, -9], z: [2, 20], y: 0 }, { color: '#c8102e' }),
  ...scatterProps('hr-parasol-r', 'parasol', 3, { x: [9, 22], z: [2, 20], y: 0 }, { color: '#f2f2f2' }),

  // Bootjes in de Adriatische Zee en op de meren.
  prop('hr-boat-1', 'boat', [-16, -1, 30], { scale: 1.4, color: '#f2f2f2', accent: '#c8102e' }),
  prop('hr-boat-2', 'boat', [18, -1, 58], { scale: 1.2, color: '#f7f2e0', accent: '#2f6f8f' }),
  prop('hr-boat-3', 'boat', [-20, -1, 84], { scale: 1.6, color: '#eaeaea', accent: '#1b5fa8' }),

  // Paleisplein.
  prop('hr-lamp-1', 'lamp', [-5, 11.7, 104], { color: WHITE }),
  prop('hr-lamp-2', 'lamp', [5, 11.7, 104], { color: WHITE }),
  prop('hr-obelisk', 'obelisk', [0, 11.7, 112], { scale: 1.6, color: STONE, accent: GOLD }),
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
  ],
  quizIds: ['quiz-croatia-1'],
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
    { id: 'cp-croatia-1', position: [0, 2.8, 43], label: 'Stadsmuurvlag' },
    { id: 'cp-croatia-2', position: [0, 7.5, 75], label: 'Watervalvlag' },
  ],
  gates: [
    {
      id: 'gate-croatia-quiz',
      position: [0, 7.7, 97],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-croatia-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-croatia-finish',
      position: [0, 11.7, 111],
      label: 'Paleispoort',
      requirement: { type: 'collect', kind: 'star', amount: 5 },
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
