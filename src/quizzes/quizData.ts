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

  /* --------------- Cyprus: quizpoorten onderweg ---------------------- */
  {
    id: 'quiz-cyprus-larnaca',
    world: 'cyprus',
    title: 'Poort van Larnaca',
    intro: 'Aan het einde van de pier staat een poort. Beantwoord drie vragen over Larnaca!',
    reward: { xp: 70, coins: 25 },
    questions: [
      {
        id: 'cy-lar-q1',
        type: 'answer-door',
        prompt: 'Welke roze vogels staan er in de winter in het zoutmeer van Larnaca?',
        answers: [
          { id: 'a', label: 'Flamingo’s', correct: true },
          { id: 'b', label: 'Pinguïns', correct: false },
          { id: 'c', label: 'Zwanen', correct: false },
        ],
        hint: 'Ze staan op één poot en zijn roze.',
        explanation:
          'Elke winter komen er duizenden flamingo’s naar het zoutmeer van Larnaca om te eten.',
      },
      {
        id: 'cy-lar-q2',
        type: 'multiple-choice',
        prompt: 'Waarom kun je bij NUSA Beach zo ver de zee in lopen?',
        answers: [
          { id: 'a', label: 'Het water blijft daar heel lang ondiep', correct: true },
          { id: 'b', label: 'Er ligt een brug onder water', correct: false },
          { id: 'c', label: 'Het water is bevroren', correct: false },
        ],
        hint: 'Denk aan hoe diep het water is, niet aan wat erin ligt.',
        explanation:
          'Bij NUSA Beach loopt het strand heel geleidelijk af: je kunt er wel 250 meter in staan en het water is er lekker warm.',
      },
      {
        id: 'cy-lar-q3',
        type: 'multiple-choice',
        prompt: 'Hoe heet de beroemde boulevard langs het strand van Larnaca?',
        answers: [
          { id: 'a', label: 'Finikoudes', correct: true },
          { id: 'b', label: 'Copacabana', correct: false },
          { id: 'c', label: 'Ledra Street', correct: false },
        ],
        hint: 'De naam betekent "palmbomen" in het Grieks.',
        explanation:
          'De Finikoudes is de palmenboulevard van Larnaca, vlak langs het strand en de haven.',
      },
    ],
  },
  {
    id: 'quiz-cyprus-nicosia',
    world: 'cyprus',
    title: 'Poort van de Groene Lijn',
    intro: 'De blauwhelmen laten je pas door als je weet waar je bent.',
    reward: { xp: 90, coins: 35 },
    questions: [
      {
        id: 'cy-nic-q1',
        type: 'answer-door',
        prompt: 'Hoe heet de zone die Nicosia in tweeën deelt?',
        answers: [
          { id: 'a', label: 'De Groene Lijn', correct: true },
          { id: 'b', label: 'De Rode Streep', correct: false },
          { id: 'c', label: 'De Blauwe Grens', correct: false },
        ],
        hint: 'Het is de kleur van gras.',
        explanation:
          'De Groene Lijn is de bufferzone die dwars door Nicosia loopt. Hij is bewaakt door de VN.',
      },
      {
        id: 'cy-nic-q2',
        type: 'multiple-choice',
        prompt: 'Wat is Ledra Street?',
        answers: [
          { id: 'a', label: 'Een winkelstraat met een grensovergang te voet', correct: true },
          { id: 'b', label: 'Een snelweg', correct: false },
          { id: 'c', label: 'Een rivier', correct: false },
        ],
        hint: 'Je kunt er wandelen en winkelen, en halverwege stap je naar de andere kant.',
        explanation:
          'Ledra Street is een drukke winkelstraat in Nicosia met midden in de straat een voetgangersgrensovergang.',
      },
      {
        id: 'cy-nic-q3',
        type: 'multiple-choice',
        prompt: 'De oude Venetiaanse muren rond Nicosia hebben een bijzondere vorm. Welke?',
        answers: [
          { id: 'a', label: 'Een ster met elf punten', correct: true },
          { id: 'b', label: 'Een perfecte vierkant', correct: false },
          { id: 'c', label: 'Een hart', correct: false },
        ],
        hint: 'Tel de punten: het is er meer dan tien.',
        explanation:
          'De Venetianen bouwden een stervormige muur met elf punten. Vanuit de lucht is dat nog steeds goed te zien.',
      },
    ],
  },
  {
    id: 'quiz-cyprus-paphos',
    world: 'cyprus',
    title: 'Poort van Paphos',
    intro: 'De laatste klim naar de rots. Wat weet je nog van Paphos?',
    reward: { xp: 90, coins: 35 },
    questions: [
      {
        id: 'cy-paf-q1',
        type: 'answer-door',
        prompt: 'Welke godin zou geboren zijn bij de rots Petra tou Romiou?',
        answers: [
          { id: 'a', label: 'Aphrodite', correct: true },
          { id: 'b', label: 'Athene', correct: false },
          { id: 'c', label: 'Artemis', correct: false },
        ],
        hint: 'Zij is de godin van de schoonheid en de liefde.',
        explanation:
          'Volgens de Griekse mythe kwam Aphrodite bij die rots uit het zeeschuim tevoorschijn.',
      },
      {
        id: 'cy-paf-q2',
        type: 'multiple-choice',
        prompt: 'Welke beschermde dieren leggen hun eieren op het strand van Lara Bay?',
        answers: [
          { id: 'a', label: 'Zeeschildpadden', correct: true },
          { id: 'b', label: 'Krokodillen', correct: false },
          { id: 'c', label: 'Zeehonden', correct: false },
        ],
        hint: 'Ze hebben een schild op hun rug en zwemmen in zee.',
        explanation:
          'Lara Bay is een beschermd strand waar zeeschildpadden hun eieren in het zand begraven. Je mag er niet zomaar komen.',
      },
      {
        id: 'cy-paf-q3',
        type: 'true-false',
        prompt: 'De Blue Lagoon heet zo omdat het water er zo helder en blauw is.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Blue betekent blauw.',
        explanation: 'Het water is er zo helder dat je de bodem kunt zien. Vandaar de naam.',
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

  /* ------------- Cyprus: Grieks leren bij Nikos ---------------------- */
  {
    id: 'quiz-cyprus-grieks',
    world: 'cyprus',
    title: 'Grieks met Nikos',
    intro: 'Nikos leert je een paar woorden en letters. Kalimera!',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'cy-gr-q1',
        type: 'multiple-choice',
        prompt: 'Wat betekent "kalimera"?',
        answers: [
          { id: 'a', label: 'Goedemorgen', correct: true },
          { id: 'b', label: 'Tot ziens', correct: false },
          { id: 'c', label: 'Lekker eten', correct: false },
        ],
        hint: 'Je zegt het als je wakker wordt.',
        explanation: 'Kalimera (καλημέρα) betekent goedemorgen. ’s Avonds zeg je kalispera.',
      },
      {
        id: 'cy-gr-q2',
        type: 'multiple-choice',
        prompt: 'Hoe schrijf je "Mats" met Griekse letters?',
        answers: [
          { id: 'a', label: 'Μάτς', correct: true },
          { id: 'b', label: 'Ψβπω', correct: false },
          { id: 'c', label: 'Δηκλ', correct: false },
        ],
        hint: 'Zoek de letters die op M, A, T en S lijken.',
        explanation:
          'Μ is de mu (m), ά is de alfa (a), τ is de tau (t) en ς is de sigma (s). Samen: Μάτς.',
      },
      {
        id: 'cy-gr-q3',
        type: 'answer-door',
        prompt: 'Welke letter staat helemaal vooraan in het Griekse alfabet?',
        answers: [
          { id: 'a', label: 'Alfa (α)', correct: true },
          { id: 'b', label: 'Omega (ω)', correct: false },
          { id: 'c', label: 'Delta (δ)', correct: false },
        ],
        hint: 'Ons woord "alfabet" begint er zelf mee.',
        explanation:
          'Alfa is de eerste letter. Ons woord alfabet komt van de eerste twee: alfa en bèta.',
      },
      {
        id: 'cy-gr-q4',
        type: 'multiple-choice',
        prompt: 'En welke letter staat helemaal achteraan?',
        answers: [
          { id: 'a', label: 'Omega (ω)', correct: true },
          { id: 'b', label: 'Zèta (ζ)', correct: false },
          { id: 'c', label: 'Pi (π)', correct: false },
        ],
        hint: 'Mensen zeggen soms "van alfa tot …" als ze alles bedoelen.',
        explanation: 'Omega is de laatste letter van het Griekse alfabet.',
      },
      {
        id: 'cy-gr-q5',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "dank je wel" in het Grieks?',
        answers: [
          { id: 'a', label: 'Efcharistó', correct: true },
          { id: 'b', label: 'Merhaba', correct: false },
          { id: 'c', label: 'Hvala', correct: false },
        ],
        hint: 'De andere twee zijn Turks en Kroatisch.',
        explanation: 'Efcharistó (ευχαριστώ) betekent dank je wel.',
      },
      {
        id: 'cy-gr-q6',
        type: 'true-false',
        prompt: 'De Griekse letter pi (π) gebruiken we ook in de wiskunde, bij cirkels.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Je hebt hem vast al eens gezien bij een rondje.',
        explanation: 'Pi is ongeveer 3,14 en hoort bij de omtrek van een cirkel.',
      },
    ],
  },

  /* ------------- Cyprus: de zeeschildpadden van Lara Bay ------------- */
  {
    id: 'quiz-cyprus-schildpadden',
    world: 'cyprus',
    title: 'De zeeschildpadden',
    intro: 'Nikos kent het schildpaddenstrand van Lara Bay als geen ander.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'cy-sch-q1',
        type: 'multiple-choice',
        prompt: 'Waar leggen zeeschildpadden hun eieren?',
        answers: [
          { id: 'a', label: 'In een kuil in het zand op het strand', correct: true },
          { id: 'b', label: 'In een nest in een boom', correct: false },
          { id: 'c', label: 'Op de bodem van de zee', correct: false },
        ],
        hint: 'Ze kruipen ’s nachts het strand op.',
        explanation:
          'Het vrouwtje graaft een kuil in het zand, legt daar haar eieren in en dekt ze weer toe.',
      },
      {
        id: 'cy-sch-q2',
        type: 'multiple-choice',
        prompt: 'Wat bepaalt of er mannetjes of vrouwtjes uit de eieren komen?',
        answers: [
          { id: 'a', label: 'Hoe warm het zand is', correct: true },
          { id: 'b', label: 'Hoe groot het ei is', correct: false },
          { id: 'c', label: 'Hoe diep het nest ligt in het water', correct: false },
        ],
        hint: 'Het heeft met temperatuur te maken.',
        explanation:
          'Bij warm zand komen er vooral vrouwtjes uit, bij koeler zand vooral mannetjes. Daarom is opwarming gevaarlijk voor ze.',
      },
      {
        id: 'cy-sch-q3',
        type: 'answer-door',
        prompt: 'Hoe vinden pasgeboren schildpadjes ’s nachts de zee?',
        answers: [
          { id: 'a', label: 'Ze kruipen naar het lichtste punt: de zee', correct: true },
          { id: 'b', label: 'Ze ruiken het zout', correct: false },
          { id: 'c', label: 'Hun moeder draagt ze', correct: false },
        ],
        hint: 'Denk aan het maanlicht dat weerkaatst op het water.',
        explanation:
          'Ze lopen naar het licht. Daarom is fel strandlicht zo gevaarlijk: dan lopen ze de verkeerde kant op.',
      },
      {
        id: 'cy-sch-q4',
        type: 'multiple-choice',
        prompt: 'Waarom is een plastic zak levensgevaarlijk voor een zeeschildpad?',
        answers: [
          { id: 'a', label: 'Hij denkt dat het een kwal is en eet hem op', correct: true },
          { id: 'b', label: 'Hij is er allergisch voor', correct: false },
          { id: 'c', label: 'Hij blijft eraan vastplakken', correct: false },
        ],
        hint: 'Een drijvende plastic zak lijkt op iets wat schildpadden lekker vinden.',
        explanation:
          'In het water lijkt een plastic zak precies op een kwal. Daarom ruimen mensen het strand op.',
      },
      {
        id: 'cy-sch-q5',
        type: 'true-false',
        prompt: 'Een vrouwtjesschildpad komt vaak terug naar hetzelfde strand waar ze zelf uit het ei kroop.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Ze onthouden hun geboorteplek heel goed.',
        explanation:
          'Ze zwemmen soms duizenden kilometers om precies op hún strand terug te komen. Daarom is Lara Bay beschermd.',
      },
    ],
  },

  /* -------- Cyprus: sterrenkunde en licht, uitgelegd door Peter ------ */
  {
    id: 'quiz-peter-wetenschap',
    world: 'cyprus',
    title: 'Zwarte gaten en licht',
    intro: 'Peter gaat helemaal los over de ruimte. Hou je vast!',
    reward: { xp: 150, coins: 65 },
    questions: [
      {
        id: 'pt-q1',
        type: 'multiple-choice',
        prompt: 'Wat is een zwart gat?',
        answers: [
          {
            id: 'a',
            label: 'Een plek waar de zwaartekracht zo sterk is dat zelfs licht er niet uit kan',
            correct: true,
          },
          { id: 'b', label: 'Een gat in de grond dat zwart geverfd is', correct: false },
          { id: 'c', label: 'Een ster die zwart licht geeft', correct: false },
        ],
        hint: 'Denk aan iets dat alles naar zich toe trekt.',
        explanation:
          'De zwaartekracht is er zo enorm dat niets kan ontsnappen, zelfs licht niet. Vandaar de naam.',
      },
      {
        id: 'pt-q2',
        type: 'multiple-choice',
        prompt: 'Hoe ontstaat een zwart gat meestal?',
        answers: [
          { id: 'a', label: 'Een hele zware ster stort aan het eind in elkaar', correct: true },
          { id: 'b', label: 'Twee planeten botsen', correct: false },
          { id: 'c', label: 'Een komeet bevriest', correct: false },
        ],
        hint: 'Het gebeurt aan het einde van het leven van een grote ster.',
        explanation:
          'Als een zware ster opbrandt, valt hij in elkaar tot een piepklein, loodzwaar punt: een zwart gat.',
      },
      {
        id: 'pt-q3',
        type: 'answer-door',
        prompt: 'Waarom kun je een zwart gat niet gewoon zien met een telescoop?',
        answers: [
          { id: 'a', label: 'Er komt geen licht uit', correct: true },
          { id: 'b', label: 'Hij staat altijd achter de maan', correct: false },
          { id: 'c', label: 'Hij is te klein', correct: false },
        ],
        hint: 'Je ziet iets doordat er licht van af komt.',
        explanation:
          'Je ziet hem alleen indirect: aan hoe sterren eromheen bewegen, of aan het gloeiende gas dat erin valt.',
      },
      {
        id: 'pt-q4',
        type: 'multiple-choice',
        prompt: 'Uit welke kleuren bestaat wit licht?',
        answers: [
          { id: 'a', label: 'Uit alle kleuren van de regenboog samen', correct: true },
          { id: 'b', label: 'Uit alleen wit', correct: false },
          { id: 'c', label: 'Uit zwart en wit', correct: false },
        ],
        hint: 'Denk aan wat er gebeurt als licht door een prisma of een regendruppel gaat.',
        explanation:
          'Wit licht is een mengsel van alle kleuren. Een prisma of regendruppel splitst het weer uit elkaar: een regenboog!',
      },
      {
        id: 'pt-q5',
        type: 'multiple-choice',
        prompt: 'Waarom is de lucht overdag blauw?',
        answers: [
          { id: 'a', label: 'Blauw licht kaatst het sterkst alle kanten op in de lucht', correct: true },
          { id: 'b', label: 'Omdat de zee blauw is en weerspiegelt', correct: false },
          { id: 'c', label: 'Omdat de zon blauw is', correct: false },
        ],
        hint: 'Het heeft te maken met hoe licht botst tegen de lucht.',
        explanation:
          'Blauw licht wordt het meest verstrooid door de lucht, dus het komt van overal vandaan. Bij zonsondergang is het pad langer en blijft het rood over.',
      },
      {
        id: 'pt-q6',
        type: 'multiple-choice',
        prompt: 'Hoe snel gaat licht?',
        answers: [
          { id: 'a', label: 'Ongeveer 300.000 kilometer per seconde', correct: true },
          { id: 'b', label: 'Ongeveer 300 kilometer per uur', correct: false },
          { id: 'c', label: 'Even snel als een vliegtuig', correct: false },
        ],
        hint: 'Het gaat zeven keer rond de aarde in één tel.',
        explanation:
          'Niets gaat sneller dan licht. Daarom duurt het licht van de zon toch nog ruim acht minuten om hier te komen.',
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

  {
    id: 'quiz-croatia-taal',
    world: 'croatia',
    title: 'Kroatisch met mama Evy',
    intro: 'Een paar woordjes Kroatisch, net als toen we daar waren.',
    reward: { xp: 100, coins: 40 },
    questions: [
      {
        id: 'hr-taal-q1',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "goedendag" in het Kroatisch?',
        answers: [
          { id: 'a', label: 'Dobar dan', correct: true },
          { id: 'b', label: 'Kalimera', correct: false },
          { id: 'c', label: 'Merhaba', correct: false },
        ],
        hint: 'De andere twee horen bij Cyprus en Turkije.',
        explanation: 'Dobar dan betekent goedendag. ’s Ochtends zeg je dobro jutro.',
      },
      {
        id: 'hr-taal-q2',
        type: 'answer-door',
        prompt: 'En hoe zeg je "dank je wel"?',
        answers: [
          { id: 'a', label: 'Hvala', correct: true },
          { id: 'b', label: 'Molim', correct: false },
          { id: 'c', label: 'Bok', correct: false },
        ],
        hint: 'Het begint met een H.',
        explanation: 'Hvala betekent dank je wel. Molim is alsjeblieft en bok is hoi.',
      },
      {
        id: 'hr-taal-q3',
        type: 'multiple-choice',
        prompt: 'Wat is de hoofdstad van Kroatië?',
        answers: [
          { id: 'a', label: 'Zagreb', correct: true },
          { id: 'b', label: 'Dubrovnik', correct: false },
          { id: 'c', label: 'Split', correct: false },
        ],
        hint: 'Het is niet een van de twee steden uit dit level.',
        explanation:
          'Zagreb is de hoofdstad en ligt in het binnenland, ver van de kust waar wij waren.',
      },
      {
        id: 'hr-taal-q4',
        type: 'true-false',
        prompt: 'In Kroatië betaal je met de euro.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Sinds 2023 is dat veranderd.',
        explanation:
          'Sinds 2023 betaal je in Kroatië met de euro. Daarvoor was het de kuna.',
      },
    ],
  },
  {
    id: 'quiz-croatia-plitvice',
    world: 'croatia',
    title: 'Poort van Plitvice',
    intro: 'Mama Evy staat bij de poort. Wat weet je nog van de meren?',
    reward: { xp: 80, coins: 30 },
    questions: [
      {
        id: 'hr-pli-q1',
        type: 'answer-door',
        prompt: 'Wat verbindt de zestien meren van Plitvice met elkaar?',
        answers: [
          { id: 'a', label: 'Watervallen', correct: true },
          { id: 'b', label: 'Tunnels', correct: false },
          { id: 'c', label: 'Bruggen', correct: false },
        ],
        hint: 'Het water valt van het ene meer naar het volgende.',
        explanation: 'Er zijn meer dan negentig watervallen tussen de meren.',
      },
      {
        id: 'hr-pli-q2',
        type: 'multiple-choice',
        prompt: 'Waarover loop je in Plitvice, vlak boven het water?',
        answers: [
          { id: 'a', label: 'Houten vlonderpaden', correct: true },
          { id: 'b', label: 'Een glazen vloer', correct: false },
          { id: 'c', label: 'Rubberbootjes', correct: false },
        ],
        hint: 'Je hoort het kraken onder je voeten.',
        explanation:
          'Het hele park is verbonden met smalle houten vlonderpaden, precies zoals in dit level.',
      },
    ],
  },

  /* ---------------------------- Turkije ----------------------------- */
  {
    id: 'quiz-turkey-taal',
    world: 'turkey',
    title: 'Turks met papa Bruno',
    intro: 'Papa Bruno leert je de woorden die je op reis het meest nodig hebt.',
    reward: { xp: 100, coins: 40 },
    questions: [
      {
        id: 'tr-taal-q1',
        type: 'answer-door',
        prompt: 'Wat betekent "merhaba"?',
        answers: [
          { id: 'a', label: 'Hallo', correct: true },
          { id: 'b', label: 'Dank je wel', correct: false },
          { id: 'c', label: 'Tot ziens', correct: false },
        ],
        hint: 'Papa Bruno zei het meteen toen je aankwam.',
        explanation: 'Merhaba is hallo in het Turks.',
      },
      {
        id: 'tr-taal-q2',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "dank je wel" in het Turks?',
        answers: [
          { id: 'a', label: 'Teşekkür ederim', correct: true },
          { id: 'b', label: 'Efcharistó', correct: false },
          { id: 'c', label: 'Hvala', correct: false },
        ],
        hint: 'Het is het langste antwoord — en het Grieks en Kroatisch vallen af.',
        explanation:
          'Teşekkür ederim betekent dank je wel. Korter mag ook: "teşekkürler".',
      },
      {
        id: 'tr-taal-q3',
        type: 'multiple-choice',
        prompt: 'Wat is de hoofdstad van Turkije?',
        answers: [
          { id: 'a', label: 'Ankara', correct: true },
          { id: 'b', label: 'Istanbul', correct: false },
          { id: 'c', label: 'Antalya', correct: false },
        ],
        hint: 'Het is niet de grootste stad — dat is een instinker!',
        explanation:
          'Ankara is de hoofdstad. Istanbul is wel veel groter en ligt half in Europa, half in Azië.',
      },
      {
        id: 'tr-taal-q4',
        type: 'true-false',
        prompt: 'Istanbul ligt in twee werelddelen tegelijk: Europa en Azië.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Er loopt een zeestraat dwars door de stad.',
        explanation:
          'De Bosporus splitst Istanbul. Je kunt met de boot van Europa naar Azië in een kwartier.',
      },
    ],
  },
  {
    id: 'quiz-turkey-pamukkale',
    world: 'turkey',
    title: 'Poort van Pamukkale',
    intro: 'Papa Bruno wacht boven aan de terrassen met een paar vragen.',
    reward: { xp: 80, coins: 30 },
    questions: [
      {
        id: 'tr-pam-q1',
        type: 'answer-door',
        prompt: 'Wat betekent de naam "Pamukkale"?',
        answers: [
          { id: 'a', label: 'Katoenkasteel', correct: true },
          { id: 'b', label: 'Sneeuwberg', correct: false },
          { id: 'c', label: 'Witte rivier', correct: false },
        ],
        hint: 'Denk aan iets zachts en wits waar ook truien van gemaakt worden.',
        explanation:
          'Pamukkale betekent katoenkasteel in het Turks, omdat de witte terrassen op katoen lijken.',
      },
      {
        id: 'tr-pam-q2',
        type: 'multiple-choice',
        prompt: 'Hoe voelt het water in de bekkens van Pamukkale?',
        answers: [
          { id: 'a', label: 'Warm, het komt uit een warmwaterbron', correct: true },
          { id: 'b', label: 'IJskoud, het komt van een gletsjer', correct: false },
          { id: 'c', label: 'Er zit helemaal geen water in', correct: false },
        ],
        hint: 'In het spel schiet die bron je omhoog.',
        explanation:
          'Het water komt warm uit de grond. Mensen baden er al duizenden jaren in.',
      },
    ],
  },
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
