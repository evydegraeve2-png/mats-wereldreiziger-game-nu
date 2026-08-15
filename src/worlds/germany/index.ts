import type { WorldDefinition } from '@/data/types';
import { prop, scatterProps } from '@/worlds/builders';
import { buildEuropeWorld } from '@/worlds/europeWorld';

/**
 * DUITSLAND - Berlijn, de Rijn en het Zwarte Woud
 * ===============================================
 * Van de daken van Berlijn, langs de burchten boven de Rijn, naar de
 * donkere dennen van het Zwarte Woud.
 */

const STONE = '#d8d2c6';
const TIMBER = '#6b4a2a';
const BLACK = '#2b2b33';
const RED = '#dd0000';
const GOLD = '#ffce00';
const FOREST = '#2f5f3a';

export const GERMANY_WORLD: WorldDefinition = buildEuropeWorld({
  id: 'germany',
  name: 'Duitsland',
  subtitle: 'Berlijn, de Rijn en het Zwarte Woud',
  order: 7,
  unlockedBy: 'france',
  description:
    'Spring over de daken van Berlijn, klim naar de burchten boven de Rijn en verdwaal bijna in het Zwarte Woud.',
  flag: { direction: 'horizontal', bands: [BLACK, RED, GOLD] },
  badgeId: 'badge-germany',
  stampLabel: 'BERLIJN · DUITSLAND',
  npcId: 'npc-herr-lukas',
  ambience: 'city',
  chapters: ['Berlijn', 'Rijn', 'Zwarte Woud'],

  base: STONE,
  accent: TIMBER,
  hazard: '#c9bda8',
  moving: RED,
  bouncy: GOLD,
  paletteA: [STONE, '#b9b2a2', GOLD, '#e8e2d4'],
  paletteB: [TIMBER, FOREST, '#7f9a6a', STONE],

  sky: {
    top: '#5f7f9e',
    bottom: '#dde6ee',
    fog: '#dfe8f0',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#fff0cc',
    ambient: 0.76,
    sunIntensity: 1.0,
    sunPosition: [25, 55, -25],
  },
  ground: { color: '#7f8f6a' },

  missionIds: [
    'germany-stars',
    'germany-checkpoint',
    'germany-quiz',
    'germany-finish',
    'germany-talk',
    'germany-quiz-taal',
    'germany-quiz-huiswerk',
  ],
  quizIds: ['quiz-germany-1', 'quiz-germany-taal', 'quiz-huiswerk-rekenen'],
  midQuizId: 'quiz-germany-1',
  stageQuizzes: [
    { stretch: 'a', stage: 5, label: 'Poort: Duits', quizId: 'quiz-germany-taal', color: GOLD },
    {
      stretch: 'a',
      stage: 15,
      label: 'Poort: rekenhuiswerk',
      quizId: 'quiz-huiswerk-rekenen',
      color: '#5c6470',
    },
    { stretch: 'b', stage: 10, label: 'Poort: Duitsland', quizId: 'quiz-germany-1', color: RED },
  ],

  props: [
    prop('de-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: STONE, accent: TIMBER }),
    prop('de-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#efe8d8', accent: TIMBER }),
    prop('de-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: STONE, accent: RED }),
    prop('de-house-4', 'housing', [24, 0, -16], { scale: 2, color: '#efe8d8', accent: BLACK }),
    prop('de-sign', 'sign', [-5, 0, -14], { label: 'Berlin', color: RED }),
    prop('de-flag', 'flag', [7, 0, -20], { color: GOLD }),
    // De poort met de zuilen, vlak naast het pad zodat je eronderdoor kijkt.
    prop('de-gate', 'gate', [-18, 0, 24], { scale: 2, color: STONE, accent: '#b9b2a2' }),
    prop('de-gate-2', 'gate', [20, 0, 70], { scale: 1.4, color: STONE, accent: '#b9b2a2' }),
    // Burchten met klokkentorens boven de Rijn.
    prop('de-castle-1', 'clocktower', [-24, 0, 90], { scale: 1.6, color: '#9a8f7a', accent: GOLD }),
    prop('de-castle-2', 'clocktower', [25, 0, 118], { scale: 1.2, color: '#9a8f7a', accent: RED }),
    // Molens aan de rand van het Zwarte Woud.
    prop('de-mill', 'windmill', [-22, 0, 140], { scale: 1.4, color: STONE, accent: TIMBER }),
    ...scatterProps('de-pine-l', 'palm', 9, { x: [-30, -10], z: [60, 140], y: 0 }, { color: FOREST }),
    ...scatterProps('de-pine-r', 'palm', 9, { x: [10, 30], z: [60, 140], y: 0 }, { color: FOREST }),
    prop('de-lamp-1', 'lamp', [-6, 0, 30], { color: '#f6f2e7' }),
    prop('de-lamp-2', 'lamp', [6, 0, 44], { color: '#f6f2e7' }),
  ],

  completionReward: {
    xp: 220,
    coins: 78,
    badge: 'badge-germany',
    stamp: 'germany',
    unlockCountry: 'england',
    souvenir: 'souvenir-germany-koekoeksklok',
  },
});
