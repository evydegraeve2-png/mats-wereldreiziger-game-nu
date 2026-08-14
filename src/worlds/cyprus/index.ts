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
 * CYPRUS - Larnaca, Nicosia en Paphos
 * ===================================
 * De langste obby van het spel, in drie hoofdstukken:
 *
 *  1. z =  21 ..  61   Larnaca: strand, pier en de smalle steiger
 *  2. z =  64 ..  97   Nicosia: over de Groene Lijn met de VN-blauwhelmen
 *  3. z = 102 .. 120   Paphos: omhoog naar de Rots van Aphrodite
 *
 * Moeilijkheidsgraad is bewust opgeschroefd (Mats is 10):
 * smallere platformen, grotere gaten, meer bewegende delen en
 * wegvallende tegels die sneller verdwijnen. Alle sprongen blijven
 * binnen wat de speler haalt - de leveltest bewaakt dat.
 */

const SAND = '#e9d5a5';
const DECK = '#c98b52';
const DECK_ACCENT = '#a86c3a';
const SEA_BLUE = '#2fa8cc';
const SUN = '#f4a259';
const WHITE = '#f6f2e7';
const UN_BLUE = '#5b92e5';
const STONE = '#d8c9a8';

/** Lange obby-stukken; de generator staat in worlds/builders.ts. */
const stretchLarnaca = obbyStretch({
  prefix: 'cy-a',
  from: [0, 3.8, 60],
  stages: 8,
  base: DECK,
  accent: DECK_ACCENT,
  hazard: '#dcb887',
  moving: SEA_BLUE,
});

const stretchNicosia = obbyStretch({
  prefix: 'cy-b',
  from: [0, 9.2, 137],
  stages: 8,
  base: STONE,
  accent: DECK_ACCENT,
  hazard: '#cfc0a0',
  moving: UN_BLUE,
});

const stretchPaphos = obbyStretch({
  prefix: 'cy-c',
  from: [0, 16.2, 200],
  stages: 6,
  rise: 0.2,
  base: STONE,
  accent: SUN,
  hazard: '#e0cba8',
  moving: SEA_BLUE,
});

const platforms: PlatformDef[] = [
  /* ---------------- 1. Larnaca: het strand en de pier ---------------- */
  staticPlatform('cy-step', [0, 0.2, 21], [8, 0.4, 3], DECK, DECK_ACCENT),
  staticPlatform('cy-p1', [0, 0.6, 26], [8, 1, 7], DECK, DECK_ACCENT),

  // Smaller dek, en het gat wordt groter dan in het begin.
  staticPlatform('cy-p2', [0, 1.4, 33.5], [5, 1, 4], DECK, DECK_ACCENT),

  // Vlot dat over de volle breedte heen en weer vaart.
  movingPlatform('cy-p3', [-4, 2.2, 39.5], [4, 2.2, 39.5], [3.5, 0.8, 3.5], SEA_BLUE, 5),

  // Checkpointeiland (smal).
  staticPlatform('cy-p4', [0, 3.0, 45], [4.5, 1, 4], DECK, DECK_ACCENT),

  // Hele smalle steiger: recht lopen of je valt in zee.
  bridge('cy-p5', [0, 3.4, 51], [1.6, 0.4, 8], DECK_ACCENT),

  // Lange pier over zee (8 stages).
  ...stretchLarnaca,

  staticPlatform('cy-p6', [0, 5.6, 101], [5, 1, 5], DECK, DECK_ACCENT),

  /* ------------- 2. Nicosia: de Groene Lijn en de muren -------------- */
  bouncyPad('cy-p7', [0, 6.0, 106], [2.6, 0.6, 3], SUN, 15),

  staticPlatform('cy-p8', [0, 8.6, 111], [5, 1, 5], STONE, DECK_ACCENT),

  // Slagboom bij de grensovergang.
  rotatingBar('cy-obst-1', [0, 9.7, 111], [9, 0.6, 0.8], '#8f5c34', 1.3),

  // De Groene Lijn: vijf smalle tegels die snel wegvallen.
  vanishingTile('cy-p9', [0, 8.8, 117], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p10', [0, 8.8, 120.5], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p11', [0, 8.8, 124], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p12', [0, 8.8, 127.5], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p12b', [0, 8.8, 131], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),

  // Over de Venetiaanse muren (8 stages).
  ...stretchNicosia,

  // Quizplein voor de muren.
  staticPlatform('cy-p13', [0, 11.0, 178], [6, 1, 5], STONE, DECK_ACCENT),

  /* --------------- 3. Paphos: naar de Rots van Aphrodite ------------- */
  lift('cy-p14', [0, 11.6, 185], 3.5, [4, 0.8, 4], '#7fb2c9', 8),

  // Vlot dat naar de rots toe vaart. Het beweegt in de lengte (niet
  // zijwaarts), zodat het altijd in de looplijn blijft liggen.
  movingPlatform('cy-p14b', [0, 15.6, 191], [0, 15.6, 194.5], [3.5, 0.8, 3.5], SEA_BLUE, 4.5),

  // Laatste klim over de kliffen (6 stages).
  ...stretchPaphos,

  // Rotsplateau (finish).
  staticPlatform('cy-p15', [0, 17.6, 231], [12, 1, 9], STONE, SUN),

  staticPlatform('cy-rail-l', [-6.2, 18.5, 231], [0.4, 0.8, 9], WHITE),
  staticPlatform('cy-rail-r', [6.2, 18.5, 231], [0.4, 0.8, 9], WHITE),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  'cy-step',
  'cy-p1',
  'cy-p2',
  'cy-p3',
  'cy-p4',
  'cy-p5',
  ...stretchLarnaca.map((p) => p.id),
  'cy-p6',
  'cy-p7',
  'cy-p8',
  'cy-p9',
  'cy-p10',
  'cy-p11',
  'cy-p12',
  'cy-p12b',
  ...stretchNicosia.map((p) => p.id),
  'cy-p13',
  'cy-p14',
  'cy-p14b',
  ...stretchPaphos.map((p) => p.id),
  'cy-p15',
];

