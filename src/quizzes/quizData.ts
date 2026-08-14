import type { QuizDef } from '@/data/types';

/**
 * Alle quizzen, volledig data-driven.
 * Nieuwe quiz toevoegen: object toevoegen aan deze lijst en het id koppelen
 * aan een wereld (WorldDefinition.quizIds) en/of een quizpoort.
 *
 * Zie CONTENT-GUIDE.md.
 */
export const QUIZZES: readonly QuizDef[] = [
  /* ----------------------------- Cyprus ----------------------------- */
  {
    id: 'quiz-cyprus-1',
    world: 'cyprus',
    title: 'Cyprus-quiz',
    intro: 'Havenmeester Nikos wil weten of je goed hebt opgelet in Larnaca!',
    reward: { xp: 60, coins: 25 },
    questions: [
      {
        id: 'cy-q1',
        type: 'multiple-choice',
        prompt: 'Aan welke kust van Cyprus ligt Larnaca?',
        answers: [
          { id: 'a', label: 'Westkust', correct: false },
          { id: 'b', label: 'Oostkust', correct: true },
          { id: 'c', label: 'Noordkust', correct: false },
        ],
        hint: 'Denk aan de kant waar de zon opkomt boven de zee.',
        explanation: 'Larnaca ligt aan de oostkust van Cyprus, aan de Middellandse Zee.',
      },
      {
        id: 'cy-q2',
        type: 'true-false',
        prompt: 'Cyprus is een eiland.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Rondom Cyprus is overal water te zien.',
        explanation: 'Klopt! Cyprus is een eiland in de Middellandse Zee.',
      },
      {
        id: 'cy-q3',
        type: 'answer-door',
        prompt: 'In welke zee ligt Cyprus?',
        answers: [
          { id: 'a', label: 'Middellandse Zee', correct: true },
          { id: 'b', label: 'Noordzee', correct: false },
          { id: 'c', label: 'Zwarte Zee', correct: false },
        ],
        hint: 'Deze zee ligt tussen Europa en Afrika en is lekker warm.',
        explanation: 'Cyprus ligt in de Middellandse Zee, daarom is het er zo warm.',
      },
    ],
  },

  /* ----------------------------- België ----------------------------- */
  {
    id: 'quiz-belgium-1',
    world: 'belgium',
    title: 'België-quiz',
    intro: 'Gids Louise heeft drie vragen over België voor je.',
    reward: { xp: 60, coins: 25 },
    questions: [
      {
        id: 'be-q1',
        type: 'multiple-choice',
        prompt: 'Wat is de hoofdstad van België?',
        answers: [
          { id: 'a', label: 'Brugge', correct: false },
          { id: 'b', label: 'Brussel', correct: true },
          { id: 'c', label: 'Antwerpen', correct: false },
        ],
        hint: 'In deze stad staat ook het Atomium.',
        explanation: 'Brussel is de hoofdstad van België én van de Europese Unie.',
      },
      {
        id: 'be-q2',
        type: 'correct-tile',
        prompt: 'Welke lekkernij komt uit België?',
        answers: [
          { id: 'a', label: 'Wafels', correct: true },
          { id: 'b', label: 'Sushi', correct: false },
          { id: 'c', label: 'Pizza', correct: false },
        ],
        hint: 'Je hebt er net vijf van verzameld op de daken!',
        explanation: 'Belgische wafels zijn wereldberoemd. Net als frieten en chocolade.',
      },
      {
        id: 'be-q3',
        type: 'true-false',
        prompt: 'In België worden meerdere talen gesproken.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Denk aan Nederlands, Frans en Duits.',
        explanation: 'België heeft drie officiële talen: Nederlands, Frans en Duits.',
      },
    ],
  },

  /* ----------------------------- Egypte ----------------------------- */
  {
    id: 'quiz-egypt-1',
    world: 'egypt',
    title: 'Egypte-quiz',
    intro: 'Tempelwachter Amari bewaakt de schatkamer. Beantwoord zijn vragen!',
    reward: { xp: 70, coins: 30 },
    questions: [
      {
        id: 'eg-q1',
        type: 'multiple-choice',
        prompt: 'Welke rivier stroomt door Egypte?',
        answers: [
          { id: 'a', label: 'Nijl', correct: true },
          { id: 'b', label: 'Amazone', correct: false },
          { id: 'c', label: 'Donau', correct: false },
        ],
        hint: 'Deze rivier is een van de langste rivieren ter wereld.',
        explanation: 'De Nijl stroomt door Egypte en zorgt voor water in de woestijn.',
      },
      {
        id: 'eg-q2',
        type: 'multiple-choice',
        prompt: 'Hoe heten de grote driehoekige bouwwerken in Egypte?',
        answers: [
          { id: 'a', label: 'Piramides', correct: true },
          { id: 'b', label: 'Iglo’s', correct: false },
          { id: 'c', label: 'Windmolens', correct: false },
        ],
        hint: 'Je springt er net overheen; ze hebben een puntige top.',
        explanation: 'De piramides van Egypte zijn duizenden jaren oud.',
      },
      {
        id: 'eg-q3',
        type: 'true-false',
        prompt: 'In Egypte ligt een grote woestijn.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Kijk om je heen: overal zand.',
        explanation: 'Een groot deel van Egypte bestaat uit de Sahara-woestijn.',
      },
    ],
  },

  /* --------------------- Voorbeeld: quiz na een vlog ---------------- */
  {
    id: 'quiz-vlog-cyprus',
    world: 'cyprus',
    title: 'Vraag na de vlog',
    intro: 'Je hebt de vlog bekeken. Eén vraagje!',
    reward: { xp: 25, coins: 10 },
    questions: [
      {
        id: 'vlog-cy-q1',
        type: 'after-vlog',
        mediaId: 'vlog-cyprus-intro',
        prompt: 'Waar speelt deze vlog zich af?',
        answers: [
          { id: 'a', label: 'In Larnaca op Cyprus', correct: true },
          { id: 'b', label: 'Op de Noordpool', correct: false },
          { id: 'c', label: 'In de ruimte', correct: false },
        ],
        hint: 'Je ziet zee, palmbomen en een haven.',
        explanation: 'Precies, deze vlog is opgenomen in Larnaca op Cyprus.',
      },
    ],
  },

  /* ------------------- Cyprus: de expertquiz van Peter --------------- */
  {
    id: 'quiz-cyprus-2',
    world: 'cyprus',
    title: 'Peters expertquiz',
    intro: 'Peter "Snottertje" heeft de moeilijkste vragen bewaard. Durf je?',
    reward: { xp: 140, coins: 60 },
    questions: [
      {
        id: 'cy2-q1',
        type: 'multiple-choice',
        prompt: 'Nicosia is de enige hoofdstad ter wereld met iets bijzonders. Wat?',
        answers: [
          { id: 'a', label: 'Hij is in tweeën gedeeld door een bufferzone', correct: true },
          { id: 'b', label: 'Hij ligt helemaal onder de grond', correct: false },
          { id: 'c', label: 'Hij drijft op het water', correct: false },
          { id: 'd', label: 'Er wonen geen kinderen', correct: false },
        ],
        hint: 'Denk aan de groene streep die dwars door de stad loopt.',
        explanation:
          'Nicosia is de laatste verdeelde hoofdstad van Europa. De Groene Lijn splitst de stad in een Grieks-Cypriotisch en een Turks-Cypriotisch deel.',
      },
      {
        id: 'cy2-q2',
        type: 'multiple-choice',
        prompt: 'Waarom dragen de VN-soldaten in de bufferzone blauwe helmen?',
        answers: [
          { id: 'a', label: 'Zodat iedereen ziet dat ze vredessoldaten zijn', correct: true },
          { id: 'b', label: 'Omdat blauw hun lievelingskleur is', correct: false },
          { id: 'c', label: 'Om zich te verstoppen tegen de lucht', correct: false },
          { id: 'd', label: 'Omdat ze bij de brandweer horen', correct: false },
        ],
        hint: 'Ze komen niet om te vechten, maar om ervoor te zorgen dat er niet gevochten wordt.',
        explanation:
          'De blauwe helm is het herkenningsteken van de Verenigde Naties. Je moet van ver kunnen zien dat het vredessoldaten zijn.',
      },
      {
        id: 'cy2-q3',
        type: 'multiple-choice',
        prompt: 'Het zoutmeer van Larnaca zit in de zomer vaak vol… niets. Hoe kan dat?',
        answers: [
          { id: 'a', label: 'Het water verdampt door de hitte en laat zout achter', correct: true },
          { id: 'b', label: 'Iemand trekt er een stop uit', correct: false },
          { id: 'c', label: 'De flamingo’s drinken het leeg', correct: false },
        ],
        hint: 'Wat gebeurt er met een plas water als de zon er lang op schijnt?',
        explanation:
          'In de zomer verdampt het water en blijft er een witte zoutkorst achter. In de winter vult het meer zich weer en komen de flamingo’s terug.',
      },
      {
        id: 'cy2-q4',
        type: 'multiple-choice',
        prompt: 'Volgens de Griekse mythe werd Aphrodite geboren bij Petra tou Romiou. Waaruit?',
        answers: [
          { id: 'a', label: 'Uit het schuim van de zee', correct: true },
          { id: 'b', label: 'Uit een vulkaan', correct: false },
          { id: 'c', label: 'Uit een ei van een adelaar', correct: false },
          { id: 'd', label: 'Uit een olijfboom', correct: false },
        ],
        hint: 'Kijk naar de golven die op de rots stukslaan.',
        explanation:
          'Aphrodite, de godin van de schoonheid, zou uit het zeeschuim bij die rots zijn opgestegen. Vandaar de naam Rots van Aphrodite.',
      },
      {
        id: 'cy2-q5',
        type: 'multiple-choice',
        prompt: 'Peter maakt AI. Hoe leert een AI iets nieuws?',
        answers: [
          { id: 'a', label: 'Door patronen te zoeken in heel veel voorbeelden', correct: true },
          { id: 'b', label: 'Door het gewoon te weten vanaf het begin', correct: false },
          { id: 'c', label: 'Door het aan een andere computer te vragen', correct: false },
          { id: 'd', label: 'Door boeken uit het hoofd te leren', correct: false },
        ],
        hint: 'Denk aan hoe jij leert wat een hond is: door er heel veel te zien.',
        explanation:
          'Een AI krijgt enorme hoeveelheden voorbeelden en zoekt daar patronen in. Hij begrijpt het niet echt — daarom kan hij zich ook vergissen.',
      },
      {
        id: 'cy2-q6',
        type: 'true-false',
        prompt: 'Halloumi is een kaas die je kunt bakken zonder dat hij helemaal wegsmelt.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Op Cyprus leggen ze hem gewoon op de barbecue.',
        explanation:
          'Klopt! Halloumi heeft een hoog smeltpunt, dus hij wordt bruin en krokant in plaats van vloeibaar.',
      },
    ],
  },

  /* ---------------------------- Kroatië ----------------------------- */
  {
    id: 'quiz-croatia-1',
    world: 'croatia',
    title: 'Kroatië-quiz',
    intro: 'Mama Evy wil weten wat je nog weet van onze reis!',
    reward: { xp: 70, coins: 30 },
    questions: [
      {
        id: 'hr-q1',
        type: 'multiple-choice',
        prompt: 'Waar staat Dubrovnik bekend om?',
        answers: [
          { id: 'a', label: 'De hoge stadsmuren en rode daken', correct: true },
          { id: 'b', label: 'De hoogste berg van Europa', correct: false },
          { id: 'c', label: 'Een grote ijsvlakte', correct: false },
        ],
        hint: 'Denk aan wat je in het spel onder je voeten hebt gezien.',
        explanation:
          'Dubrovnik heeft een complete oude stadsmuur waar je omheen kunt lopen, met overal rode daken.',
      },
      {
        id: 'hr-q2',
        type: 'true-false',
        prompt: 'De meren van Plitvice liggen als een trap achter elkaar, met watervallen ertussen.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Het water stroomt van het ene meer naar het volgende, steeds een stukje lager.',
        explanation: 'Klopt! Zestien meren lopen in elkaar over met meer dan negentig watervallen.',
      },
      {
        id: 'hr-q3',
        type: 'answer-door',
        prompt: 'Aan welke zee ligt Kroatië?',
        answers: [
          { id: 'a', label: 'De Adriatische Zee', correct: true },
          { id: 'b', label: 'De Noordzee', correct: false },
        ],
        hint: 'Die zee ligt tussen Kroatië en Italië.',
        explanation: 'Kroatië ligt aan de Adriatische Zee, met meer dan duizend eilanden.',
      },
      {
        id: 'hr-q4',
        type: 'multiple-choice',
        prompt: 'In Split staat een heel oud gebouw. Van wie was dat paleis?',
        answers: [
          { id: 'a', label: 'Van de Romeinse keizer Diocletianus', correct: true },
          { id: 'b', label: 'Van een piraat', correct: false },
          { id: 'c', label: 'Van een voetballer', correct: false },
        ],
        hint: 'Het is ongeveer 1700 jaar oud en komt uit de Romeinse tijd.',
        explanation:
          'Keizer Diocletianus liet het paleis bouwen. Er wonen nu nog steeds mensen in!',
      },
    ],
  },

  /* ---------------------------- Turkije ----------------------------- */
  {
    id: 'quiz-turkey-1',
    world: 'turkey',
    title: 'Turkije-quiz',
    intro: 'Papa Bruno heeft een paar vragen over onze reis!',
    reward: { xp: 70, coins: 30 },
    questions: [
      {
        id: 'tr-q1',
        type: 'multiple-choice',
        prompt: 'Waarom zijn de terrassen van Pamukkale spierwit?',
        answers: [
          { id: 'a', label: 'Door kalk uit het warme bronwater', correct: true },
          { id: 'b', label: 'Door sneeuw die nooit smelt', correct: false },
          { id: 'c', label: 'Iemand heeft ze geverfd', correct: false },
        ],
        hint: 'Er stroomt al duizenden jaren warm water overheen dat iets achterlaat.',
        explanation:
          'Het warme bronwater laat kalk achter. Daardoor werd de berg wit, als een katoenkasteel.',
      },
      {
        id: 'tr-q2',
        type: 'true-false',
        prompt: 'In Cappadocië stijgen bij zonsopgang veel luchtballonnen op.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Kijk maar eens omhoog in dit level.',
        explanation: 'Elke ochtend gaan er honderden ballonnen de lucht in boven de rotsen.',
      },
      {
        id: 'tr-q3',
        type: 'answer-door',
        prompt: 'Wat is bijzonder aan de Düden-waterval bij Antalya?',
        answers: [
          { id: 'a', label: 'Hij stort recht in de zee', correct: true },
          { id: 'b', label: 'Hij stroomt omhoog', correct: false },
        ],
        hint: 'Het water komt niet in een meer of rivier terecht.',
        explanation: 'De Düden-waterval valt van ongeveer 40 meter hoogte rechtstreeks in zee.',
      },
      {
        id: 'tr-q4',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "hallo" in het Turks?',
        answers: [
          { id: 'a', label: 'Merhaba', correct: true },
          { id: 'b', label: 'Kalimera', correct: false },
          { id: 'c', label: 'Bonjour', correct: false },
        ],
        hint: 'Papa Bruno zei het toen je hem tegenkwam.',
        explanation: 'Merhaba betekent hallo in het Turks.',
      },
    ],
  },
];

const QUIZ_BY_ID = new Map(QUIZZES.map((q) => [q.id, q]));

export function getQuiz(id: string): QuizDef | undefined {
  return QUIZ_BY_ID.get(id);
}

export function getQuizzesForWorld(world: string): QuizDef[] {
  return QUIZZES.filter((q) => q.world === world);
}
