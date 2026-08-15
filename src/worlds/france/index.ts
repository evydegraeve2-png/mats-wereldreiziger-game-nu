import type { WorldDefinition } from '@/data/types';
import { prop, scatterProps } from '@/worlds/builders';
import { buildEuropeWorld } from '@/worlds/europeWorld';

/**
 * FRANKRIJK - Parijs, de Loire en de Provence
 * ===========================================
 * Van de daken van Parijs, langs de kastelen van de Loire, naar de
 * lavendelvelden van de Provence.
 */

const STONE = '#e6ddc8';
const ROOF = '#5f6b7a';
const BLUE = '#0055a4';
const RED = '#ef4135';
const LAVENDER = '#8f7fc4';
const GOLD = '#e6b455';

export const FRANCE_WORLD: WorldDefinition = buildEuropeWorld({
  id: 'france',
  name: 'Frankrijk',
  subtitle: 'Parijs, de Loire en de Provence',
  order: 6,
  unlockedBy: 'turkey',
  description:
    'Klim over de zinken daken van Parijs, spring van kasteel naar kasteel langs de Loire en eindig tussen de lavendel van de Provence.',
  flag: { direction: 'vertical', bands: [BLUE, '#ffffff', RED] },
  badgeId: 'badge-france',
  stampLabel: 'PARIJS · FRANKRIJK',
  npcId: 'npc-madame-chantal',
  ambience: 'city',
  chapters: ['Parijs', 'Loire', 'Provence'],

  base: STONE,
  accent: ROOF,
  hazard: '#d8cfb8',
  moving: BLUE,
  bouncy: GOLD,
  paletteA: [STONE, ROOF, '#a8b4c4', '#cbd4de'],
  paletteB: [STONE, LAVENDER, '#c9bde4', '#9fb06a'],

  sky: {
    top: '#4a7fc1',
    bottom: '#dbe7f4',
    fog: '#dfeaf6',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#fff3d8',
    ambient: 0.8,
    sunIntensity: 1.05,
    sunPosition: [-30, 60, -10],
  },
  ground: { color: '#9fae86' },

  missionIds: [
    'france-stars',
    'france-checkpoint',
    'france-quiz',
    'france-finish',
    'france-talk',
    'france-quiz-taal',
    'france-quiz-huiswerk',
  ],
  quizIds: ['quiz-france-1', 'quiz-france-taal', 'quiz-huiswerk-taal'],
  midQuizId: 'quiz-france-1',
  stageQuizzes: [
    { stretch: 'a', stage: 5, label: 'Poort: Frans', quizId: 'quiz-france-taal', color: BLUE },
    {
      stretch: 'a',
      stage: 15,
      label: 'Poort: taalhuiswerk',
      quizId: 'quiz-huiswerk-taal',
      color: '#5c6470',
    },
    { stretch: 'b', stage: 10, label: 'Poort: Frankrijk', quizId: 'quiz-france-1', color: RED },
  ],

  props: [
    prop('fr-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: STONE, accent: ROOF }),
    prop('fr-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#efe6d2', accent: ROOF }),
    prop('fr-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: STONE, accent: BLUE }),
    prop('fr-house-4', 'housing', [24, 0, -16], { scale: 2, color: '#efe6d2', accent: RED }),
    prop('fr-sign', 'sign', [-5, 0, -14], { label: 'Paris', color: BLUE }),
    prop('fr-flag', 'flag', [7, 0, -20], { color: BLUE }),
    // De ijzeren toren, groot en dichtbij zodat je hem echt ziet staan.
    prop('fr-eiffel', 'eiffel', [-22, 0, 42], { scale: 2.2, color: '#8a7f6a', accent: GOLD }),
    prop('fr-eiffel-2', 'eiffel', [26, 0, 96], { scale: 1.3, color: '#8a7f6a', accent: GOLD }),
    // Een triomfpoort aan het begin van de laan.
    prop('fr-arc', 'gate', [20, 0, 22], { scale: 1.6, color: STONE, accent: '#d8cfb8' }),
    // Molens in de Provence.
    prop('fr-mill-1', 'windmill', [-24, 0, 120], { scale: 1.4, color: STONE, accent: '#8a6a4a' }),
    prop('fr-mill-2', 'windmill', [24, 0, 140], { scale: 1.2, color: STONE, accent: '#8a6a4a' }),
    ...scatterProps('fr-tree-l', 'palm', 7, { x: [-30, -10], z: [10, 70], y: 0 }, { color: '#4f7a3a' }),
    ...scatterProps('fr-tree-r', 'palm', 7, { x: [10, 30], z: [10, 70], y: 0 }, { color: '#4f7a3a' }),
    ...scatterProps('fr-lav-l', 'cactus', 6, { x: [-28, -12], z: [80, 130], y: 0 }, { color: LAVENDER }),
    ...scatterProps('fr-lav-r', 'cactus', 6, { x: [12, 28], z: [80, 130], y: 0 }, { color: LAVENDER }),
    prop('fr-lamp-1', 'lamp', [-6, 0, 30], { color: '#f6f2e7' }),
    prop('fr-lamp-2', 'lamp', [6, 0, 44], { color: '#f6f2e7' }),
  ],

  completionReward: {
    xp: 210,
    coins: 75,
    badge: 'badge-france',
    stamp: 'france',
    unlockCountry: 'germany',
    souvenir: 'souvenir-france-lavendel',
  },
});