const collectibles: CollectibleDef[] = [
  // Tien wereldsterren, verspreid over alle drie de hoofdstukken.
  collectible('cy-star-1', 'star', [0, 2.2, 26]),
  collectible('cy-star-2', 'star', [0, 3.0, 33.5]),
  collectible('cy-star-3', 'star', [0, 4.6, 45]),
  collectible('cy-star-4', 'star', [0, 5.4, 60]),
  collectible('cy-star-5', 'star', [0, 6.3, 80]),
  collectible('cy-star-6', 'star', [0, 10.2, 111]),
  collectible('cy-star-7', 'star', [0, 10.2, 124]),
  collectible('cy-star-8', 'star', [0, 11.1, 147]),
  collectible('cy-star-9', 'star', [0, 12.1, 167]),
  collectible('cy-star-10', 'star', [0, 18.1, 210]),

  // Munten als broodkruimelspoor.
  ...coinLine('cy-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('cy-coin-b', [0, 2.4, 27], [0, 3.0, 34], 4),
  ...coinLine('cy-coin-c', [0, 4.4, 48], [0, 4.4, 55], 4),
  ...coinLine('cy-coin-d', [0, 5.6, 65], [0, 6.6, 95], 6),
  ...coinLine('cy-coin-e', [0, 10.0, 117], [0, 10.0, 131], 5),
  ...coinLine('cy-coin-f', [0, 10.6, 142], [0, 11.6, 172], 6),
  ...coinLine('cy-coin-g', [-4, 19.1, 229], [4, 19.1, 229], 4, 2),
];

const props: PropDef[] = [
  // Larnaca: hotels en boulevard achter de startplek.
  prop('cy-hotel-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f3e2c7', accent: '#d98f5a' }),
  prop('cy-hotel-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#f7ead2', accent: '#c96f4a' }),
  prop('cy-hotel-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#efe0c4', accent: '#e0a458' }),
  prop('cy-sign-start', 'sign', [-5, 0, -14], { label: 'Larnaca', color: '#2f6f8f' }),
  prop('cy-flag', 'flag', [7, 0, -20], { color: SUN }),

  // Nicosia: de bufferzone met VN-blauwhelmen en Ledra Street.
  prop('cy-sign-nicosia', 'sign', [-5.5, 9.1, 114], { label: 'Nicosia', color: '#2f6f8f' }),
  prop('cy-sign-ledra', 'sign', [5.5, 9.1, 129], { label: 'Ledra Street', color: '#4a7a4a' }),
  prop('cy-un-flag-1', 'flag', [-6.5, 9.1, 117], { color: UN_BLUE }),
  prop('cy-un-flag-2', 'flag', [6.5, 9.1, 124], { color: UN_BLUE }),
  prop('cy-un-flag-3', 'flag', [-6.5, 9.1, 131], { color: UN_BLUE }),
  prop('cy-lamp-nic-1', 'lamp', [-5, 11.5, 178], { color: WHITE }),
  prop('cy-lamp-nic-2', 'lamp', [5, 11.5, 178], { color: WHITE }),

  // Paphos: de rots en het zeezicht.
  prop('cy-sign-paphos', 'sign', [-5.5, 16.7, 197], { label: 'Paphos', color: '#8f6f2f' }),
  prop('cy-obelisk-aphrodite', 'obelisk', [0, 18.1, 238], { scale: 1.8, color: STONE, accent: SUN }),

  // Decor blijft bewust buiten de loopcorridor (x tussen -8 en 8).
  ...scatterProps('cy-palm-l', 'palm', 7, { x: [-30, -9], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-palm-r', 'palm', 7, { x: [9, 30], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-parasol-l', 'parasol', 4, { x: [-22, -9], z: [2, 22], y: 0 }, { color: '#e4572e' }),
  ...scatterProps('cy-parasol-r', 'parasol', 4, { x: [9, 22], z: [2, 22], y: 0 }, { color: '#f2c14e' }),
  prop('cy-boat-1', 'boat', [-16, -1, 34], { scale: 1.4, color: '#f2f2f2', accent: '#2f6f8f' }),
  prop('cy-boat-2', 'boat', [18, -1, 52], { scale: 1.2, color: '#f7d08a', accent: '#c05746' }),
  prop('cy-boat-3', 'boat', [-20, -1, 190], { scale: 1.6, color: '#eaeaea', accent: '#c8102e' }),
  prop('cy-boat-4', 'boat', [-12, -1, 226], { scale: 2, color: '#ffffff', accent: SEA_BLUE }),
];

