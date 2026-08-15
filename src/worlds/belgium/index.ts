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
 * BELGIË - Brussel
 * ================
 * Een dakenobby boven een stadsplein. Trams als bewegende platformen,
 * wafels om te verzamelen en een bollentoren (Atomium-geïnspireerd)
 * als eindpunt. De Belgische vlagkleuren zitten subtiel in de props.
 */

const PLAZA = '#8f8e8a';
const BRICK = '#b4693f';
const BRICK_ACCENT = '#8c4b2b';
const ROOF = '#5d6b7a';
const TRAM = '#f2c14e';
const BLACK = '#2b2b33';
const YELLOW = '#ffd200';
const RED = '#c8102e';

const platforms: PlatformDef[] = [
  // --- Trap vanaf het plein naar de eerste daken -------------------
  staticPlatform('be-s1', [0, 0.6, -8], [7, 1.2, 3], BRICK, BRICK_ACCENT),
  staticPlatform('be-s2', [0, 1.5, -4.5], [7, 1.2, 3], BRICK, BRICK_ACCENT),
  staticPlatform('be-s3', [0, 2.4, -1], [7, 1.2, 3], BRICK, BRICK_ACCENT),

  // --- Daken --------------------------------------------------------
  staticPlatform('be-b1', [0, 1.95, 5], [10, 4.1, 10], BRICK, ROOF),
  staticPlatform('be-b2', [0, 2.45, 15], [8, 5.1, 8], BRICK, ROOF),

  // --- Tramplatform beweegt zijwaarts ------------------------------
  movingPlatform('be-tram-1', [-5, 5.2, 22], [5, 5.2, 22], [5, 0.6, 3], TRAM, 6.5),

  // Daken voorbij het plein: de gebouwen lopen ver naar beneden door,
  // zodat het van bovenaf echte huizen blijven en geen zwevende blokken.
  staticPlatform('be-b3', [0, -4.1, 29], [10, 19.8, 8], BRICK, ROOF),

  // --- Smalle dakgoot ----------------------------------------------
  bridge('be-b4', [0, 5.7, 37], [1.8, 0.4, 8], ROOF),

  staticPlatform('be-b5', [0, -3.7, 45], [9, 20, 8], BRICK, ROOF),

  // Draaiende reclamezuil op het dak.
  rotatingBar('be-obst-1', [0, 7.2, 45], [8, 0.6, 0.8], RED, 1.1),

  // --- Springpad naar de hoge toren --------------------------------
  bouncyPad('be-b6', [0, 6.6, 51], [3, 0.6, 3], YELLOW, 15),
  staticPlatform('be-b7', [0, -2.1, 56], [8, 24, 6], BRICK, ROOF),

  // --- Losse dakpannen ---------------------------------------------
  vanishingTile('be-b8', [0, 9.6, 62], [3, 0.6, 3], '#c86b4a'),
  vanishingTile('be-b9', [0, 9.6, 65], [3, 0.6, 3], '#c86b4a'),
  vanishingTile('be-b10', [0, 9.6, 68], [3, 0.6, 3], '#c86b4a'),

  // --- Quizdak ------------------------------------------------------
  staticPlatform('be-b11', [0, -2.1, 73], [10, 24, 8], BRICK, ROOF),

  // --- Tweede tram, hoger ------------------------------------------
  movingPlatform('be-tram-2', [-5, 10.2, 80], [5, 10.2, 80], [5, 0.6, 3], TRAM, 7, 0.25),

  // --- Lift naar de bollentoren ------------------------------------
  lift('be-b12', [0, 10.3, 85], 4, [5, 0.8, 5], '#9aa7b4', 8),

  // --- Bollentoren (finish) ----------------------------------------
  staticPlatform('be-b13', [0, 14.2, 92], [12, 1, 10], '#c9d3dc', '#9aa7b4'),
  staticPlatform('be-rail-l', [-6.2, 15.1, 92], [0.4, 0.8, 10], BLACK),
  staticPlatform('be-rail-r', [6.2, 15.1, 92], [0.4, 0.8, 10], BLACK),
];

const route = [
  'be-s1',
  'be-s2',
  'be-s3',
  'be-b1',
  'be-b2',
  'be-tram-1',
  'be-b3',
  'be-b4',
  'be-b5',
  'be-b6',
  'be-b7',
  'be-b8',
  'be-b9',
  'be-b10',
  'be-b11',
  'be-tram-2',
  'be-b12',
  'be-b13',
];

