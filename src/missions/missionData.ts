import type { MissionDef } from '@/data/types';

/**
 * Alle missies, data-driven.
 *
 * `objective.target` betekent per type:
 *  - collect        -> collectible-soort ('star', 'waffle', 'scarab', 'coin')
 *  - reach          -> id van een checkpoint of gate
 *  - quiz           -> quiz-id
 *  - talk           -> npc-id
 *  - watch          -> media-id
 *  - find           -> collectible-id (specifiek verstopt object)
 *  - complete-obby  -> wereld-id
 */
export const MISSIONS: readonly MissionDef[] = [
  /* ----------------------------- Cyprus ----------------------------- */
  {
    id: 'cyprus-stars',
    world: 'cyprus',
    order: 1,
    title: 'Vijf wereldsterren',
    description: 'Verzamel vijf wereldsterren op de boulevard en het strand van Larnaca.',
    objective: { type: 'collect', target: 'star', amount: 5 },
    reward: { xp: 100, coins: 30 },
  },
  {
    id: 'cyprus-checkpoint',
    world: 'cyprus',
    order: 2,
    title: 'Veilig punt',
    description: 'Activeer de checkpointvlag halverwege de route.',
    objective: { type: 'reach', target: 'cp-cyprus-1', amount: 1 },
    reward: { xp: 40, coins: 10 },
  },
  {
    id: 'cyprus-quiz',
    world: 'cyprus',
    order: 3,
    title: 'Vragen van Nikos',
    description: 'Beantwoord de Cyprus-quiz bij de quizpoort.',
    objective: { type: 'quiz', target: 'quiz-cyprus-1', amount: 1 },
    reward: { xp: 80, coins: 20 },
  },
  {
    id: 'cyprus-harbour',
    world: 'cyprus',
    order: 4,
    title: 'Naar de havenpoort',
    description: 'Bereik de havenpoort aan het einde van de boulevard.',
    objective: { type: 'reach', target: 'gate-cyprus-finish', amount: 1 },
    reward: {
      xp: 150,
      coins: 50,
      badge: 'badge-cyprus',
      stamp: 'cyprus',
      unlockCountry: 'belgium',
      souvenir: 'souvenir-cyprus-shell',
    },
  },
  {
    id: 'cyprus-talk-nikos',
    world: 'cyprus',
    order: 5,
    title: 'Praat met Nikos',
    description: 'Zoek havenmeester Nikos op en luister naar zijn verhaal.',
    objective: { type: 'talk', target: 'npc-nikos', amount: 1 },
    reward: { xp: 30, coins: 10 },
  },

  /* ----------------------------- België ----------------------------- */
  {
    id: 'belgium-waffles',
    world: 'belgium',
    order: 1,
    title: 'Vijf wafels',
    description: 'Verzamel vijf wafels op de Brusselse daken.',
    objective: { type: 'collect', target: 'waffle', amount: 5 },
    reward: { xp: 100, coins: 30 },
  },
  {
    id: 'belgium-checkpoint',
    world: 'belgium',
    order: 2,
    title: 'Halte tram',
    description: 'Activeer de checkpointvlag bij de tramhalte op het dak.',
    objective: { type: 'reach', target: 'cp-belgium-1', amount: 1 },
    reward: { xp: 40, coins: 10 },
  },
  {
    id: 'belgium-quiz',
    world: 'belgium',
    order: 3,
    title: 'Vragen van Louise',
    description: 'Los de België-quiz op bij de quizpoort.',
    objective: { type: 'quiz', target: 'quiz-belgium-1', amount: 1 },
    reward: { xp: 80, coins: 20 },
  },
  {
    id: 'belgium-atomium',
    world: 'belgium',
    order: 4,
    title: 'Naar de bollentoren',
    description: 'Bereik het eindpunt bovenop de bollentoren.',
    objective: { type: 'reach', target: 'gate-belgium-finish', amount: 1 },
    reward: {
      xp: 150,
      coins: 50,
      badge: 'badge-belgium',
      stamp: 'belgium',
      unlockCountry: 'egypt',
      souvenir: 'souvenir-belgium-waffle',
    },
  },

  /* ----------------------------- Egypte ----------------------------- */
  {
    id: 'egypt-scarabs',
    world: 'egypt',
    order: 1,
    title: 'Vijf scarabeeën',
    description: 'Vind vijf gouden scarabeeën in en rond de piramide.',
    objective: { type: 'collect', target: 'scarab', amount: 5 },
    reward: { xp: 110, coins: 35 },
  },
  {
    id: 'egypt-checkpoint',
    world: 'egypt',
    order: 2,
    title: 'Fakkel aan',
    description: 'Activeer de checkpointvlag bij de fakkels in het doolhof.',
    objective: { type: 'reach', target: 'cp-egypt-1', amount: 1 },
    reward: { xp: 40, coins: 10 },
  },
  {
    id: 'egypt-quiz',
    world: 'egypt',
    order: 3,
    title: 'Vragen van Amari',
    description: 'Beantwoord de Egypte-quiz bij de tempelpoort.',
    objective: { type: 'quiz', target: 'quiz-egypt-1', amount: 1 },
    reward: { xp: 80, coins: 20 },
  },
  {
    id: 'egypt-treasure',
    world: 'egypt',
    order: 4,
    title: 'Naar de schatkamer',
    description: 'Ontsnap uit de piramide en bereik de schatkamer.',
    objective: { type: 'reach', target: 'gate-egypt-finish', amount: 1 },
    reward: {
      xp: 170,
      coins: 60,
      badge: 'badge-egypt',
      stamp: 'egypt',
      souvenir: 'souvenir-egypt-scarab',
    },
  },

  /* --------------------------- Media-missie -------------------------- */
  {
    id: 'cyprus-watch-vlog',
    world: 'cyprus',
    order: 6,
    title: 'Bekijk de vlog',
    description: 'Bekijk de vlog op het grote scherm bij de boulevard.',
    objective: { type: 'watch', target: 'vlog-cyprus-intro', amount: 1 },
    reward: { xp: 40, coins: 15 },
  },
];

const MISSION_BY_ID = new Map(MISSIONS.map((m) => [m.id, m]));

export function getMission(id: string): MissionDef | undefined {
  return MISSION_BY_ID.get(id);
}

export function getMissionsForWorld(world: string): MissionDef[] {
  return MISSIONS.filter((m) => m.world === world).sort((a, b) => a.order - b.order);
}