export const CYPRUS_WORLD: WorldDefinition = {
  id: 'cyprus',
  name: 'Cyprus',
  subtitle: 'Larnaca, Nicosia en Paphos',
  order: 1,
  unlockedBy: null,
  description:
    'Van het strand van Larnaca, over de Groene Lijn in Nicosia met de VN-blauwhelmen, naar de Rots van Aphrodite bij Paphos.',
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
    'cyprus-talk-peter',
    'cyprus-expert-quiz',
    'cyprus-green-line',
    'cyprus-pier',
    'cyprus-cliffs',
  ],
  quizIds: ['quiz-cyprus-1', 'quiz-vlog-cyprus', 'quiz-cyprus-2'],
  npcs: [
    { npcId: 'npc-nikos', position: [5, 0, -13], rotationY: Math.PI },
    // Peter staat bij het quizplein in Nicosia, vlak voor de zwaarste quiz.
    { npcId: 'npc-peter', position: [2.5, 11.5, 178], rotationY: Math.PI },
  ],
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
  checkpoints: [
    { id: 'cp-cyprus-1', position: [0, 3.5, 45], label: 'Strandvlag' },
    { id: 'cp-cyprus-2', position: [0, 6.1, 101], label: 'Piervlag' },
    { id: 'cp-cyprus-3', position: [0, 11.5, 178], label: 'Muurvlag Nicosia' },
    { id: 'cp-cyprus-4', position: [0, 16.7, 200], label: 'Klifvlag Paphos' },
  ],
  gates: [
    {
      id: 'gate-cyprus-quiz',
      position: [0, 11.5, 181],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-cyprus-finish',
      position: [0, 18.1, 236],
      label: 'Rotspoort',
      requirement: { type: 'collect', kind: 'star', amount: 10 },
      isFinish: true,
      color: SUN,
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