const collectibles: CollectibleDef[] = [
  // Vijf wafels: de hoofdmissie.
  collectible('be-waffle-1', 'waffle', [0, 5.0, 5]),
  collectible('be-waffle-2', 'waffle', [0, 6.0, 15]),
  collectible('be-waffle-3', 'waffle', [0, 6.9, 29]),
  collectible('be-waffle-4', 'waffle', [-2.5, 11.0, 56]),
  collectible('be-waffle-5', 'waffle', [0, 11.0, 73]),

  ...coinLine('be-coin-a', [-6, 1.6, -12], [6, 1.6, -12], 5),
  ...coinLine('be-coin-b', [0, 5.0, 2], [0, 5.0, 8], 4),
  ...coinLine('be-coin-c', [0, 6.9, 34], [0, 6.9, 40], 4),
  ...coinLine('be-coin-d', [0, 10.7, 62], [0, 10.7, 68], 3),
  ...coinLine('be-coin-e', [-4, 15.7, 90], [4, 15.7, 90], 4, 2),
];

const props: PropDef[] = [
  prop('be-sign-start', 'sign', [0, 0, -13], { label: 'Brussel', color: RED }),
  prop('be-waffle-stand', 'waffle-stand', [-6, 0, -10], { color: YELLOW, accent: BRICK }),
  prop('be-flag-1', 'flag', [6, 0, -13], { color: BLACK, accent: YELLOW }),
  prop('be-lamp-1', 'lamp', [-4, 0, -6], { color: BLACK }),
  prop('be-lamp-2', 'lamp', [4, 0, -6], { color: BLACK }),
  // Achtergrondhuizen langs het plein, buiten de loopcorridor.
  ...scatterProps(
    'be-house-l',
    'housing',
    8,
    { x: [-30, -12], z: [-28, 8], y: 0 },
    { color: '#c98b6b', accent: ROOF },
  ),
  ...scatterProps(
    'be-house-r',
    'housing',
    8,
    { x: [12, 30], z: [-28, 8], y: 0 },
    { color: '#b87f60', accent: ROOF },
  ),
  ...scatterProps(
    'be-house-far-l',
    'housing',
    6,
    { x: [-34, -14], z: [30, 88], y: 0 },
    { color: '#a9785c', accent: ROOF },
  ),
  ...scatterProps(
    'be-house-far-r',
    'housing',
    6,
    { x: [14, 34], z: [30, 88], y: 0 },
    { color: '#a9785c', accent: ROOF },
  ),
  prop('be-atomium', 'atomium', [0, 15.2, 95], { scale: 1.2, color: '#c9d3dc', accent: YELLOW }),
  prop('be-flag-2', 'flag', [-4, 14.7, 89], { color: RED, accent: YELLOW }),
  prop('be-flag-3', 'flag', [4, 14.7, 89], { color: BLACK, accent: RED }),
];

export const BELGIUM_WORLD: WorldDefinition = {
  id: 'belgium',
  name: 'België',
  subtitle: 'Over de daken van Brussel',
  order: 2,
  unlockedBy: 'cyprus',
  description:
    'Klim over de Brusselse daken, spring op de trams, verzamel vijf wafels en bereik de bollentoren.',
  flag: { direction: 'vertical', bands: [BLACK, YELLOW, RED] },
  badgeId: 'badge-belgium',
  stampLabel: 'BRUSSEL · BELGIË',
  missionIds: [
    'belgium-waffles',
    'belgium-checkpoint',
    'belgium-quiz',
    'belgium-atomium',
    'belgium-quiz-land',
    'belgium-quiz-rekenen',
  ],
  quizIds: ['quiz-belgium-1', 'quiz-belgium-2', 'quiz-rekenen-belgium'],
  npcs: [{ npcId: 'npc-louise', position: [-4, 0, -12], rotationY: Math.PI * 0.9 }],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'city',
  sky: {
    top: '#5b7fa6',
    bottom: '#d7e3ee',
    fog: '#dbe6f0',
    fogNear: 40,
    fogFar: 170,
    sunColor: '#ffeccb',
    ambient: 0.85,
    sunIntensity: 0.9,
    sunPosition: [-35, 55, -25],
  },
  ground: {
    // Het plein loopt tot z = 29. Val je van de eerste daken, dan land je
    // zacht op het plein; verderop wacht de echte leegte.
    color: PLAZA,
    size: [70, 58],
    y: 0,
  },
  platforms,
  route,
  props,
  collectibles,
  checkpoints: [{ id: 'cp-belgium-1', position: [0, 5.8, 29], label: 'Tramhalte' }],
  gates: [
    {
      id: 'gate-belgium-quiz',
      position: [0, 9.9, 76],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-belgium-1' },
      color: RED,
    },
    {
      id: 'gate-belgium-finish',
      position: [0, 14.7, 95],
      label: 'Bollentoren',
      requirement: { type: 'collect', kind: 'waffle', amount: 5 },
      isFinish: true,
      color: YELLOW,
    },
  ],
  screens: [
    {
      id: 'screen-belgium-plaza',
      position: [8, 0, -8],
      rotationY: -0.4,
      label: 'Infobord plein',
      mediaId: 'vlog-belgium-waffles',
      size: [5.5, 3.2],
    },
  ],
  completionReward: {
    xp: 150,
    coins: 50,
    badge: 'badge-belgium',
    stamp: 'belgium',
    unlockCountry: 'egypt',
    souvenir: 'souvenir-belgium-waffle',
  },
};
