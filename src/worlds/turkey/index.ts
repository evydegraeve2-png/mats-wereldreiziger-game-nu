import type { CollectibleDef, PlatformDef, PropDef, WorldDefinition } from '@/data/types';
import {
  bouncyPad,
  bridge,
  coinLine,
  collectible,
  lift,
  movingPlatform,
  obbyStretch,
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
 * De route loopt in drie stukken:
 *  1. z = 21 .. 43   Antalya: over de rotsen naast de Duden-waterval
 *  2. z = 49 .. 89   Pamukkale: de witte kalkterrassen omhoog
 *  3. z = 94 .. 108  Cappadocie: langs de luchtballonnen naar de finish
 *
 * De luchtballonnen zijn decor (parasol-props hoog in de lucht) en staan
 * bewust buiten de loopcorridor, zodat de camera vrij blijft.
 */

const ROCK = '#c98f5c';
const ROCK_ACCENT = '#a06b3c';
const CHALK = '#f4efe4';
const CHALK_ACCENT = '#d8cfbc';
const POOL = '#5fc9d6';
const RED = '#e30a17';
const GOLD = '#e6b455';
const WHITE = '#f6f2e7';

/** Lange obby-stukken; de generator staat in worlds/builders.ts. */
const stretchPamukkale = obbyStretch({
  prefix: 'tr-a',
  from: [0, 3.2, 58],
  stages: 8,
  base: CHALK,
  accent: CHALK_ACCENT,
  hazard: '#e8dcc8',
  moving: POOL,
});

const stretchCappadocie = obbyStretch({
  prefix: 'tr-b',
  from: [0, 9.4, 139],
  stages: 8,
  base: ROCK,
  accent: ROCK_ACCENT,
  hazard: '#d8b48c',
  moving: '#8f5c34',
});

const platforms: PlatformDef[] = [
  // --- Antalya: van het strand de rotsen op -------------------------
  staticPlatform('tr-step', [0, 0.2, 21], [8, 0.4, 3], ROCK, ROCK_ACCENT),
  staticPlatform('tr-p1', [0, 0.5, 26], [8, 1, 8], ROCK, ROCK_ACCENT),
  staticPlatform('tr-p2', [0, 1.1, 33], [4.5, 1, 4], ROCK, ROCK_ACCENT),

  // Houten vlot in de baai waar de Duden-waterval in zee stort.
  movingPlatform('tr-p3', [-3.5, 1.7, 38], [3.5, 1.7, 38], [3.5, 0.8, 3.5], '#8f5c34', 5),

  // --- Checkpoint op de rotspunt ------------------------------------
  staticPlatform('tr-p4', [0, 2.3, 43], [4.5, 1, 4], ROCK, ROCK_ACCENT),

  // --- Pamukkale: smalle rand langs het thermaalbad -----------------
  bridge('tr-p5', [0, 2.8, 49], [1.6, 0.4, 8], CHALK_ACCENT),

  // De lange klim over de witte kalkterrassen (8 stages).
  ...stretchPamukkale,

  staticPlatform('tr-p6', [0, 5.0, 99], [5, 1, 5], CHALK, CHALK_ACCENT),

  // Kalkterras dat op het warme water deint.
  movingPlatform('tr-p6b', [-3.5, 5.4, 104], [3.5, 5.4, 104], [3.5, 0.8, 3.5], POOL, 4.2),
  staticPlatform('tr-p6c', [0, 5.8, 109], [4.5, 1, 4], CHALK, CHALK_ACCENT),

  // --- Warmwaterbron schiet je omhoog -------------------------------
  bouncyPad('tr-p7', [0, 6.2, 113.5], [2.6, 0.6, 3], POOL, 15),
  staticPlatform('tr-p8', [0, 8.8, 118], [5, 1, 5], CHALK, CHALK_ACCENT),

  // Draaiende molenwiek boven het terras.
  rotatingBar('tr-obst-1', [0, 9.9, 118], [9, 0.6, 0.8], ROCK_ACCENT, 1.3),

  // --- Kalkranden die snel afbrokkelen ------------------------------
  vanishingTile('tr-p9', [0, 9.0, 124], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p10', [0, 9.0, 127], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p11', [0, 9.0, 130], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),
  vanishingTile('tr-p12', [0, 9.0, 133], [2.4, 0.6, 2.4], CHALK_ACCENT, 0.55, 2.5),

  // Door het rotslandschap van Cappadocie (8 stages).
  ...stretchCappadocie,

  // --- Cappadocie: quizplein tussen de rotswoningen -----------------
  staticPlatform('tr-p13', [0, 11.2, 180], [6, 1, 5], ROCK, ROCK_ACCENT),

  // --- Ballonmand brengt je naar boven ------------------------------
  lift('tr-p14', [0, 11.8, 187], 3.5, [4, 0.8, 4], '#8f5c34', 8),

  // --- Uitkijkpunt bij zonsopgang (finish) --------------------------
  staticPlatform('tr-p15', [0, 15.4, 194], [12, 1, 9], ROCK, GOLD),

  staticPlatform('tr-rail-l', [-6.2, 16.3, 194], [0.4, 0.8, 9], WHITE),
  staticPlatform('tr-rail-r', [6.2, 16.3, 194], [0.4, 0.8, 9], WHITE),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  'tr-step',
  'tr-p1',
  'tr-p2',
  'tr-p3',
  'tr-p4',
  'tr-p5',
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

const collectibles: CollectibleDef[] = [
  // Acht wereldsterren: de hoofdmissie.
  collectible('tr-star-1', 'star', [0, 2.1, 26]),
  collectible('tr-star-2', 'star', [0, 2.7, 33]),
  collectible('tr-star-3', 'star', [0, 4.0, 43]),
  collectible('tr-star-4', 'star', [0, 4.7, 58]),
  collectible('tr-star-5', 'star', [0, 5.6, 78]),
  collectible('tr-star-6', 'star', [0, 10.3, 118]),
  collectible('tr-star-7', 'star', [0, 11.2, 149]),
  collectible('tr-star-8', 'star', [0, 12.2, 169]),

  ...coinLine('tr-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('tr-coin-b', [0, 2.0, 27], [0, 2.6, 34], 4),
  ...coinLine('tr-coin-c', [0, 3.8, 46], [0, 3.8, 52], 4),
  ...coinLine('tr-coin-d', [0, 5.0, 63], [0, 6.0, 93], 6),
  ...coinLine('tr-coin-e', [0, 10.2, 124], [0, 10.2, 133], 4),
  ...coinLine('tr-coin-f', [0, 10.8, 144], [0, 11.8, 174], 6),
  ...coinLine('tr-coin-g', [-4, 16.9, 192], [4, 16.9, 192], 4, 2),
];

const props: PropDef[] = [
  // Antalya: witte hotels en de oude haven.
  prop('tr-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f7f2e6', accent: RED }),
  prop('tr-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#f2ead8', accent: ROCK_ACCENT }),
  prop('tr-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#f7f2e6', accent: '#2f6f8f' }),
  prop('tr-sign-start', 'sign', [-5, 0, -14], { label: 'Antalya', color: RED }),
  prop('tr-flag', 'flag', [7, 0, -20], { color: RED }),
  prop('tr-sign-pamukkale', 'sign', [-6, 3.7, 52], { label: 'Pamukkale', color: '#4f9fb0' }),
  prop('tr-sign-cappadocie', 'sign', [-6, 11.7, 177], { label: 'Cappadocië', color: ROCK_ACCENT }),

  // Cappadocie: rotskegels (obelisken) en fakkels bij zonsopgang.
  ...scatterProps('tr-cone-l', 'obelisk', 6, { x: [-30, -10], z: [90, 118], y: 0 }, { color: ROCK }),
  ...scatterProps('tr-cone-r', 'obelisk', 6, { x: [10, 30], z: [90, 118], y: 0 }, { color: ROCK }),
  ...scatterProps('tr-cactus-l', 'cactus', 5, { x: [-28, -10], z: [0, 40], y: 0 }, { color: '#5f8f4a' }),
  ...scatterProps('tr-cactus-r', 'cactus', 5, { x: [10, 28], z: [0, 40], y: 0 }, { color: '#5f8f4a' }),

  // De luchtballonnen: parasols hoog in de lucht, ver buiten de route.
  prop('tr-balloon-1', 'parasol', [-18, 16, 96], { scale: 2.6, color: RED }),
  prop('tr-balloon-2', 'parasol', [16, 19, 104], { scale: 3, color: '#f2c14e' }),
  prop('tr-balloon-3', 'parasol', [-22, 22, 112], { scale: 2.8, color: '#4f9fb0' }),
  prop('tr-balloon-4', 'parasol', [20, 14, 116], { scale: 2.4, color: '#e4572e' }),
  prop('tr-balloon-5', 'parasol', [-12, 26, 120], { scale: 3.2, color: '#7b6cd9' }),

  prop('tr-boat-1', 'boat', [-16, -1, 30], { scale: 1.4, color: '#f2f2f2', accent: RED }),
  prop('tr-boat-2', 'boat', [18, -1, 58], { scale: 1.2, color: '#f7f2e0', accent: '#2f6f8f' }),

  prop('tr-torch-1', 'torch', [-5, 15.9, 190], { color: GOLD }),
  prop('tr-torch-2', 'torch', [5, 15.9, 190], { color: GOLD }),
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
  ],
  quizIds: ['quiz-turkey-1'],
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
    { id: 'cp-turkey-1', position: [0, 2.8, 43], label: 'Rotsvlag' },
    { id: 'cp-turkey-2', position: [0, 9.3, 118], label: 'Terrasvlag' },
    { id: 'cp-turkey-3', position: [0, 11.7, 180], label: 'Ballonplein' },
  ],
  gates: [
    {
      id: 'gate-turkey-quiz',
      position: [0, 11.7, 183],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-turkey-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-turkey-finish',
      position: [0, 15.9, 197],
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
    souvenir: 'souvenir-turkey-lamp',
  },
};
