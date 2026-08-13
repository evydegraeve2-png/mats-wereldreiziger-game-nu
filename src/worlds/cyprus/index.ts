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
 * CYPRUS - Larnaca
 * ================
 * Strand, zee, palmbomen, boulevard en haven. Warme kleuren.
 *
 * De route loopt van het strand (z = -18) via een pier de zee op
 * naar de havenpoort (z = 101). Elke sprong is bewust ruim:
 * gaten van maximaal ~3 eenheden, hoogteverschillen van maximaal ~1,5.
 */

const SAND = '#e9d5a5';
const DECK = '#c98b52';
const DECK_ACCENT = '#a86c3a';
const SEA_BLUE = '#2fa8cc';
const SUN = '#f4a259';
const WHITE = '#f6f2e7';

const platforms: PlatformDef[] = [
  // --- Pier: van het strand de zee op -------------------------------
  // Lage opstap, zodat je zo het houten dek op wandelt.
  staticPlatform('cy-step', [0, 0.2, 21], [10, 0.4, 3], DECK, DECK_ACCENT),
  staticPlatform('cy-p1', [0, 0.5, 26], [10, 1, 8], DECK, DECK_ACCENT),
  staticPlatform('cy-p2', [0, 1.1, 33], [6, 1, 4], DECK, DECK_ACCENT),

  // --- Bewegend vlot ------------------------------------------------
  movingPlatform('cy-p3', [-3, 1.7, 38], [3, 1.7, 38], [4, 0.8, 4], SEA_BLUE, 6),

  // --- Checkpointeiland --------------------------------------------
  staticPlatform('cy-p4', [0, 2.3, 43], [6, 1, 4], DECK, DECK_ACCENT),

  // --- Smalle loopbrug ---------------------------------------------
  bridge('cy-p5', [0, 2.8, 49], [2, 0.4, 8], DECK_ACCENT),

  staticPlatform('cy-p6', [0, 3.2, 55.5], [7, 1, 5], DECK, DECK_ACCENT),

  // --- Springpad omhoog naar het bovendek --------------------------
  bouncyPad('cy-p7', [0, 3.6, 60], [3, 0.6, 3], SUN, 15),
  staticPlatform('cy-p8', [0, 6.2, 65], [7, 1, 5], DECK, DECK_ACCENT),

  // Draaiende scheepsmast over het dek: eroverheen springen.
  rotatingBar('cy-obst-1', [0, 7.3, 65], [9, 0.6, 0.8], '#8f5c34', 0.9),

  // --- Verdwijnende steigerplanken ---------------------------------
  vanishingTile('cy-p9', [0, 6.4, 70], [3, 0.6, 3], '#dcb887'),
  vanishingTile('cy-p10', [0, 6.4, 73], [3, 0.6, 3], '#dcb887'),
  vanishingTile('cy-p11', [0, 6.4, 76], [3, 0.6, 3], '#dcb887'),
  vanishingTile('cy-p12', [0, 6.4, 79], [3, 0.6, 3], '#dcb887'),

  // --- Quizplein ----------------------------------------------------
  staticPlatform('cy-p13', [0, 6.4, 84], [8, 1, 6], DECK, DECK_ACCENT),

  // --- Lift naar de haven ------------------------------------------
  lift('cy-p14', [0, 7.0, 91], 3.5, [5, 0.8, 5], '#7fb2c9', 8),

  // --- Havendek (finish) -------------------------------------------
  staticPlatform('cy-p15', [0, 10.4, 98], [14, 1, 10], DECK, DECK_ACCENT),

  // Reling rond het havendek zodat je er niet zomaar afvalt.
  staticPlatform('cy-rail-l', [-7.2, 11.3, 98], [0.4, 0.8, 10], WHITE),
  staticPlatform('cy-rail-r', [7.2, 11.3, 98], [0.4, 0.8, 10], WHITE),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  'cy-step',
  'cy-p1',
  'cy-p2',
  'cy-p3',
  'cy-p4',
  'cy-p5',
  'cy-p6',
  'cy-p7',
  'cy-p8',
  'cy-p9',
  'cy-p10',
  'cy-p11',
  'cy-p12',
  'cy-p13',
  'cy-p14',
  'cy-p15',
];

