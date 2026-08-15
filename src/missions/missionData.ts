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
    title: 'Tien wereldsterren',
    description:
      'Verzamel tien wereldsterren: op de pier van Larnaca, over de Groene Lijn in Nicosia en op de kliffen van Paphos.',
    objective: { type: 'collect', target: 'star', amount: 10 },
    reward: { xp: 180, coins: 60, accessory: 'binoculars' },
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
      outfit: 'ranger-hat',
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

  {
    id: 'cyprus-talk-peter',
    world: 'cyprus',
    order: 7,
    title: 'Praat met Snottertje',
    description: 'Zoek Peter op het quizplein in Nicosia en vraag hem wat AI eigenlijk is.',
    objective: { type: 'talk', target: 'npc-peter', amount: 1 },
    reward: { xp: 40, coins: 15 },
  },
  {
    id: 'cyprus-green-line',
    world: 'cyprus',
    order: 8,
    title: 'Over de Groene Lijn',
    description:
      'Steek de vijf wegvallende tegels van de bufferzone over en bereik de muurvlag in Nicosia.',
    objective: { type: 'reach', target: 'cp-cyprus-3', amount: 1 },
    reward: { xp: 120, coins: 45, souvenir: 'souvenir-cyprus-blue-helmet' },
  },
  {
    id: 'cyprus-expert-quiz',
    world: 'cyprus',
    order: 9,
    title: 'Peters expertquiz',
    description: 'Beantwoord alle zes de moeilijke vragen van Peter "Snottertje" foutloos.',
    objective: { type: 'quiz', target: 'quiz-cyprus-2', amount: 1 },
    reward: { xp: 160, coins: 70, souvenir: 'souvenir-cyprus-ai-chip' },
  },

  {
    id: 'cyprus-pier',
    world: 'cyprus',
    order: 10,
    title: 'Tot het einde van de pier',
    description: 'Loop de hele lange pier van Larnaca af en bereik de piervlag.',
    objective: { type: 'reach', target: 'cp-cyprus-2', amount: 1 },
    reward: { xp: 90, coins: 30 },
  },
  {
    id: 'cyprus-cliffs',
    world: 'cyprus',
    order: 11,
    title: 'De kliffen van Paphos',
    description: 'Klim over de laatste kliffen en bereik de klifvlag bij de Rots van Aphrodite.',
    objective: { type: 'reach', target: 'cp-cyprus-4', amount: 1 },
    reward: { xp: 140, coins: 55, souvenir: 'souvenir-cyprus-aphrodite' },
  },

  {
    id: 'cyprus-quiz-larnaca',
    world: 'cyprus',
    order: 12,
    title: 'Poort van Larnaca',
    description: 'Beantwoord de vragen over het zoutmeer, NUSA Beach en de Finikoudes.',
    objective: { type: 'quiz', target: 'quiz-cyprus-larnaca', amount: 1 },
    reward: { xp: 70, coins: 25 },
  },
  {
    id: 'cyprus-quiz-nicosia',
    world: 'cyprus',
    order: 13,
    title: 'Poort van de Groene Lijn',
    description: 'Laat de blauwhelmen zien dat je weet wat de Groene Lijn en Ledra Street zijn.',
    objective: { type: 'quiz', target: 'quiz-cyprus-nicosia', amount: 1 },
    reward: { xp: 90, coins: 35 },
  },
  {
    id: 'cyprus-quiz-paphos',
    world: 'cyprus',
    order: 14,
    title: 'Poort van Paphos',
    description: 'Vragen over Aphrodite, de zeeschildpadden van Lara Bay en de Blue Lagoon.',
    objective: { type: 'quiz', target: 'quiz-cyprus-paphos', amount: 1 },
    reward: { xp: 90, coins: 35 },
  },

  {
    id: 'cyprus-quiz-grieks',
    world: 'cyprus',
    order: 15,
    title: 'Grieks leren',
    description: 'Leer het Griekse alfabet, je eigen naam in het Grieks, en kalimera.',
    objective: { type: 'quiz', target: 'quiz-cyprus-grieks', amount: 1 },
    reward: { xp: 110, coins: 45, souvenir: 'souvenir-cyprus-alfabet' },
  },
  {
    id: 'cyprus-quiz-schildpadden',
    world: 'cyprus',
    order: 16,
    title: 'Schildpaddenexpert',
    description: 'Alles over de zeeschildpadden van Lara Bay en waarom ze beschermd worden.',
    objective: { type: 'quiz', target: 'quiz-cyprus-schildpadden', amount: 1 },
    reward: { xp: 110, coins: 45, souvenir: 'souvenir-cyprus-schildpad' },
  },
  {
    id: 'cyprus-quiz-wetenschap',
    world: 'cyprus',
    order: 17,
    title: 'Zwarte gaten en licht',
    description: 'Laat Peter zien dat je snapt wat een zwart gat is en waarom de lucht blauw is.',
    objective: { type: 'quiz', target: 'quiz-peter-wetenschap', amount: 1 },
    reward: { xp: 150, coins: 65, souvenir: 'souvenir-cyprus-sterrenkaart' },
  },

  {
    id: 'cyprus-quiz-dieren',
    world: 'cyprus',
    order: 18,
    title: 'Kakkerlakkensafari',
    description: 'Kakkerlakken van 300 miljoen jaar oud en vleermuizen die met echo’s zien.',
    objective: { type: 'quiz', target: 'quiz-cyprus-dieren', amount: 1 },
    reward: { xp: 120, coins: 50, souvenir: 'souvenir-cyprus-kakkerlak' },
  },
  {
    id: 'cyprus-quiz-zoutmeer',
    world: 'cyprus',
    order: 19,
    title: 'Het zoutmeer',
    description: 'Waarom flamingo’s roze worden en waarom het meer in de zomer wit is.',
    objective: { type: 'quiz', target: 'quiz-cyprus-zoutmeer', amount: 1 },
    reward: { xp: 120, coins: 50, souvenir: 'souvenir-cyprus-zoutkristal' },
  },
  {
    id: 'cyprus-quiz-getijden',
    world: 'cyprus',
    order: 20,
    title: 'Eb en vloed',
    description: 'De maan, springtij, en waarom de zee hier nauwelijks stijgt of daalt.',
    objective: { type: 'quiz', target: 'quiz-cyprus-getijden', amount: 1 },
    reward: { xp: 140, coins: 60 },
  },
  {
    id: 'cyprus-quiz-zon',
    world: 'cyprus',
    order: 21,
    title: 'De zon en de aarde',
    description: 'Waarom de zon in het oosten opkomt en het in Aalst langer licht blijft.',
    objective: { type: 'quiz', target: 'quiz-cyprus-zon', amount: 1 },
    reward: { xp: 130, coins: 55 },
  },

  {
    id: 'cyprus-quiz-gebouwen',
    world: 'cyprus',
    order: 22,
    title: 'Bouwmeester',
    description:
      'De Agios Lazaroskerk, de Djami Kebir, 62 gouden koepels en hoe luchtbogen een dak dragen.',
    objective: { type: 'quiz', target: 'quiz-cyprus-gebouwen', amount: 1 },
    reward: { xp: 130, coins: 55, souvenir: 'souvenir-cyprus-sleutelsteen' },
  },

  {
    id: 'cyprus-quiz-rekenen',
    world: 'cyprus',
    order: 23,
    title: 'Rekenen op reis',
    description: 'Pizzastukken, ijsjes, zonuren en een hardlopende kakkerlak.',
    objective: { type: 'quiz', target: 'quiz-rekenen-cyprus', amount: 1 },
    reward: { xp: 110, coins: 45, souvenir: 'souvenir-cyprus-rekenmachine' },
  },

  /* ----------------------------- België ----------------------------- */
  {
    id: 'belgium-waffles',
    world: 'belgium',
    order: 1,
    title: 'Acht wafels',
    description: 'Verzamel acht wafels op de Brusselse daken.',
    objective: { type: 'collect', target: 'waffle', amount: 8 },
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
      accessory: 'compass',
    },
  },

  {
    id: 'belgium-quiz-land',
    world: 'belgium',
    order: 5,
    title: 'Ken je eigen land',
    description: 'Ajuinen, het Atomium, drie landstalen en de frietjes.',
    objective: { type: 'quiz', target: 'quiz-belgium-2', amount: 1 },
    reward: { xp: 100, coins: 40 },
  },
  {
    id: 'belgium-quiz-rekenen',
    world: 'belgium',
    order: 6,
    title: 'Rekenen in Brussel',
    description: 'Bollen van het Atomium, wafels, fietsen en carnavalsuren.',
    objective: { type: 'quiz', target: 'quiz-rekenen-belgium', amount: 1 },
    reward: { xp: 110, coins: 45 },
  },

  /* ----------------------------- Egypte ----------------------------- */
  {
    id: 'egypt-scarabs',
    world: 'egypt',
    order: 1,
    title: 'Acht scarabeeën',
    description: 'Vind acht gouden scarabeeën in en rond de piramide.',
    objective: { type: 'collect', target: 'scarab', amount: 8 },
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
      unlockCountry: 'croatia',
      souvenir: 'souvenir-egypt-scarab',
    },
  },

  {
    id: 'egypt-quiz-oudheid',
    world: 'egypt',
    order: 5,
    title: 'Het oude Egypte',
    description: 'Hiërogliefen, waarom er piramides staan, de Nijl en de Sfinx.',
    objective: { type: 'quiz', target: 'quiz-egypt-2', amount: 1 },
    reward: { xp: 100, coins: 40 },
  },
  {
    id: 'egypt-quiz-rekenen',
    world: 'egypt',
    order: 6,
    title: 'Rekenen bij de piramide',
    description: 'Zijden tellen, scarabeeën vermenigvuldigen en de Nijl afronden.',
    objective: { type: 'quiz', target: 'quiz-rekenen-egypt', amount: 1 },
    reward: { xp: 110, coins: 45 },
  },

  /* ---------------------------- Kroatië ----------------------------- */
  {
    id: 'croatia-stars',
    world: 'croatia',
    order: 1,
    title: 'Acht sterren in Kroatië',
    description:
      'Verzamel acht wereldsterren op de daken van Dubrovnik, langs de meren van Plitvice en boven Split.',
    objective: { type: 'collect', target: 'star', amount: 8 },
    reward: { xp: 150, coins: 50 },
  },
  {
    id: 'croatia-checkpoint',
    world: 'croatia',
    order: 2,
    title: 'Op de stadsmuur',
    description: 'Activeer de checkpointvlag boven op de muur van Dubrovnik.',
    objective: { type: 'reach', target: 'cp-croatia-1', amount: 1 },
    reward: { xp: 40, coins: 10 },
  },
  {
    id: 'croatia-quiz',
    world: 'croatia',
    order: 3,
    title: 'Vragen van mama Evy',
    description: 'Beantwoord de Kroatië-quiz bij de quizpoort in Split.',
    objective: { type: 'quiz', target: 'quiz-croatia-1', amount: 1 },
    reward: { xp: 80, coins: 20 },
  },
  {
    id: 'croatia-palace',
    world: 'croatia',
    order: 4,
    title: 'Naar het paleis',
    description: 'Bereik de paleispoort bovenop het paleis van Diocletianus in Split.',
    objective: { type: 'reach', target: 'gate-croatia-finish', amount: 1 },
    reward: {
      xp: 180,
      coins: 65,
      badge: 'badge-croatia',
      stamp: 'croatia',
      unlockCountry: 'turkey',
      souvenir: 'souvenir-croatia-stone',
      accessory: 'scarf',
    },
  },
  {
    id: 'croatia-talk-evy',
    world: 'croatia',
    order: 5,
    title: 'Praat met mama Evy',
    description: 'Vraag mama Evy naar de meren van Plitvice.',
    objective: { type: 'talk', target: 'npc-mama-evy', amount: 1 },
    reward: { xp: 30, coins: 10 },
  },

  {
    id: 'croatia-waterfall',
    world: 'croatia',
    order: 6,
    title: 'Over de watervallen',
    description: 'Overleef de wegvallende vlonderplanken en bereik de watervalvlag in Plitvice.',
    objective: { type: 'reach', target: 'cp-croatia-2', amount: 1 },
    reward: { xp: 120, coins: 45, souvenir: 'souvenir-croatia-waterfall' },
  },

  {
    id: 'croatia-quiz-plitvice',
    world: 'croatia',
    order: 7,
    title: 'Poort van Plitvice',
    description: 'Beantwoord de vragen van mama Evy over de meren en de vlonderpaden.',
    objective: { type: 'quiz', target: 'quiz-croatia-plitvice', amount: 1 },
    reward: { xp: 80, coins: 30 },
  },

  {
    id: 'croatia-quiz-taal',
    world: 'croatia',
    order: 8,
    title: 'Kroatisch leren',
    description: 'Leer dobar dan en hvala, en onthoud welke stad de hoofdstad is.',
    objective: { type: 'quiz', target: 'quiz-croatia-taal', amount: 1 },
    reward: { xp: 100, coins: 40 },
  },

  {
    id: 'croatia-quiz-rekenen',
    world: 'croatia',
    order: 9,
    title: 'Rekenen bij de watervallen',
    description: 'Meren aftrekken, kilometers omrekenen en tickets optellen.',
    objective: { type: 'quiz', target: 'quiz-rekenen-croatia', amount: 1 },
    reward: { xp: 110, coins: 45 },
  },

  /* ---------------------------- Turkije ----------------------------- */
  {
    id: 'turkey-stars',
    world: 'turkey',
    order: 1,
    title: 'Acht sterren in Turkije',
    description:
      'Verzamel acht wereldsterren langs de Düden-waterval, de kalkterrassen en de rotsen van Cappadocië.',
    objective: { type: 'collect', target: 'star', amount: 8 },
    reward: { xp: 160, coins: 55 },
  },
  {
    id: 'turkey-checkpoint',
    world: 'turkey',
    order: 2,
    title: 'Op de rotspunt',
    description: 'Activeer de checkpointvlag op de rots bij de Düden-waterval.',
    objective: { type: 'reach', target: 'cp-turkey-1', amount: 1 },
    reward: { xp: 40, coins: 10 },
  },
  {
    id: 'turkey-quiz',
    world: 'turkey',
    order: 3,
    title: 'Vragen van papa Bruno',
    description: 'Beantwoord de Turkije-quiz bij de quizpoort in Cappadocië.',
    objective: { type: 'quiz', target: 'quiz-turkey-1', amount: 1 },
    reward: { xp: 80, coins: 20 },
  },
  {
    id: 'turkey-balloons',
    world: 'turkey',
    order: 4,
    title: 'Naar de luchtballonnen',
    description: 'Bereik het uitkijkpunt waar de ballonnen bij zonsopgang opstijgen.',
    objective: { type: 'reach', target: 'gate-turkey-finish', amount: 1 },
    reward: {
      xp: 200,
      coins: 70,
      badge: 'badge-turkey',
      stamp: 'turkey',
      souvenir: 'souvenir-turkey-lamp',
    },
  },
  {
    id: 'turkey-talk-bruno',
    world: 'turkey',
    order: 5,
    title: 'Praat met papa Bruno',
    description: 'Vraag papa Bruno waarom Pamukkale zo wit is.',
    objective: { type: 'talk', target: 'npc-papa-bruno', amount: 1 },
    reward: { xp: 30, coins: 10 },
  },

  {
    id: 'turkey-terraces',
    world: 'turkey',
    order: 6,
    title: 'De witte terrassen',
    description: 'Klim over de afbrokkelende kalkranden en bereik de terrasvlag in Pamukkale.',
    objective: { type: 'reach', target: 'cp-turkey-2', amount: 1 },
    reward: { xp: 130, coins: 50, souvenir: 'souvenir-turkey-balloon' },
  },

  {
    id: 'turkey-quiz-pamukkale',
    world: 'turkey',
    order: 7,
    title: 'Poort van Pamukkale',
    description: 'Beantwoord de vragen van papa Bruno over het katoenkasteel.',
    objective: { type: 'quiz', target: 'quiz-turkey-pamukkale', amount: 1 },
    reward: { xp: 80, coins: 30 },
  },

  {
    id: 'turkey-quiz-taal',
    world: 'turkey',
    order: 8,
    title: 'Turks leren',
    description: 'Leer merhaba en teşekkür ederim, en welke stad in twee werelddelen ligt.',
    objective: { type: 'quiz', target: 'quiz-turkey-taal', amount: 1 },
    reward: { xp: 100, coins: 40 },
  },

  {
    id: 'turkey-quiz-rekenen',
    world: 'turkey',
    order: 9,
    title: 'Rekenen bij de ballonnen',
    description: 'Ballonnen vermenigvuldigen, lira omrekenen en minuten naar uren.',
    objective: { type: 'quiz', target: 'quiz-rekenen-turkey', amount: 1 },
    reward: { xp: 110, coins: 45 },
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
