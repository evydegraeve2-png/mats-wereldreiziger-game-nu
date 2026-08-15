import type { CollectibleDef, PlatformDef, PropDef, WorldDefinition } from '@/data/types';
import {
  bouncyPad,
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
 * EGYPTE - woestijn en piramide
 * =============================
 * Zand, piramides, een tempeldoolhof met fakkels, verdwijnende tegels
 * en een schatkamer als eindpunt.
 *
 * Het doolhof heeft altijd een open route: muren laten om beurten links
 * of rechts een doorgang vrij. Doodlopende hoeken bevatten scarabeeën.
 */

const SAND = '#e3c383';
const STONE = '#c9a86a';
const STONE_DARK = '#a8874c';
const GOLD = '#e0b83c';
const TEMPLE = '#b99356';
const WALL_Y = 4.6;
const WALL_SIZE: [number, number, number] = [18, 3, 1];

const platforms: PlatformDef[] = [
  // --- Aanloop over de zandtreden ----------------------------------
  staticPlatform('eg-p1', [0, 0.5, -12], [10, 1, 6], STONE, STONE_DARK),
  staticPlatform('eg-p2', [0, 1.2, -5], [8, 1, 6], STONE, STONE_DARK),

  // --- Zwevende steen (bewegend) -----------------------------------
  movingPlatform('eg-p3', [-4, 1.9, 2], [4, 1.9, 2], [4, 0.8, 4], TEMPLE, 6.5),

  // --- Tempelplateau met checkpoint --------------------------------
  staticPlatform('eg-p4', [0, 2.6, 9], [12, 1, 8], STONE, STONE_DARK),

  // --- Doolhofvloer -------------------------------------------------
  staticPlatform('eg-maze-floor', [0, 2.6, 25], [26, 1, 22], TEMPLE, STONE_DARK),

  // Buitenmuren van het doolhof.
  staticPlatform('eg-wall-left', [-13, WALL_Y, 25], [1, 3, 22], STONE, STONE_DARK),
  staticPlatform('eg-wall-right', [13, WALL_Y, 25], [1, 3, 22], STONE, STONE_DARK),

  // Binnenmuren: laten om beurten links en rechts een doorgang vrij.
  staticPlatform('eg-wall-1', [4, WALL_Y, 17], WALL_SIZE, STONE, STONE_DARK),
  staticPlatform('eg-wall-2', [-4, WALL_Y, 22], WALL_SIZE, STONE, STONE_DARK),
  staticPlatform('eg-wall-3', [4, WALL_Y, 27], WALL_SIZE, STONE, STONE_DARK),
  staticPlatform('eg-wall-4', [-4, WALL_Y, 32], WALL_SIZE, STONE, STONE_DARK),

  // Draaiende steen midden in het doolhof: eromheen of eroverheen.
  rotatingBar('eg-obst-1', [0, 4.2, 24.5], [5, 0.6, 0.8], STONE_DARK, 0.7),

  // --- Verdwijnende zandtegels -------------------------------------
  vanishingTile('eg-v1', [8, 2.9, 39], [3, 0.6, 3], '#d8b57a'),
  vanishingTile('eg-v2', [8, 2.9, 42], [3, 0.6, 3], '#d8b57a'),
  vanishingTile('eg-v3', [8, 2.9, 45], [3, 0.6, 3], '#d8b57a'),
  vanishingTile('eg-v4', [8, 2.9, 48], [3, 0.6, 3], '#d8b57a'),

  // --- Quizzaal (tempelblok loopt ver naar beneden door) ------------
  staticPlatform('eg-p5', [8, -4.9, 53], [10, 16, 8], TEMPLE, STONE_DARK),

  // --- Springpad naar de bovenverdieping ---------------------------
  bouncyPad('eg-p6', [8, 3.4, 60], [3, 0.6, 3], GOLD, 15),
  staticPlatform('eg-p7', [8, -3, 65], [10, 20, 8], TEMPLE, STONE_DARK),

  // --- Lift naar de schatkamer -------------------------------------
  lift('eg-p8', [8, 7.2, 73], 4, [5, 0.8, 5], STONE, 8),

  // --- Schatkamer (finish) -----------------------------------------
  staticPlatform('eg-p9', [8, -0.5, 82], [16, 24, 14], TEMPLE, GOLD),
  staticPlatform('eg-treasure-wall-l', [0.6, 12.9, 82], [0.8, 2.8, 14], STONE, GOLD),
  staticPlatform('eg-treasure-wall-r', [15.4, 12.9, 82], [0.8, 2.8, 14], STONE, GOLD),
  staticPlatform('eg-treasure-wall-b', [8, 12.9, 88.6], [16, 2.8, 0.8], STONE, GOLD),
];

const route = [
  'eg-p1',
  'eg-p2',
  'eg-p3',
  'eg-p4',
  'eg-maze-floor',
  'eg-v1',
  'eg-v2',
  'eg-v3',
  'eg-v4',
  'eg-p5',
  'eg-p6',
  'eg-p7',
  'eg-p8',
  'eg-p9',
];

const collectibles: CollectibleDef[] = [
  // Vijf scarabeeën: de hoofdmissie. Drie zitten in doodlopende hoeken.
  collectible('eg-scarab-1', 'scarab', [-10, 4.2, 19]),
  collectible('eg-scarab-2', 'scarab', [10, 4.2, 24]),
  collectible('eg-scarab-3', 'scarab', [-10, 4.2, 29]),
  collectible('eg-scarab-4', 'scarab', [8, 4.3, 45]),
  collectible('eg-scarab-5', 'scarab', [8, 8.1, 65]),

  ...coinLine('eg-coin-a', [-6, 1.6, -18], [6, 1.6, -18], 5),
  ...coinLine('eg-coin-b', [0, 2.1, -12], [0, 2.8, -5], 4),
  ...coinLine('eg-coin-c', [-8, 4.2, 15], [-8, 4.2, 20], 3),
  ...coinLine('eg-coin-d', [8, 4.1, 39], [8, 4.1, 48], 4),
  ...coinLine('eg-coin-e', [3, 12.5, 80], [13, 12.5, 80], 5, 2),
];

const props: PropDef[] = [
  prop('eg-sign-start', 'sign', [0, 0, -20], { label: 'Egypte', color: '#2f6f8f' }),
  prop('eg-pyramid-1', 'pyramid', [-26, 0, 6], { scale: 3.2, color: STONE, accent: GOLD }),
  prop('eg-pyramid-2', 'pyramid', [28, 0, 18], { scale: 2.4, color: STONE, accent: GOLD }),
  prop('eg-pyramid-3', 'pyramid', [-32, 0, -14], { scale: 1.8, color: STONE_DARK, accent: GOLD }),
  prop('eg-obelisk-1', 'obelisk', [-8, 0, -16], { scale: 1.2, color: STONE, accent: GOLD }),
  prop('eg-obelisk-2', 'obelisk', [8, 0, -16], { scale: 1.2, color: STONE, accent: GOLD }),

  // Fakkels wijzen de weg door het doolhof.
  prop('eg-torch-1', 'torch', [-11, 3.1, 15]),
  prop('eg-torch-2', 'torch', [-11, 3.1, 20]),
  prop('eg-torch-3', 'torch', [11, 3.1, 25]),
  prop('eg-torch-4', 'torch', [-11, 3.1, 30]),
  prop('eg-torch-5', 'torch', [11, 3.1, 34]),
  prop('eg-torch-6', 'torch', [4, 3.1, 49.5]),
  prop('eg-torch-7', 'torch', [12, 3.1, 49.5]),
  prop('eg-torch-8', 'torch', [3, 11.5, 76]),
  prop('eg-torch-9', 'torch', [13, 11.5, 76]),

  ...scatterProps('eg-cactus-l', 'cactus', 6, { x: [-38, -11], z: [-30, 12], y: 0 }, { color: '#5d8a4a' }),
  ...scatterProps('eg-cactus-r', 'cactus', 6, { x: [11, 38], z: [-30, 12], y: 0 }, { color: '#5d8a4a' }),
];

export const EGYPT_WORLD: WorldDefinition = {
  id: 'egypt',
  name: 'Egypte',
  subtitle: 'Woestijn, piramide en schatkamer',
  order: 3,
  unlockedBy: 'belgium',
  description:
    'Zoek vijf gouden scarabeeën, vind je weg door het tempeldoolhof en ontsnap naar de schatkamer.',
  flag: { direction: 'horizontal', bands: ['#c8102e', '#ffffff', '#000000'], emblem: { color: '#c09300', shape: 'star' } },
  badgeId: 'badge-egypt',
  stampLabel: 'CAÏRO · EGYPTE',
  missionIds: [
    'egypt-scarabs',
    'egypt-checkpoint',
    'egypt-quiz',
    'egypt-treasure',
    'egypt-quiz-oudheid',
    'egypt-quiz-rekenen',
  ],
  quizIds: ['quiz-egypt-1', 'quiz-egypt-2', 'quiz-rekenen-egypt'],
  npcs: [{ npcId: 'npc-amari', position: [-5, 0, -16], rotationY: Math.PI * 0.85 }],
  spawn: [0, 1.2, -22],
  killY: -8,
  ambience: 'desert',
  sky: {
    top: '#e08b3c',
    bottom: '#f7dfa8',
    fog: '#f2dcae',
    fogNear: 40,
    fogFar: 180,
    sunColor: '#ffe2a8',
    ambient: 0.85,
    sunIntensity: 1.2,
    sunPosition: [-30, 45, 30],
  },
  ground: {
    // Het zand loopt tot z = 37, dus onder het doolhof. Wie daar valt,
    // staat gewoon weer in het zand en kan opnieuw naar boven.
    color: SAND,
    size: [84, 74],
    y: 0,
  },
  platforms,
  route,
  // De weg door het doolhof: de muren laten om beurten links en rechts
  // een doorgang vrij.
  routeWaypoints: {
    'eg-v1': [
      [-9, 3.1, 15],
      [-9, 3.1, 19.5],
      [9, 3.1, 20],
      [9, 3.1, 24.5],
      [-9, 3.1, 25],
      [-9, 3.1, 29.5],
      [9, 3.1, 30],
      [9, 3.1, 34.5],
      [8, 3.1, 36],
    ],
  },
  props,
  collectibles,
  checkpoints: [{ id: 'cp-egypt-1', position: [0, 3.1, 9], label: 'Fakkelvlag' }],
  gates: [
    {
      id: 'gate-egypt-quiz',
      position: [8, 3.1, 56],
      label: 'Tempelpoort',
      requirement: { type: 'quiz', quizId: 'quiz-egypt-1' },
      color: '#8f6a2e',
    },
    {
      id: 'gate-egypt-finish',
      position: [8, 11.5, 85],
      label: 'Schatkamer',
      requirement: { type: 'collect', kind: 'scarab', amount: 5 },
      isFinish: true,
      color: GOLD,
    },
  ],
  screens: [
    {
      id: 'screen-egypt-temple',
      position: [10, 0, -14],
      rotationY: -0.5,
      label: 'Tempelbord',
      mediaId: 'vlog-egypt-temple',
      size: [5.5, 3.2],
    },
  ],
  completionReward: {
    xp: 170,
    coins: 60,
    badge: 'badge-egypt',
    stamp: 'egypt',
    unlockCountry: 'croatia',
    souvenir: 'souvenir-egypt-scarab',
  },
};
