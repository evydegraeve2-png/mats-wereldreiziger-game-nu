import type { WorldDefinition } from '@/data/types';
import { prop, scatterProps } from '@/worlds/builders';
import { buildEuropeWorld } from '@/worlds/europeWorld';

/**
 * ENGELAND - Londen, Stonehenge en de kliffen van Dover
 * =====================================================
 * Over de daken van Londen, langs de stenen van Stonehenge, naar de
 * witte kliffen aan zee.
 */

const BRICK = '#9e5a45';
const STONE = '#cfc9bd';
const CHALK = '#f2efe6';
const RED = '#cf142b';
const BLUE = '#00247d';
const GREEN = '#4f7a3a';

export const ENGLAND_WORLD: WorldDefinition = buildEuropeWorld({
  id: 'england',
  name: 'Engeland',
  subtitle: 'Londen, Stonehenge en Dover',
  order: 8,
  unlockedBy: 'germany',
  description:
    'Spring over de rode daken en bussen van Londen, zoek je weg tussen de stenen van Stonehenge en eindig boven op de witte kliffen van Dover.',
  flag: { direction: 'horizontal', bands: ['#ffffff', '#ffffff'], emblem: { color: RED, shape: 'circle' } },
  badgeId: 'badge-england',
  stampLabel: 'LONDEN · ENGELAND',
  npcId: 'npc-mister-oliver',
  ambience: 'city',
  chapters: ['Londen', 'Stonehenge', 'Dover'],

  base: STONE,
  accent: BRICK,
  hazard: '#d8cfc0',
  moving: RED,
  bouncy: BLUE,
  paletteA: [BRICK, STONE, RED, '#b97a62'],
  paletteB: [CHALK, STONE, '#dfe8ef', GREEN],

  sky: {
    top: '#6e88a6',
    bottom: '#dfe6ec',
    fog: '#e2e9ef',
    fogNear: 40,
    fogFar: 175,
    sunColor: '#f2ecd8',
    ambient: 0.74,
    sunIntensity: 0.95,
    sunPosition: [-20, 50, 30],
  },
  ground: { color: '#6f8f5a', water: { color: '#4f7f9e', y: -1.2 } },

  missionIds: [
    'england-stars',
    'england-checkpoint',
    'england-quiz',
    'england-finish',
    'england-talk',
    'england-quiz-taal',
    'england-quiz-huiswerk',
  ],
  quizIds: ['quiz-england-1', 'quiz-england-taal', 'quiz-huiswerk-werkwoorden'],
  midQuizId: 'quiz-england-1',
  stageQuizzes: [
    { stretch: 'a', stage: 5, label: 'Poort: Engels', quizId: 'quiz-england-taal', color: BLUE },
    {
      stretch: 'a',
      stage: 15,
      label: 'Poort: werkwoorden',
      quizId: 'quiz-huiswerk-werkwoorden',
      color: '#5c6470',
    },
    { stretch: 'b', stage: 10, label: 'Poort: Engeland', quizId: 'quiz-england-1', color: RED },
  ],

  props: [
    prop('en-house-1', 'housing', [-14, 0, -26], { scale: 2.2, color: BRICK, accent: STONE }),
    prop('en-house-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#8f4f3c', accent: STONE }),
    prop('en-house-3', 'housing', [-24, 0, -14], { scale: 1.8, color: BRICK, accent: RED }),
    prop('en-house-4', 'housing', [24, 0, -16], { scale: 2, color: '#8f4f3c', accent: BLUE }),
    prop('en-sign', 'sign', [-5, 0, -14], { label: 'London', color: RED }),
    prop('en-flag', 'flag', [7, 0, -20], { color: RED }),
    // De klokkentoren, groot en dichtbij aan de rand van het pad.
    prop('en-bigben', 'clocktower', [-20, 0, 36], { scale: 2.2, color: '#b9a882', accent: '#e6c86a' }),
    prop('en-tower-2', 'clocktower', [24, 0, 100], { scale: 1.3, color: STONE, accent: BLUE }),
    // Een stadspoort bij de ingang van Londen.
    prop('en-gate', 'gate', [19, 0, 20], { scale: 1.6, color: STONE, accent: BRICK }),
    // Stonehenge: staande stenen in een rij, ver buiten de looplijn.
    ...scatterProps('en-stone-l', 'obelisk', 6, { x: [-28, -12], z: [80, 120], y: 0 }, { color: STONE }),
    ...scatterProps('en-stone-r', 'obelisk', 6, { x: [12, 28], z: [80, 120], y: 0 }, { color: STONE }),
    ...scatterProps('en-tree-l', 'palm', 7, { x: [-30, -12], z: [10, 70], y: 0 }, { color: GREEN }),
    ...scatterProps('en-tree-r', 'palm', 7, { x: [12, 30], z: [10, 70], y: 0 }, { color: GREEN }),
    prop('en-boat-1', 'boat', [-20, -1, 150], { scale: 1.6, color: '#f2f2f2', accent: BLUE }),
    prop('en-lamp-1', 'lamp', [-6, 0, 30], { color: '#f6f2e7' }),
    prop('en-lamp-2', 'lamp', [6, 0, 44], { color: '#f6f2e7' }),
  ],

  completionReward: {
    xp: 240,
    coins: 85,
    badge: 'badge-england',
    stamp: 'england',
    souvenir: 'souvenir-england-kiezel',
  },
});