const collectibles: CollectibleDef[] = [
  // Vijf wereldsterren: de hoofdmissie.
  collectible('cy-star-1', 'star', [0, 2.1, 26]),
  collectible('cy-star-2', 'star', [0, 2.7, 33]),
  collectible('cy-star-3', 'star', [0, 4.0, 43]),
  collectible('cy-star-4', 'star', [3, 7.9, 65]),
  collectible('cy-star-5', 'star', [0, 7.6, 76]),

  // Munten als broodkruimelspoor.
  ...coinLine('cy-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('cy-coin-b', [0, 2.0, 27], [0, 2.6, 34], 4),
  ...coinLine('cy-coin-c', [0, 3.8, 46], [0, 3.8, 52], 4),
  ...coinLine('cy-coin-d', [0, 7.4, 70], [0, 7.4, 79], 4),
  ...coinLine('cy-coin-e', [-4, 11.9, 96], [4, 11.9, 96], 4, 2),
];

const props: PropDef[] = [
  // Hotel en boulevard achter de startplek.
  prop('cy-hotel-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f3e2c7', accent: '#d98f5a' }),
  prop('cy-hotel-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#f7ead2', accent: '#c96f4a' }),
  prop('cy-hotel-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#efe0c4', accent: '#e0a458' }),
  prop('cy-sign-start', 'sign', [-5, 0, -14], { label: 'Larnaca', color: '#2f6f8f' }),
  prop('cy-flag', 'flag', [7, 0, -20], { color: '#f4a259' }),

  // Decor blijft bewust buiten de loopcorridor (x tussen -8 en 8), anders
  // kijkt de camera door palmbladeren heen.
  ...scatterProps('cy-palm-l', 'palm', 7, { x: [-30, -9], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-palm-r', 'palm', 7, { x: [9, 30], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-parasol-l', 'parasol', 4, { x: [-22, -9], z: [2, 22], y: 0 }, { color: '#e4572e' }),
  ...scatterProps('cy-parasol-r', 'parasol', 4, { x: [9, 22], z: [2, 22], y: 0 }, { color: '#f2c14e' }),
  prop('cy-boat-1', 'boat', [-16, -1, 34], { scale: 1.4, color: '#f2f2f2', accent: '#2f6f8f' }),
  prop('cy-boat-2', 'boat', [18, -1, 52], { scale: 1.2, color: '#f7d08a', accent: '#c05746' }),
  prop('cy-boat-3', 'boat', [-20, -1, 74], { scale: 1.6, color: '#eaeaea', accent: '#c8102e' }),

  // Haven.
  prop('cy-lamp-1', 'lamp', [-5, 10.9, 94], { color: '#f6f2e7' }),
  prop('cy-lamp-2', 'lamp', [5, 10.9, 94], { color: '#f6f2e7' }),
  prop('cy-boat-4', 'boat', [-12, -1, 98], { scale: 2, color: '#ffffff', accent: '#2fa8cc' }),
];

export const CYPRUS_WORLD: WorldDefinition = {
  id: 'cyprus',
  name: 'Cyprus',
  subtitle: 'Larnaca aan zee',
  order: 1,
  unlockedBy: null,
  description:
    'Zon, zee en palmbomen. Spring over de pier, verzamel vijf wereldsterren en bereik de havenpoort.',
  flag: { direction: 'horizontal', bands: ['#ffffff', '#ffffff'], emblem: { color: '#d47600', shape: 'leaf' } },
  badgeId: 'badge-cyprus',
  stampLabel: 'LARNACA · CYPRUS',
  missionIds: [
    'cyprus-stars',
    'cyprus-checkpoint',
    'cyprus-quiz',
    'cyprus-harbour',
    'cyprus-talk-nikos',
    'cyprus-watch-vlog',
  ],
  quizIds: ['quiz-cyprus-1', 'quiz-vlog-cyprus'],
  npcs: [{ npcId: 'npc-nikos', position: [5, 0, -13], rotationY: Math.PI }],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'sea',
  sky: {
    top: '#2f8fd6',
    bottom: '#bfe9ff',
    fog: '#c8ecff',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#fff3c4',
    ambient: 0.8,
    sunIntensity: 1.15,
    sunPosition: [40, 60, -20],
  },
  ground: {
    // Het strand loopt tot z = 30; daarna begint de zee en telt vallen.
    color: SAND,
    size: [76, 60],
    y: 0,
    water: { color: SEA_BLUE, y: -1.2 },
  },
  platforms,
  route,
  props,
  collectibles,
  checkpoints: [{ id: 'cp-cyprus-1', position: [0, 2.8, 43], label: 'Strandvlag' }],
  gates: [
    {
      id: 'gate-cyprus-quiz',
      position: [0, 6.9, 87],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-cyprus-finish',
      position: [0, 10.9, 101],
      label: 'Havenpoort',
      requirement: { type: 'collect', kind: 'star', amount: 5 },
      isFinish: true,
      color: '#f4a259',
    },
  ],
  screens: [
    {
      id: 'screen-cyprus-boulevard',
      position: [-9, 0, -8],
      // Het scherm kijkt terug naar het strand, zodat Mats het ziet aankomen.
      rotationY: Math.PI + 0.4,
      label: 'Vlogscherm boulevard',
      mediaId: 'vlog-cyprus-intro',
      size: [6, 3.4],
    },
  ],
  completionReward: {
    xp: 150,
    coins: 50,
    badge: 'badge-cyprus',
    stamp: 'cyprus',
    unlockCountry: 'belgium',
    souvenir: 'souvenir-cyprus-shell',
  },
};
