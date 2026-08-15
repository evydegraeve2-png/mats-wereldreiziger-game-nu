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
      {
        id: 'cy-nic-q4',
        type: 'multiple-choice',
        prompt: 'In welk jaar werd Cyprus in tweeën gedeeld?',
        answers: [
          { id: 'a', label: '1974', correct: true },
          { id: 'b', label: '1918', correct: false },
          { id: 'c', label: '2004', correct: false },
        ],
        hint: 'Het is nog geen honderd jaar geleden.',
        explanation:
          'In 1974 kwam het Turkse leger op het eiland en sindsdien is Cyprus verdeeld. Daarvoor was het één land.',
      },
      {
        id: 'cy-nic-q5',
        type: 'multiple-choice',
        prompt: 'Hoe zou dat voelen als het in België gebeurde?',
        answers: [
          {
            id: 'a',
            label: 'Alsof Wallonië en Vlaanderen ineens gescheiden zouden zijn door een grens',
            correct: true,
          },
          { id: 'b', label: 'Alsof er een nieuwe snelweg bij kwam', correct: false },
          { id: 'c', label: 'Alsof Aalst een andere naam kreeg', correct: false },
        ],
        hint: 'Denk aan een grens dwars door je eigen land.',
        explanation:
          'Stel je voor dat je niet zomaar meer naar de andere kant van België kunt. Zo voelt het voor veel Cyprioten sinds 1974.',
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
          { id: 'a', label: 'ΜΑΤΣ', correct: true },
          { id: 'b', label: 'ΨΒΠΩ', correct: false },
          { id: 'c', label: 'ΔΗΚΛ', correct: false },
        ],
        hint: 'Zoek de letters die op M, A, T en S lijken.',
        explanation:
          'Μ is de mu (m), Α de alfa (a), Τ de tau (t) en Σ de sigma (s). Samen: ΜΑΤΣ.',
      },
      {
        id: 'cy-gr-q2b',
        type: 'multiple-choice',
        prompt: 'En hoe schrijf je "Aalst" in Griekse letters?',
        answers: [
          { id: 'a', label: 'ΑΑΛΣΤ', correct: true },
          { id: 'b', label: 'ΩΦΧΨΓ', correct: false },
          { id: 'c', label: 'ΘΞΠΡΣ', correct: false },
        ],
        hint: 'Twee alfa’s, dan de lambda, sigma en tau.',
        explanation: 'ΑΑΛΣΤ. Λ is de lambda (l), Σ de sigma (s) en Τ de tau (t).',
      },
      {
        id: 'cy-gr-q2c',
        type: 'multiple-choice',
        prompt: 'Welke naam staat hier: ΕΒΥ?',
        answers: [
          { id: 'a', label: 'Evy', correct: true },
          { id: 'b', label: 'Bruno', correct: false },
          { id: 'c', label: 'Mats', correct: false },
        ],
        hint: 'De Griekse bèta (Β) klinkt in het Grieks als een v.',
        explanation: 'ΕΒΥ is Evy. En ΜΠΡΟΥΝΟ, dat is papa Bruno!',
      },
      {
        id: 'cy-gr-q2d',
        type: 'multiple-choice',
        prompt: 'Uit hoeveel letters bestaat het Griekse alfabet?',
        answers: [
          { id: 'a', label: '24', correct: true },
          { id: 'b', label: '26', correct: false },
          { id: 'c', label: '30', correct: false },
        ],
        hint: 'Twee minder dan ons alfabet.',
        explanation: 'Het Griekse alfabet heeft 24 letters, van alfa tot omega.',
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

  /* ------- Cyprus: de beestjes uit de Kinderkaart van Larnaca -------- */
  {
    id: 'quiz-cyprus-dieren',
    world: 'cyprus',
    title: 'Kakkerlakken en vleermuizen',
    intro: 'De kakkerlakkensafari van Larnaca! Nikos weet er alles van.',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'cy-dier-q1',
        type: 'multiple-choice',
        prompt: 'Hoe lang bestaan kakkerlakken al?',
        answers: [
          { id: 'a', label: 'Ongeveer 300 miljoen jaar', correct: true },
          { id: 'b', label: 'Ongeveer 300 jaar', correct: false },
          { id: 'c', label: 'Ongeveer 3.000 jaar', correct: false },
        ],
        hint: 'Ze waren er al véél eerder dan de dinosaurussen.',
        explanation:
          'Kakkerlakken bestaan al zo’n 300 miljoen jaar — veel ouder dan de T-rex!',
      },
      {
        id: 'cy-dier-q2',
        type: 'answer-door',
        prompt: 'Waarmee voelt een kakkerlak dat jij je hand naar hem uitsteekt?',
        answers: [
          { id: 'a', label: 'Met haartjes achteraan die luchtstroom voelen', correct: true },
          { id: 'b', label: 'Met zijn ogen', correct: false },
          { id: 'c', label: 'Met zijn neus', correct: false },
        ],
        hint: 'Het zit aan zijn achterkant en het voelt beweging in de lucht.',
        explanation:
          'Die haartjes heten cerci. Ze voelen het luchtstroompje van je hand in 30 milliseconden — sneller dan jij kunt knipperen.',
      },
      {
        id: 'cy-dier-q3',
        type: 'multiple-choice',
        prompt: 'Een kakkerlak loopt 5 km per uur. Waarom is dat zo snel voor zo’n klein beestje?',
        answers: [
          { id: 'a', label: 'Voor zijn formaat is dat als 300 km/u voor een mens', correct: true },
          { id: 'b', label: 'Dat is eigenlijk heel traag', correct: false },
          { id: 'c', label: 'Omdat hij kan vliegen', correct: false },
        ],
        hint: 'Vergelijk het met hoe groot hij is.',
        explanation:
          'Omgerekend naar jouw lengte zou dat ongeveer 300 km/u zijn. Sommige Cypriotische kakkerlakken kunnen bovendien vliegen!',
      },
      {
        id: 'cy-dier-q4',
        type: 'multiple-choice',
        prompt: 'Hoe vindt een vleermuis ’s nachts zijn weg?',
        answers: [
          { id: 'a', label: 'Hij roept en luistert naar de echo', correct: true },
          { id: 'b', label: 'Hij ziet in het donker als een kat', correct: false },
          { id: 'c', label: 'Hij ruikt de weg', correct: false },
        ],
        hint: 'Denk aan geluid dat terugkaatst.',
        explanation:
          'Dat heet echolocatie. Hij hoort aan de echo waar de muur en de muggen zitten.',
      },
      {
        id: 'cy-dier-q5',
        type: 'true-false',
        prompt: 'Vleermuizen roepen zó hoog dat mensen het niet kunnen horen.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Jouw oren stoppen ergens rond de 20.000 hertz.',
        explanation:
          'Ze roepen tussen 40.000 en 100.000 hertz. Veel te hoog voor ons — daarom lijkt het alsof ze zwijgen.',
      },
      {
        id: 'cy-dier-q6',
        type: 'multiple-choice',
        prompt: 'Hoeveel soorten vleermuizen leven er op Cyprus?',
        answers: [
          { id: 'a', label: '19', correct: true },
          { id: 'b', label: '2', correct: false },
          { id: 'c', label: '150', correct: false },
        ],
        hint: 'Het is een getal tussen 10 en 20.',
        explanation:
          'Er leven 19 soorten op Cyprus, waaronder de Egyptische vruchtenvleermuis.',
      },
    ],
  },

  /* -------- Cyprus: het zoutmeer, de flamingo’s en het zout --------- */
  {
    id: 'quiz-cyprus-zoutmeer',
    world: 'cyprus',
    title: 'Het zoutmeer en de flamingo’s',
    intro: 'Waarom is het meer wit in de zomer, en waarom zijn flamingo’s roze?',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'cy-zout-q1',
        type: 'answer-door',
        prompt: 'Waarom zijn flamingo’s roze?',
        answers: [
          { id: 'a', label: 'Door de roze kreeftjes die ze eten', correct: true },
          { id: 'b', label: 'Ze worden roze geboren', correct: false },
          { id: 'c', label: 'Van de zon', correct: false },
        ],
        hint: 'Het zit in hun eten.',
        explanation:
          'Ze eten miljarden pekelkreeftjes (Artemia salina). Daar zit dezelfde oranjerode kleurstof in als in wortels.',
      },
      {
        id: 'cy-zout-q2',
        type: 'multiple-choice',
        prompt: 'Welke kleur heeft een pasgeboren flamingo?',
        answers: [
          { id: 'a', label: 'Grijswit', correct: true },
          { id: 'b', label: 'Felroze', correct: false },
          { id: 'c', label: 'Zwart', correct: false },
        ],
        hint: 'De roze kleur moet hij nog "opeten".',
        explanation:
          'Jonge flamingo’s zijn grijswit. Pas na maanden eten worden ze roze.',
      },
      {
        id: 'cy-zout-q3',
        type: 'multiple-choice',
        prompt: 'Waarom is het zoutmeer in de zomer droog en wit?',
        answers: [
          { id: 'a', label: 'Het water verdampt en het zout blijft achter', correct: true },
          { id: 'b', label: 'Iemand pompt het leeg', correct: false },
          { id: 'c', label: 'Het zakt in de grond weg', correct: false },
        ],
        hint: 'Water kan de lucht in, zout niet.',
        explanation:
          'De zon verdampt het water. Alleen waterdamp gaat omhoog; het zout blijft liggen als een witte korst.',
      },
      {
        id: 'cy-zout-q4',
        type: 'multiple-choice',
        prompt: 'Hoe komt het zout eigenlijk in dat meer?',
        answers: [
          { id: 'a', label: 'Zeewater sijpelt in de winter door de grond naar binnen', correct: true },
          { id: 'b', label: 'Mensen strooien het erin', correct: false },
          { id: 'c', label: 'Het regent zout', correct: false },
        ],
        hint: 'De zee ligt vlakbij en de grond laat water door.',
        explanation:
          'In de winter sijpelt zeewater door de poreuze grond het meer in. Verdampt het water, dan blijft het zout er voorgoed.',
      },
    ],
  },

  /* ----------- Cyprus: eb en vloed, uitgelegd door Peter ------------ */
  {
    id: 'quiz-cyprus-getijden',
    world: 'cyprus',
    title: 'Eb en vloed',
    intro: 'Waarom is er op Cyprus bijna geen verschil tussen eb en vloed?',
    reward: { xp: 140, coins: 60 },
    questions: [
      {
        id: 'cy-get-q1',
        type: 'answer-door',
        prompt: 'Wat zorgt op aarde voor eb en vloed?',
        answers: [
          { id: 'a', label: 'De aantrekkingskracht van de maan', correct: true },
          { id: 'b', label: 'De wind', correct: false },
          { id: 'c', label: 'Vissen die het water wegduwen', correct: false },
        ],
        hint: 'Kijk ’s nachts eens omhoog.',
        explanation:
          'De maan trekt aan het water en maakt zo een bult. De zon helpt een beetje mee.',
      },
      {
        id: 'cy-get-q2',
        type: 'multiple-choice',
        prompt: 'Hoe vaak is het per dag hoogwater?',
        answers: [
          { id: 'a', label: 'Twee keer, ongeveer om de zes uur wisselt het', correct: true },
          { id: 'b', label: 'Eén keer', correct: false },
          { id: 'c', label: 'Vier keer', correct: false },
        ],
        hint: 'Twee keer hoog en twee keer laag per etmaal.',
        explanation:
          'Per dag heb je twee keer hoogwater en twee keer laagwater, ongeveer om de zes uur.',
      },
      {
        id: 'cy-get-q3',
        type: 'multiple-choice',
        prompt: 'In België is het verschil tussen eb en vloed 4 meter, op Cyprus maar 30 cm. Hoe kan dat?',
        answers: [
          {
            id: 'a',
            label: 'De Middellandse Zee is bijna afgesloten, de vloedgolf kan er nauwelijks in',
            correct: true,
          },
          { id: 'b', label: 'De maan schijnt daar niet', correct: false },
          { id: 'c', label: 'Het water is er zouter', correct: false },
        ],
        hint: 'Denk aan de smalle doorgang bij Gibraltar.',
        explanation:
          'De Straat van Gibraltar is maar 14 km breed. Daardoor komt de grote vloedgolf van de Atlantische Oceaan er nauwelijks doorheen.',
      },
      {
        id: 'cy-get-q4',
        type: 'multiple-choice',
        prompt: 'Wanneer is er springtij (extra hoog en extra laag water)?',
        answers: [
          { id: 'a', label: 'Als maan, aarde en zon op één lijn staan', correct: true },
          { id: 'b', label: 'Als het hard waait', correct: false },
          { id: 'c', label: 'In de lente', correct: false },
        ],
        hint: 'Dan trekken twee hemellichamen samen aan hetzelfde water.',
        explanation:
          'Bij volle en nieuwe maan staan zon, aarde en maan op één lijn. Hun aantrekkingskracht telt op — als een booster.',
      },
      {
        id: 'cy-get-q5',
        type: 'multiple-choice',
        prompt: 'Wat is het diepste punt van de Middellandse Zee?',
        answers: [
          { id: 'a', label: 'De Calypsodiepte, meer dan 5.000 meter diep', correct: true },
          { id: 'b', label: 'De haven van Larnaca, 30 meter', correct: false },
          { id: 'c', label: 'De Blue Lagoon, 200 meter', correct: false },
        ],
        hint: 'Meer dan vijf kilometer recht naar beneden.',
        explanation:
          'De Calypsodiepte bij Griekenland is ruim 5.000 meter diep. Daar zou de Mount Everest bijna in passen.',
      },
    ],
  },

  /* ----------- Cyprus: de zon, de aarde en de bergen ---------------- */
  {
    id: 'quiz-cyprus-zon',
    world: 'cyprus',
    title: 'De zon en de aarde',
    intro: 'Waarom komt de zon op waar hij opkomt, en waarom is het in Aalst later donker?',
    reward: { xp: 130, coins: 55 },
    questions: [
      {
        id: 'cy-zon-q1',
        type: 'answer-door',
        prompt: 'Aan welke kant komt de zon op?',
        answers: [
          { id: 'a', label: 'In het oosten', correct: true },
          { id: 'b', label: 'In het westen', correct: false },
          { id: 'c', label: 'In het noorden', correct: false },
        ],
        hint: 'De tegenovergestelde kant van waar hij ondergaat.',
        explanation: 'De zon komt op in het oosten en gaat onder in het westen.',
      },
      {
        id: 'cy-zon-q2',
        type: 'multiple-choice',
        prompt: 'Waarom lijkt het alsof de zon over de hemel beweegt?',
        answers: [
          { id: 'a', label: 'Omdat de aarde draait, van west naar oost', correct: true },
          { id: 'b', label: 'Omdat de zon om de aarde vliegt', correct: false },
          { id: 'c', label: 'Omdat de wolken bewegen', correct: false },
        ],
        hint: 'Niet de zon beweegt, maar iets waar jij op staat.',
        explanation:
          'De aarde draait van west naar oost. Daardoor zie jij de zon de andere kant op schuiven.',
      },
      {
        id: 'cy-zon-q3',
        type: 'multiple-choice',
        prompt: 'Hoe laat is het op Cyprus als het in Aalst 15 uur is?',
        answers: [
          { id: 'a', label: '16 uur, Cyprus loopt een uur voor', correct: true },
          { id: 'b', label: '14 uur, Cyprus loopt een uur achter', correct: false },
          { id: 'c', label: 'Ook 15 uur', correct: false },
        ],
        hint: 'Cyprus ligt verder naar het oosten, waar de zon eerder opkomt.',
        explanation:
          'Cyprus ligt oostelijker en loopt een uur voor op België.',
      },
      {
        id: 'cy-zon-q4',
        type: 'multiple-choice',
        prompt: 'In de zomer is het in België ’s avonds véél langer licht dan op Cyprus. Waarom?',
        answers: [
          { id: 'a', label: 'België ligt noordelijker, daar zijn de zomerdagen langer', correct: true },
          { id: 'b', label: 'Op Cyprus staan de bergen in de weg', correct: false },
          { id: 'c', label: 'Op Cyprus draait de aarde sneller', correct: false },
        ],
        hint: 'Het heeft met hoe ver noordelijk je zit te maken.',
        explanation:
          'Op Cyprus gaat de zon rond 19.48 u onder, in België pas rond 21.28 u. Hoe noordelijker, hoe langer de zomeravond.',
      },
      {
        id: 'cy-zon-q5',
        type: 'multiple-choice',
        prompt: 'Hoe heet de hoogste berg van Cyprus, in het Troodosgebergte?',
        answers: [
          { id: 'a', label: 'De Olympus, 1.952 meter hoog', correct: true },
          { id: 'b', label: 'De Mount Everest', correct: false },
          { id: 'c', label: 'De Etna', correct: false },
        ],
        hint: 'Hij heeft dezelfde naam als de berg van de Griekse goden.',
        explanation:
          'De Olympus in het Troodosgebergte is 1.952 meter hoog. Tegen die bergen regent het: de wolken moeten omhoog en laten hun water vallen.',
      },
    ],
  },

  /* --------- Cyprus: gebouwen, koepels en hoe stenen blijven staan --- */
  {
    id: 'quiz-cyprus-gebouwen',
    world: 'cyprus',
    title: 'Kerken, moskeeën en luchtbogen',
    intro: 'Nikos neemt je mee langs de gebouwen van Larnaca en Nicosia.',
    reward: { xp: 130, coins: 55 },
    questions: [
      {
        id: 'cy-geb-q1',
        type: 'answer-door',
        prompt: 'De Agios Lazaroskerk in Larnaca is genoemd naar Lazarus. Waarom ligt hij juist hier?',
        answers: [
          { id: 'a', label: 'Volgens het verhaal woonde hij hier en ligt hij hier begraven', correct: true },
          { id: 'b', label: 'Hij heeft de kerk zelf gebouwd vorig jaar', correct: false },
          { id: 'c', label: 'Hij was de eerste burgemeester van Larnaca', correct: false },
        ],
        hint: 'Onder de kerk is een graf te zien.',
        explanation:
          'Volgens de overlevering ging Lazarus na zijn verhaal in de bijbel in Larnaca wonen. Zijn graf ligt onder de kerk.',
      },
      {
        id: 'cy-geb-q2',
        type: 'multiple-choice',
        prompt: 'Wat is de Djami Kebir in Larnaca?',
        answers: [
          { id: 'a', label: 'De grote moskee, vlak bij het fort', correct: true },
          { id: 'b', label: 'Een ijssalon', correct: false },
          { id: 'c', label: 'Een voetbalstadion', correct: false },
        ],
        hint: '"Djami" betekent moskee.',
        explanation:
          'De Djami Kebir is de grote moskee van Larnaca. Kerk en moskee staan er vlak bij elkaar.',
      },
      {
        id: 'cy-geb-q3',
        type: 'multiple-choice',
        prompt: 'De moskee van Dr. Suat Günsel heeft opvallend veel gouden koepels. Hoeveel?',
        answers: [
          { id: 'a', label: '62', correct: true },
          { id: 'b', label: '4', correct: false },
          { id: 'c', label: '200', correct: false },
        ],
        hint: 'Meer dan zestig!',
        explanation:
          '62 gouden koepels en 6 minaretten. Een van de opvallendste gebouwen van het eiland.',
      },
      {
        id: 'cy-geb-q4',
        type: 'multiple-choice',
        prompt: 'Een zwaar stenen dak duwt naar beneden. Hoe blijft zo’n oude kerk toch overeind?',
        answers: [
          {
            id: 'a',
            label: 'Bogen en steunberen leiden de kracht opzij naar steunpilaren',
            correct: true,
          },
          { id: 'b', label: 'Het dak is eigenlijk van piepschuim', correct: false },
          { id: 'c', label: 'Er staan palen middenin de kerk', correct: false },
        ],
        hint: 'De kracht wordt niet tegengehouden maar doorgestuurd.',
        explanation:
          'Bogen zetten de neerwaartse druk om in een zijwaartse duw. Luchtbogen en steunberen vangen die op en brengen hem naar de grond.',
      },
      {
        id: 'cy-geb-q5',
        type: 'true-false',
        prompt: 'Een muur die iets tegenhoudt, duwt zelf even hard terug.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Duw eens tegen een muur en voel wat er gebeurt.',
        explanation:
          'Dat is de truc van bouwen: elke kracht krijgt een even grote tegenkracht. Anders zou alles instorten.',
      },
      {
        id: 'cy-geb-q6',
        type: 'multiple-choice',
        prompt: 'Welk gebergte zie je vanuit Nicosia liggen, aan de noordkant?',
        answers: [
          { id: 'a', label: 'De Pentadaktylos', correct: true },
          { id: 'b', label: 'De Alpen', correct: false },
          { id: 'c', label: 'Het Troodosgebergte', correct: false },
        ],
        hint: 'De naam betekent "vijf vingers".',
        explanation:
          'De Pentadaktylos betekent vijf vingers, naar de vorm van de bergtoppen. Het Troodosgebergte ligt juist in het zuidwesten.',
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
        id: 'tr-taal-q2b',
        type: 'multiple-choice',
        prompt: 'Wat betekent "günaydın"?',
        answers: [
          { id: 'a', label: 'Goedemorgen', correct: true },
          { id: 'b', label: 'Goedenacht', correct: false },
          { id: 'c', label: 'Eet smakelijk', correct: false },
        ],
        hint: 'Het Turkse woord voor wat in het Grieks "kalimera" is.',
        explanation: 'Günaydın betekent goedemorgen.',
      },
      {
        id: 'tr-taal-q2c',
        type: 'multiple-choice',
        prompt: 'Je hebt dorst. Wat vraag je in Turkije?',
        answers: [
          { id: 'a', label: 'Çay', correct: true },
          { id: 'b', label: 'Dur', correct: false },
          { id: 'c', label: 'Eczane', correct: false },
        ],
        hint: 'Het klinkt als "tsjai" en je drinkt het uit een klein glaasje.',
        explanation:
          'Çay is thee. "Dur" betekent stop, en "eczane" is de apotheek — handig om te weten!',
      },
      {
        id: 'tr-taal-q2d',
        type: 'multiple-choice',
        prompt: 'Op een bord staat "DUR". Wat moet je doen?',
        answers: [
          { id: 'a', label: 'Stoppen', correct: true },
          { id: 'b', label: 'Doorlopen', correct: false },
          { id: 'c', label: 'Betalen', correct: false },
        ],
        hint: 'Het staat op verkeersborden, waar bij ons STOP staat.',
        explanation: 'Dur betekent stop. Handig als je oversteekt!',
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

  /* ===================== REKENEN (4de leerjaar) ===================== *
   * Bewust met de reis als verhaaltje, zodat rekenen geen losse oefening
   * is maar iets wat je onderweg nodig hebt.
   * ------------------------------------------------------------------ */
  {
    id: 'quiz-rekenen-cyprus',
    world: 'cyprus',
    title: 'Rekenen op reis',
    intro: 'Nikos heeft rekenwerk voor je. Pak er desnoods papier bij!',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'rk-cy-q1',
        type: 'multiple-choice',
        prompt: 'Een pizza heeft 8 stukken. Jij eet er 3. Hoeveel blijven er over voor mama en papa?',
        answers: [
          { id: 'a', label: '5', correct: true },
          { id: 'b', label: '4', correct: false },
          { id: 'c', label: '11', correct: false },
        ],
        hint: '8 min 3.',
        explanation: '8 − 3 = 5 stukken over.',
      },
      {
        id: 'rk-cy-q2',
        type: 'multiple-choice',
        prompt: 'Je loopt 250 meter de zee in bij NUSA Beach, en weer terug. Hoeveel meter is dat samen?',
        answers: [
          { id: 'a', label: '500 m', correct: true },
          { id: 'b', label: '250 m', correct: false },
          { id: 'c', label: '2.500 m', correct: false },
        ],
        hint: 'Heen én terug, dus twee keer.',
        explanation: '250 × 2 = 500 meter. Dat is een halve kilometer!',
      },
      {
        id: 'rk-cy-q3',
        type: 'multiple-choice',
        prompt: 'Een ijsje kost € 3. Jullie kopen er 4. Je betaalt met € 20. Hoeveel krijg je terug?',
        answers: [
          { id: 'a', label: '€ 8', correct: true },
          { id: 'b', label: '€ 12', correct: false },
          { id: 'c', label: '€ 7', correct: false },
        ],
        hint: 'Reken eerst uit wat 4 ijsjes kosten.',
        explanation: '4 × € 3 = € 12. En € 20 − € 12 = € 8 terug.',
      },
      {
        id: 'rk-cy-q4',
        type: 'multiple-choice',
        prompt: 'De zon komt op om 5.54 u en gaat onder om 19.54 u. Hoe lang is het licht?',
        answers: [
          { id: 'a', label: '14 uur', correct: true },
          { id: 'b', label: '12 uur', correct: false },
          { id: 'c', label: '25 uur', correct: false },
        ],
        hint: 'Van 5.54 u naar 17.54 u is 12 uur. En dan nog 2 uur erbij.',
        explanation: 'Van 5.54 u tot 19.54 u zijn precies 14 uren.',
      },
      {
        id: 'rk-cy-q5',
        type: 'multiple-choice',
        prompt: 'Je verzamelt 10 sterren. Je hebt er 6. Welk deel heb je al?',
        answers: [
          { id: 'a', label: 'Meer dan de helft', correct: true },
          { id: 'b', label: 'Minder dan de helft', correct: false },
          { id: 'c', label: 'Precies de helft', correct: false },
        ],
        hint: 'De helft van 10 is 5.',
        explanation: 'De helft van 10 is 5, en jij hebt er 6. Dus meer dan de helft.',
      },
      {
        id: 'rk-cy-q6',
        type: 'multiple-choice',
        prompt: 'Een kakkerlak loopt 5 km per uur. Hoe ver komt hij in 3 uur?',
        answers: [
          { id: 'a', label: '15 km', correct: true },
          { id: 'b', label: '8 km', correct: false },
          { id: 'c', label: '53 km', correct: false },
        ],
        hint: 'Maaltafel van 5.',
        explanation: '5 × 3 = 15 km. Als hij tenminste niet stopt om zich te verstoppen!',
      },
    ],
  },
  {
    id: 'quiz-rekenen-croatia',
    world: 'croatia',
    title: 'Rekenen bij de watervallen',
    intro: 'Mama Evy heeft een paar sommen bedacht onderweg.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'rk-hr-q1',
        type: 'multiple-choice',
        prompt: 'Plitvice heeft 16 meren. Je hebt er 9 gezien. Hoeveel moet je er nog?',
        answers: [
          { id: 'a', label: '7', correct: true },
          { id: 'b', label: '6', correct: false },
          { id: 'c', label: '25', correct: false },
        ],
        hint: '16 min 9.',
        explanation: '16 − 9 = 7 meren te gaan.',
      },
      {
        id: 'rk-hr-q2',
        type: 'multiple-choice',
        prompt: 'De stadsmuur van Dubrovnik is bijna 2 km lang. Hoeveel meter is dat?',
        answers: [
          { id: 'a', label: '2.000 m', correct: true },
          { id: 'b', label: '200 m', correct: false },
          { id: 'c', label: '20.000 m', correct: false },
        ],
        hint: '1 kilometer is 1.000 meter.',
        explanation: '2 km = 2.000 meter. Dat is een flinke wandeling rondom de stad.',
      },
      {
        id: 'rk-hr-q3',
        type: 'multiple-choice',
        prompt: 'Er zijn meer dan 90 watervallen. Je fotografeert er elke dag 6, een week lang. Hoeveel foto’s?',
        answers: [
          { id: 'a', label: '42', correct: true },
          { id: 'b', label: '36', correct: false },
          { id: 'c', label: '13', correct: false },
        ],
        hint: 'Een week heeft 7 dagen. Maaltafel van 6.',
        explanation: '6 × 7 = 42 foto’s.',
      },
      {
        id: 'rk-hr-q4',
        type: 'multiple-choice',
        prompt: 'Een ticket kost € 25 per persoon. Jullie zijn met z’n drieën. Hoeveel samen?',
        answers: [
          { id: 'a', label: '€ 75', correct: true },
          { id: 'b', label: '€ 50', correct: false },
          { id: 'c', label: '€ 28', correct: false },
        ],
        hint: 'Maaltafel van 25: 25, 50, 75…',
        explanation: '3 × € 25 = € 75.',
      },
      {
        id: 'rk-hr-q5',
        type: 'multiple-choice',
        prompt: 'Het paleis van Split is ongeveer 1.700 jaar oud. In welke eeuw is het gebouwd?',
        answers: [
          { id: 'a', label: 'Rond de 4de eeuw', correct: true },
          { id: 'b', label: 'Rond de 17de eeuw', correct: false },
          { id: 'c', label: 'Vorige eeuw', correct: false },
        ],
        hint: 'Trek 1.700 af van nu, dan kom je rond het jaar 300.',
        explanation:
          'Rond het jaar 300, dus in de 4de eeuw. Keizer Diocletianus liet het toen bouwen.',
      },
    ],
  },
  {
    id: 'quiz-rekenen-turkey',
    world: 'turkey',
    title: 'Rekenen bij de ballonnen',
    intro: 'Papa Bruno rekent graag. Doe je mee?',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'rk-tr-q1',
        type: 'multiple-choice',
        prompt: 'Er stijgen 8 rijen ballonnen op, met 7 ballonnen per rij. Hoeveel ballonnen?',
        answers: [
          { id: 'a', label: '56', correct: true },
          { id: 'b', label: '15', correct: false },
          { id: 'c', label: '48', correct: false },
        ],
        hint: 'Maaltafel van 7.',
        explanation: '8 × 7 = 56 ballonnen.',
      },
      {
        id: 'rk-tr-q2',
        type: 'multiple-choice',
        prompt: 'De Düden-waterval is 40 meter hoog. Hoeveel keer past jouw huis van 8 meter daarin?',
        answers: [
          { id: 'a', label: '5 keer', correct: true },
          { id: 'b', label: '4 keer', correct: false },
          { id: 'c', label: '32 keer', correct: false },
        ],
        hint: '40 gedeeld door 8.',
        explanation: '40 : 8 = 5. Vijf huizen op elkaar!',
      },
      {
        id: 'rk-tr-q3',
        type: 'multiple-choice',
        prompt: 'Voor € 1 krijg je 40 lira. Hoeveel lira krijg je voor € 6?',
        answers: [
          { id: 'a', label: '240 lira', correct: true },
          { id: 'b', label: '46 lira', correct: false },
          { id: 'c', label: '160 lira', correct: false },
        ],
        hint: '40 × 6.',
        explanation: '6 × 40 = 240 lira.',
      },
      {
        id: 'rk-tr-q4',
        type: 'multiple-choice',
        prompt: 'De ballonvaart duurt 75 minuten. Hoeveel uur en minuten is dat?',
        answers: [
          { id: 'a', label: '1 uur en 15 minuten', correct: true },
          { id: 'b', label: '7 uur en 5 minuten', correct: false },
          { id: 'c', label: '1 uur en 5 minuten', correct: false },
        ],
        hint: 'Een uur is 60 minuten.',
        explanation: '75 − 60 = 15, dus 1 uur en 15 minuten.',
      },
      {
        id: 'rk-tr-q5',
        type: 'multiple-choice',
        prompt: 'Een glaasje çay kost 20 lira. Je hebt 240 lira. Hoeveel glaasjes kun je kopen?',
        answers: [
          { id: 'a', label: '12', correct: true },
          { id: 'b', label: '10', correct: false },
          { id: 'c', label: '220', correct: false },
        ],
        hint: '240 gedeeld door 20.',
        explanation: '240 : 20 = 12 glaasjes thee. Genoeg voor het hele gezin!',
      },
    ],
  },
  {
    id: 'quiz-rekenen-belgium',
    world: 'belgium',
    title: 'Rekenen in Brussel',
    intro: 'Gids Louise rekent mee op de daken.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'rk-be-q1',
        type: 'multiple-choice',
        prompt: 'Het Atomium heeft 9 bollen. In elke bol passen 12 mensen. Hoeveel in totaal?',
        answers: [
          { id: 'a', label: '108', correct: true },
          { id: 'b', label: '21', correct: false },
          { id: 'c', label: '96', correct: false },
        ],
        hint: '9 × 12. Reken eerst 9 × 10 en tel er 9 × 2 bij.',
        explanation: '9 × 12 = 108 mensen.',
      },
      {
        id: 'rk-be-q2',
        type: 'multiple-choice',
        prompt: 'Een wafel kost € 4,50. Je koopt er 2. Hoeveel betaal je?',
        answers: [
          { id: 'a', label: '€ 9', correct: true },
          { id: 'b', label: '€ 8,50', correct: false },
          { id: 'c', label: '€ 6,50', correct: false },
        ],
        hint: '4,50 + 4,50. De halven samen maken een hele euro.',
        explanation: '€ 4,50 × 2 = € 9.',
      },
      {
        id: 'rk-be-q3',
        type: 'multiple-choice',
        prompt: 'Van Aalst naar Brussel is 30 km. Je fietst 15 km per uur. Hoe lang doe je erover?',
        answers: [
          { id: 'a', label: '2 uur', correct: true },
          { id: 'b', label: '30 minuten', correct: false },
          { id: 'c', label: '45 uur', correct: false },
        ],
        hint: '30 gedeeld door 15.',
        explanation: '30 : 15 = 2 uur fietsen.',
      },
      {
        id: 'rk-be-q4',
        type: 'multiple-choice',
        prompt: 'Aalst Carnaval duurt 3 dagen. Hoeveel uren zijn dat samen?',
        answers: [
          { id: 'a', label: '72 uur', correct: true },
          { id: 'b', label: '36 uur', correct: false },
          { id: 'c', label: '24 uur', correct: false },
        ],
        hint: 'Een dag heeft 24 uur.',
        explanation: '3 × 24 = 72 uur feest.',
      },
    ],
  },
  {
    id: 'quiz-rekenen-egypt',
    world: 'egypt',
    title: 'Rekenen bij de piramide',
    intro: 'Wachter Amari test of je hoofd nog werkt in de hitte.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'rk-eg-q1',
        type: 'multiple-choice',
        prompt: 'Een piramide heeft 4 driehoekige zijden. Hoeveel zijden hebben 7 piramides samen?',
        answers: [
          { id: 'a', label: '28', correct: true },
          { id: 'b', label: '11', correct: false },
          { id: 'c', label: '24', correct: false },
        ],
        hint: 'Maaltafel van 4.',
        explanation: '7 × 4 = 28 zijden.',
      },
      {
        id: 'rk-eg-q2',
        type: 'multiple-choice',
        prompt: 'Je vindt 5 scarabeeën per kamer, in 6 kamers. Hoeveel scarabeeën?',
        answers: [
          { id: 'a', label: '30', correct: true },
          { id: 'b', label: '11', correct: false },
          { id: 'c', label: '56', correct: false },
        ],
        hint: 'Maaltafel van 5.',
        explanation: '5 × 6 = 30 scarabeeën.',
      },
      {
        id: 'rk-eg-q3',
        type: 'multiple-choice',
        prompt: 'De grote piramide is ongeveer 140 meter hoog. Hoeveel is de helft daarvan?',
        answers: [
          { id: 'a', label: '70 meter', correct: true },
          { id: 'b', label: '40 meter', correct: false },
          { id: 'c', label: '280 meter', correct: false },
        ],
        hint: 'Delen door 2.',
        explanation: '140 : 2 = 70 meter. Nog altijd hoger dan de meeste kerktorens.',
      },
      {
        id: 'rk-eg-q4',
        type: 'multiple-choice',
        prompt: 'De Nijl is ongeveer 6.650 km lang. Wat is dat, afgerond op duizendtallen?',
        answers: [
          { id: 'a', label: 'Ongeveer 7.000 km', correct: true },
          { id: 'b', label: 'Ongeveer 6.000 km', correct: false },
          { id: 'c', label: 'Ongeveer 66.000 km', correct: false },
        ],
        hint: 'Kijk naar het cijfer van de honderdtallen: 6 of meer, dan rond je omhoog.',
        explanation: '6.650 rondt af naar 7.000 km, want 650 is meer dan 500.',
      },
    ],
  },

  /* ============ Extra landenkennis voor Belgie en Egypte ============ */
  {
    id: 'quiz-belgium-2',
    world: 'belgium',
    title: 'België en Aalst',
    intro: 'Louise wil weten of je je eigen land ook kent!',
    reward: { xp: 100, coins: 40 },
    questions: [
      {
        id: 'be2-q1',
        type: 'answer-door',
        prompt: 'Hoe heten de inwoners van Aalst in de volksmond?',
        answers: [
          { id: 'a', label: 'Ajuinen', correct: true },
          { id: 'b', label: 'Kabouters', correct: false },
          { id: 'c', label: 'Wafels', correct: false },
        ],
        hint: 'Het is een groente waar je van moet huilen.',
        explanation:
          'Aalstenaars worden Ajuinen genoemd. Ajuin is het Vlaamse woord voor ui.',
      },
      {
        id: 'be2-q2',
        type: 'multiple-choice',
        prompt: 'Wat stelt het Atomium eigenlijk voor?',
        answers: [
          { id: 'a', label: 'Een ijzerkristal, enorm uitvergroot', correct: true },
          { id: 'b', label: 'Een voetbal', correct: false },
          { id: 'c', label: 'Het zonnestelsel', correct: false },
        ],
        hint: 'Denk aan hele kleine deeltjes, maar dan 165 miljard keer groter.',
        explanation:
          'De negen bollen vormen een ijzerkristal, 165 miljard keer vergroot. Gebouwd voor de Expo van 1958.',
      },
      {
        id: 'be2-q3',
        type: 'multiple-choice',
        prompt: 'Hoeveel officiële talen heeft België?',
        answers: [
          { id: 'a', label: 'Drie: Nederlands, Frans en Duits', correct: true },
          { id: 'b', label: 'Eén: Nederlands', correct: false },
          { id: 'c', label: 'Twee: Nederlands en Frans', correct: false },
        ],
        hint: 'De derde wordt in het oosten gesproken, vlak bij Duitsland.',
        explanation:
          'Nederlands, Frans én Duits. Dat laatste in een klein gebied in het oosten.',
      },
      {
        id: 'be2-q4',
        type: 'true-false',
        prompt: 'De frietjes komen waarschijnlijk uit België, ook al heten ze in het Engels "French fries".',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'De naam klopt eigenlijk niet.',
        explanation:
          'Ze komen hoogstwaarschijnlijk uit België. Amerikaanse soldaten hoorden er Frans spreken en noemden ze zo.',
      },
    ],
  },
  {
    id: 'quiz-egypt-2',
    world: 'egypt',
    title: 'Het oude Egypte',
    intro: 'Amari fluistert: er is nog veel meer te weten.',
    reward: { xp: 100, coins: 40 },
    questions: [
      {
        id: 'eg2-q1',
        type: 'answer-door',
        prompt: 'Hoe heet het schrift met plaatjes dat de oude Egyptenaren gebruikten?',
        answers: [
          { id: 'a', label: 'Hiërogliefen', correct: true },
          { id: 'b', label: 'Cijferschrift', correct: false },
          { id: 'c', label: 'Runen', correct: false },
        ],
        hint: 'Vogels, ogen en golfjes als letters.',
        explanation:
          'Hiërogliefen. Elk tekentje kan een klank, een woord of een idee zijn.',
      },
      {
        id: 'eg2-q2',
        type: 'multiple-choice',
        prompt: 'Waarom bouwden ze piramides?',
        answers: [
          { id: 'a', label: 'Als graf voor de farao', correct: true },
          { id: 'b', label: 'Om er te wonen', correct: false },
          { id: 'c', label: 'Als school', correct: false },
        ],
        hint: 'Er lag iemand belangrijks in begraven, met al zijn schatten.',
        explanation:
          'Een piramide was een reusachtig graf. De farao kreeg alles mee wat hij in het hiernamaals nodig dacht te hebben.',
      },
      {
        id: 'eg2-q3',
        type: 'multiple-choice',
        prompt: 'Zonder de Nijl zou Egypte bijna helemaal woestijn zijn. Hoe komt dat?',
        answers: [
          { id: 'a', label: 'De rivier geeft water om te drinken en te boeren', correct: true },
          { id: 'b', label: 'De rivier houdt de zon tegen', correct: false },
          { id: 'c', label: 'De rivier maakt de woestijn kouder', correct: false },
        ],
        hint: 'Wat heb je nodig om iets te laten groeien?',
        explanation:
          'Langs de Nijl is het groen omdat er water is. Daarbuiten is het zand. Bijna alle Egyptenaren wonen daarom vlak bij de rivier.',
      },
      {
        id: 'eg2-q4',
        type: 'multiple-choice',
        prompt: 'De Sfinx heeft het lichaam van een leeuw. En het hoofd?',
        answers: [
          { id: 'a', label: 'Van een mens', correct: true },
          { id: 'b', label: 'Van een valk', correct: false },
          { id: 'c', label: 'Van een krokodil', correct: false },
        ],
        hint: 'Kijk maar eens naar een foto: het gezicht lijkt op dat van jou.',
        explanation: 'Leeuwenlichaam, mensenhoofd. Hij bewaakt de piramides van Gizeh.',
      },
    ],
  },

  /* ===================== HUISWERK (4de leerjaar) ==================== *
   * Uit de "4de leerjaar reken- en taalarcade" van Peters app: spelling,
   * werkwoorden, woordsoorten en maaltafels.
   * ------------------------------------------------------------------ */
  {
    id: 'quiz-huiswerk-taal',
    world: 'france',
    title: 'Nederlands: spelling',
    intro: 'Even je eigen taal! Let goed op de d en de t.',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'hw-nl-q1',
        type: 'multiple-choice',
        prompt: 'Welke zin is juist geschreven?',
        answers: [
          { id: 'a', label: 'Hij wordt morgen tien jaar.', correct: true },
          { id: 'b', label: 'Hij word morgen tien jaar.', correct: false },
          { id: 'c', label: 'Hij wordt morgen tien jaar?', correct: false },
        ],
        hint: 'Stam is "word". Bij hij/zij komt er een -t bij.',
        explanation: 'Stam + t, dus "wordt". Alleen bij ik is het "word".',
      },
      {
        id: 'hw-nl-q2',
        type: 'answer-door',
        prompt: 'Wat is juist: "ik vind" of "ik vindt"?',
        answers: [
          { id: 'a', label: 'ik vind', correct: true },
          { id: 'b', label: 'ik vindt', correct: false },
        ],
        hint: 'Bij "ik" gebruik je altijd de kale stam.',
        explanation: 'Bij ik nooit een -t. Dus: ik vind, jij vindt, hij vindt.',
      },
      {
        id: 'hw-nl-q3',
        type: 'multiple-choice',
        prompt: 'Hoe schrijf je het meervoud van "kanaal"?',
        answers: [
          { id: 'a', label: 'kanalen', correct: true },
          { id: 'b', label: 'kanaalen', correct: false },
          { id: 'c', label: 'kanaals', correct: false },
        ],
        hint: 'De klank blijft lang, maar dan is één a genoeg.',
        explanation:
          'In een open lettergreep schrijf je één a: ka-na-len. Zo ook: verhaal → verhalen.',
      },
      {
        id: 'hw-nl-q4',
        type: 'multiple-choice',
        prompt: 'Welk woord is een zelfstandig naamwoord?',
        answers: [
          { id: 'a', label: 'fiets', correct: true },
          { id: 'b', label: 'snel', correct: false },
          { id: 'c', label: 'lopen', correct: false },
        ],
        hint: 'Je kunt er "de" of "het" voor zetten.',
        explanation:
          'De fiets — dus een zelfstandig naamwoord. "Snel" is een bijvoeglijk naamwoord, "lopen" een werkwoord.',
      },
      {
        id: 'hw-nl-q5',
        type: 'multiple-choice',
        prompt: 'Hoe schrijf je: "de hond blaf... hard"?',
        answers: [
          { id: 'a', label: 'blaft', correct: true },
          { id: 'b', label: 'blafd', correct: false },
          { id: 'c', label: 'blaftt', correct: false },
        ],
        hint: 'De stam is "blaf". Hij = stam + t.',
        explanation: 'Blaf + t = blaft. Nooit een d, want de stam eindigt op f.',
      },
      {
        id: 'hw-nl-q6',
        type: 'true-false',
        prompt: '"Het meisje fietste naar school" staat in de verleden tijd.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Kijk naar de uitgang -te.',
        explanation: 'Fietste is verleden tijd. Nu zou het "fietst" zijn.',
      },
    ],
  },
  {
    id: 'quiz-huiswerk-werkwoorden',
    world: 'england',
    title: 'Nederlands: werkwoorden',
    intro: 'De beruchte d en t. Kom maar op!',
    reward: { xp: 130, coins: 55 },
    questions: [
      {
        id: 'hw-ww-q1',
        type: 'answer-door',
        prompt: '"Hij ... de deur." Welke vorm hoort hier?',
        answers: [
          { id: 'a', label: 'opent', correct: true },
          { id: 'b', label: 'opend', correct: false },
        ],
        hint: 'Stam "open" + t bij hij.',
        explanation: 'Open + t = opent. Een d hoort bij het voltooid deelwoord: geopend.',
      },
      {
        id: 'hw-ww-q2',
        type: 'multiple-choice',
        prompt: 'Wat is het voltooid deelwoord van "werken"?',
        answers: [
          { id: 'a', label: 'gewerkt', correct: true },
          { id: 'b', label: 'gewerkd', correct: false },
          { id: 'c', label: 'werkte', correct: false },
        ],
        hint: "'t kofschip: eindigt de stam op k, dan komt er een t.",
        explanation:
          'De stam "werk" eindigt op een k, en die zit in \'t kofschip. Dus: gewerkt.',
      },
      {
        id: 'hw-ww-q3',
        type: 'multiple-choice',
        prompt: 'Verleden tijd van "leren": "wij ... elke dag".',
        answers: [
          { id: 'a', label: 'leerden', correct: true },
          { id: 'b', label: 'leerdden', correct: false },
          { id: 'c', label: 'leerten', correct: false },
        ],
        hint: 'De r zit niet in \'t kofschip, dus wordt het -de(n).',
        explanation: 'Leer + den = leerden. Zit de letter wél in \'t kofschip, dan -te(n).',
      },
      {
        id: 'hw-ww-q4',
        type: 'multiple-choice',
        prompt: 'Welke zin klopt?',
        answers: [
          { id: 'a', label: 'Word jij al wakker?', correct: true },
          { id: 'b', label: 'Wordt jij al wakker?', correct: false },
          { id: 'c', label: 'Wordt jij al wakker!', correct: false },
        ],
        hint: 'Staat "jij" ná het werkwoord, dan valt de -t weg.',
        explanation:
          'Bij omdraaiing (word jij) valt de t weg. Maar: "jij wordt wakker" mét t.',
      },
      {
        id: 'hw-ww-q5',
        type: 'multiple-choice',
        prompt: 'Welke letters zitten in \'t kofschip?',
        answers: [
          { id: 'a', label: 't, k, f, s, ch en p', correct: true },
          { id: 'b', label: 'a, e, i, o en u', correct: false },
          { id: 'c', label: 'b, d, g en z', correct: false },
        ],
        hint: 'Lees het woord zelf: \'t ko-f-s-ch-i-p.',
        explanation:
          "De letters van 't kofschip: t, k, f, s, ch, p. Eindigt de stam daarop, dan -te en -t.",
      },
    ],
  },
  {
    id: 'quiz-huiswerk-rekenen',
    world: 'germany',
    title: 'Maaltafels en hoofdrekenen',
    intro: 'Uit je hoofd, zonder papier. Klaar?',
    reward: { xp: 130, coins: 55 },
    questions: [
      {
        id: 'hw-rk-q1',
        type: 'answer-door',
        prompt: '7 × 8 = ?',
        answers: [
          { id: 'a', label: '56', correct: true },
          { id: 'b', label: '54', correct: false },
          { id: 'c', label: '64', correct: false },
        ],
        hint: '7 × 8 is hetzelfde als 8 × 7.',
        explanation: '7 × 8 = 56.',
      },
      {
        id: 'hw-rk-q2',
        type: 'multiple-choice',
        prompt: '144 : 12 = ?',
        answers: [
          { id: 'a', label: '12', correct: true },
          { id: 'b', label: '14', correct: false },
          { id: 'c', label: '11', correct: false },
        ],
        hint: 'Welk getal maal 12 geeft 144?',
        explanation: '12 × 12 = 144, dus 144 : 12 = 12.',
      },
      {
        id: 'hw-rk-q3',
        type: 'multiple-choice',
        prompt: 'Hoeveel is 3/4 van 20?',
        answers: [
          { id: 'a', label: '15', correct: true },
          { id: 'b', label: '12', correct: false },
          { id: 'c', label: '5', correct: false },
        ],
        hint: 'Eerst 20 : 4, en dan maal 3.',
        explanation: '20 : 4 = 5, en 5 × 3 = 15.',
      },
      {
        id: 'hw-rk-q4',
        type: 'multiple-choice',
        prompt: 'Hoeveel centimeter is 2,5 meter?',
        answers: [
          { id: 'a', label: '250 cm', correct: true },
          { id: 'b', label: '25 cm', correct: false },
          { id: 'c', label: '2.500 cm', correct: false },
        ],
        hint: '1 meter is 100 centimeter.',
        explanation: '2,5 × 100 = 250 cm.',
      },
      {
        id: 'hw-rk-q5',
        type: 'multiple-choice',
        prompt: 'Een rechthoek is 8 m lang en 3 m breed. Hoe groot is de oppervlakte?',
        answers: [
          { id: 'a', label: '24 m²', correct: true },
          { id: 'b', label: '22 m²', correct: false },
          { id: 'c', label: '11 m²', correct: false },
        ],
        hint: 'Oppervlakte is lengte maal breedte.',
        explanation: '8 × 3 = 24 vierkante meter. De omtrek zou 22 m zijn.',
      },
      {
        id: 'hw-rk-q6',
        type: 'multiple-choice',
        prompt: 'Rond 3.847 af op honderdtallen.',
        answers: [
          { id: 'a', label: '3.800', correct: true },
          { id: 'b', label: '3.900', correct: false },
          { id: 'c', label: '4.000', correct: false },
        ],
        hint: 'Kijk naar de tientallen: 47 is minder dan 50.',
        explanation: '47 is minder dan 50, dus je rondt naar beneden af: 3.800.',
      },
    ],
  },

  /* ========================== FRANKRIJK ============================= */
  {
    id: 'quiz-france-taal',
    world: 'france',
    title: 'Frans met Madame Chantal',
    intro: 'Bonjour! Een paar woorden Frans om je te redden op reis.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'fr-taal-q1',
        type: 'answer-door',
        prompt: 'Wat betekent "bonjour"?',
        answers: [
          { id: 'a', label: 'Goedendag', correct: true },
          { id: 'b', label: 'Tot ziens', correct: false },
          { id: 'c', label: 'Alsjeblieft', correct: false },
        ],
        hint: '"Bon" is goed en "jour" is dag.',
        explanation: 'Bonjour = goedendag. Bonsoir zeg je ’s avonds.',
      },
      {
        id: 'fr-taal-q2',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "dank je wel" in het Frans?',
        answers: [
          { id: 'a', label: 'Merci', correct: true },
          { id: 'b', label: 'Pardon', correct: false },
          { id: 'c', label: 'Salut', correct: false },
        ],
        hint: 'Het lijkt op ons woord "merci", dat wij ook gebruiken.',
        explanation: 'Merci = dank je wel. Merci beaucoup is dank je wel.',
      },
      {
        id: 'fr-taal-q3',
        type: 'multiple-choice',
        prompt: 'Je wil een broodje kopen. Wat vraag je?',
        answers: [
          { id: 'a', label: 'Un pain, s’il vous plaît', correct: true },
          { id: 'b', label: 'Un chien, s’il vous plaît', correct: false },
          { id: 'c', label: 'Une voiture, s’il vous plaît', correct: false },
        ],
        hint: 'Pas op: "chien" is hond en "voiture" is auto.',
        explanation: 'Pain is brood. S’il vous plaît betekent alstublieft.',
      },
      {
        id: 'fr-taal-q4',
        type: 'multiple-choice',
        prompt: 'Tel mee: un, deux, trois, ... ?',
        answers: [
          { id: 'a', label: 'quatre', correct: true },
          { id: 'b', label: 'cinq', correct: false },
          { id: 'c', label: 'six', correct: false },
        ],
        hint: 'Je bent bij drie; wat komt er dan?',
        explanation: 'Un, deux, trois, quatre, cinq: één tot vijf.',
      },
      {
        id: 'fr-taal-q5',
        type: 'multiple-choice',
        prompt: 'Wat betekent "l’école"?',
        answers: [
          { id: 'a', label: 'De school', correct: true },
          { id: 'b', label: 'De winkel', correct: false },
          { id: 'c', label: 'Het strand', correct: false },
        ],
        hint: 'Ons woord "school" lijkt erop.',
        explanation: 'L’école is de school.',
      },
    ],
  },
  {
    id: 'quiz-france-1',
    world: 'france',
    title: 'Frankrijk-quiz',
    intro: 'Madame Chantal wil weten of je goed hebt rondgekeken.',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'fr-q1',
        type: 'answer-door',
        prompt: 'Wat is de hoofdstad van Frankrijk?',
        answers: [
          { id: 'a', label: 'Parijs', correct: true },
          { id: 'b', label: 'Lyon', correct: false },
          { id: 'c', label: 'Marseille', correct: false },
        ],
        hint: 'Daar staat de beroemde ijzeren toren.',
        explanation: 'Parijs, met de Eiffeltoren van 330 meter hoog.',
      },
      {
        id: 'fr-q2',
        type: 'multiple-choice',
        prompt: 'Waarvan is de Eiffeltoren gemaakt?',
        answers: [
          { id: 'a', label: 'IJzer', correct: true },
          { id: 'b', label: 'Hout', correct: false },
          { id: 'c', label: 'Glas', correct: false },
        ],
        hint: 'Het roest als je er niet voor zorgt.',
        explanation:
          'Hij is van ijzer en wordt daarom om de zeven jaar helemaal opnieuw geschilderd.',
      },
      {
        id: 'fr-q3',
        type: 'multiple-choice',
        prompt: 'Waar staan de beroemde kastelen van Frankrijk op een rij?',
        answers: [
          { id: 'a', label: 'Langs de rivier de Loire', correct: true },
          { id: 'b', label: 'In de woestijn', correct: false },
          { id: 'c', label: 'Op een eiland', correct: false },
        ],
        hint: 'Het is de langste rivier van Frankrijk.',
        explanation: 'Langs de Loire staan honderden kastelen, vaak met torentjes.',
      },
      {
        id: 'fr-q4',
        type: 'multiple-choice',
        prompt: 'Welke paarse plant groeit in grote velden in de Provence?',
        answers: [
          { id: 'a', label: 'Lavendel', correct: true },
          { id: 'b', label: 'Tulpen', correct: false },
          { id: 'c', label: 'Cactussen', correct: false },
        ],
        hint: 'Hij ruikt heel sterk en zit vaak in zeep.',
        explanation: 'Lavendel. In juli kleuren hele heuvels paars.',
      },
      {
        id: 'fr-q5',
        type: 'true-false',
        prompt: 'Frankrijk is het grootste land van de Europese Unie.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Denk aan oppervlakte, niet aan het aantal mensen.',
        explanation: 'In oppervlakte is Frankrijk het grootste land van de EU.',
      },
    ],
  },

  /* =========================== DUITSLAND ============================ */
  {
    id: 'quiz-germany-taal',
    world: 'germany',
    title: 'Duits met Herr Lukas',
    intro: 'Guten Tag! Duits lijkt vaak op Nederlands.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'de-taal-q1',
        type: 'answer-door',
        prompt: 'Wat betekent "guten Tag"?',
        answers: [
          { id: 'a', label: 'Goedendag', correct: true },
          { id: 'b', label: 'Goedenacht', correct: false },
          { id: 'c', label: 'Tot morgen', correct: false },
        ],
        hint: 'Het lijkt heel erg op het Nederlands.',
        explanation: 'Guten Tag = goedendag. Gute Nacht is goedenacht.',
      },
      {
        id: 'de-taal-q2',
        type: 'multiple-choice',
        prompt: 'Hoe zeg je "dank je wel" in het Duits?',
        answers: [
          { id: 'a', label: 'Danke', correct: true },
          { id: 'b', label: 'Bitte', correct: false },
          { id: 'c', label: 'Tschüss', correct: false },
        ],
        hint: '"Bitte" is alsjeblieft en "Tschüss" is dag.',
        explanation: 'Danke = dank je. Danke schön is hartelijk dank.',
      },
      {
        id: 'de-taal-q3',
        type: 'multiple-choice',
        prompt: 'Wat betekent "das Wasser"?',
        answers: [
          { id: 'a', label: 'Het water', correct: true },
          { id: 'b', label: 'De was', correct: false },
          { id: 'c', label: 'Het weer', correct: false },
        ],
        hint: 'Spreek het hardop uit, dan hoor je het.',
        explanation: 'Das Wasser is het water. Veel Duitse woorden lijken op de onze.',
      },
      {
        id: 'de-taal-q4',
        type: 'multiple-choice',
        prompt: 'Tel mee: eins, zwei, drei, ... ?',
        answers: [
          { id: 'a', label: 'vier', correct: true },
          { id: 'b', label: 'fünf', correct: false },
          { id: 'c', label: 'sechs', correct: false },
        ],
        hint: 'In het Duits is het bijna hetzelfde als bij ons.',
        explanation: 'Eins, zwei, drei, vier, fünf.',
      },
      {
        id: 'de-taal-q5',
        type: 'true-false',
        prompt: 'In het Duits schrijf je élk zelfstandig naamwoord met een hoofdletter.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Kijk naar "das Wasser" en "guten Tag".',
        explanation:
          'Klopt: der Hund, die Schule, das Haus. Bij ons alleen aan het begin van een zin of bij namen.',
      },
    ],
  },
  {
    id: 'quiz-germany-1',
    world: 'germany',
    title: 'Duitsland-quiz',
    intro: 'Herr Lukas heeft een paar vragen over zijn land.',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'de-q1',
        type: 'answer-door',
        prompt: 'Wat is de hoofdstad van Duitsland?',
        answers: [
          { id: 'a', label: 'Berlijn', correct: true },
          { id: 'b', label: 'München', correct: false },
          { id: 'c', label: 'Hamburg', correct: false },
        ],
        hint: 'Daar stond vroeger een muur dwars door de stad.',
        explanation: 'Berlijn. Tot 1989 liep er een muur dwars doorheen.',
      },
      {
        id: 'de-q2',
        type: 'multiple-choice',
        prompt: 'Wat gebeurde er in 1989 in Berlijn?',
        answers: [
          { id: 'a', label: 'De Muur ging open', correct: true },
          { id: 'b', label: 'De stad werd gebouwd', correct: false },
          { id: 'c', label: 'Er kwam een nieuwe rivier', correct: false },
        ],
        hint: 'Het lijkt op wat er in Nicosia nog steeds speelt.',
        explanation:
          'De Berlijnse Muur ging open en Duitsland werd weer één land. Cyprus is nog altijd verdeeld.',
      },
      {
        id: 'de-q3',
        type: 'multiple-choice',
        prompt: 'Hoe heet het grote bosgebied in het zuidwesten van Duitsland?',
        answers: [
          { id: 'a', label: 'Het Zwarte Woud', correct: true },
          { id: 'b', label: 'Het Groene Woud', correct: false },
          { id: 'c', label: 'De Ardennen', correct: false },
        ],
        hint: 'Daar komen de koekoeksklokken vandaan.',
        explanation:
          'Het Zwarte Woud heet zo omdat de dennen er zo dicht staan dat het er donker is.',
      },
      {
        id: 'de-q4',
        type: 'multiple-choice',
        prompt: 'Welke rivier stroomt langs veel Duitse burchten?',
        answers: [
          { id: 'a', label: 'De Rijn', correct: true },
          { id: 'b', label: 'De Nijl', correct: false },
          { id: 'c', label: 'De Theems', correct: false },
        ],
        hint: 'Die rivier stroomt ook door Nederland naar zee.',
        explanation: 'De Rijn. Op de heuvels erlangs staan tientallen oude burchten.',
      },
      {
        id: 'de-q5',
        type: 'multiple-choice',
        prompt: 'Duitsland grenst aan België. Aan hoeveel landen grenst het in totaal?',
        answers: [
          { id: 'a', label: 'Negen', correct: true },
          { id: 'b', label: 'Drie', correct: false },
          { id: 'c', label: 'Twintig', correct: false },
        ],
        hint: 'Het is een getal onder de tien, maar meer dan vijf.',
        explanation:
          'Negen buurlanden. Daarmee heeft Duitsland de meeste buren van heel Europa.',
      },
    ],
  },

  /* ============================ ENGELAND ============================ */
  {
    id: 'quiz-england-taal',
    world: 'england',
    title: 'Engels met Mister Oliver',
    intro: 'Hello! Engels ken je vast al een beetje van Roblox.',
    reward: { xp: 110, coins: 45 },
    questions: [
      {
        id: 'en-taal-q1',
        type: 'answer-door',
        prompt: 'Wat betekent "thank you"?',
        answers: [
          { id: 'a', label: 'Dank je wel', correct: true },
          { id: 'b', label: 'Tot ziens', correct: false },
          { id: 'c', label: 'Waar is het?', correct: false },
        ],
        hint: 'Je zegt het als iemand je helpt.',
        explanation: 'Thank you = dank je wel.',
      },
      {
        id: 'en-taal-q2',
        type: 'multiple-choice',
        prompt: 'Iemand vraagt: "How old are you?" Wat wil hij weten?',
        answers: [
          { id: 'a', label: 'Hoe oud je bent', correct: true },
          { id: 'b', label: 'Hoe je heet', correct: false },
          { id: 'c', label: 'Waar je woont', correct: false },
        ],
        hint: '"Old" betekent oud.',
        explanation: 'How old are you = hoe oud ben je. Antwoord: "I am ten."',
      },
      {
        id: 'en-taal-q3',
        type: 'multiple-choice',
        prompt: 'Wat is "de brug" in het Engels?',
        answers: [
          { id: 'a', label: 'bridge', correct: true },
          { id: 'b', label: 'bright', correct: false },
          { id: 'c', label: 'brick', correct: false },
        ],
        hint: 'Denk aan London Bridge.',
        explanation: 'Bridge = brug. Brick is baksteen.',
      },
      {
        id: 'en-taal-q4',
        type: 'multiple-choice',
        prompt: 'Tel mee: one, two, three, ... ?',
        answers: [
          { id: 'a', label: 'four', correct: true },
          { id: 'b', label: 'five', correct: false },
          { id: 'c', label: 'for', correct: false },
        ],
        hint: '"For" klinkt hetzelfde maar betekent "voor".',
        explanation: 'One, two, three, four, five.',
      },
      {
        id: 'en-taal-q5',
        type: 'multiple-choice',
        prompt: 'Je bent iets kwijt. Wat vraag je?',
        answers: [
          { id: 'a', label: 'Where is it?', correct: true },
          { id: 'b', label: 'What is it?', correct: false },
          { id: 'c', label: 'Who is it?', correct: false },
        ],
        hint: '"Where" gaat over een plaats.',
        explanation: 'Where is it? = waar is het? What = wat, who = wie.',
      },
    ],
  },
  {
    id: 'quiz-england-1',
    world: 'england',
    title: 'Engeland-quiz',
    intro: 'Mister Oliver test of je goed hebt opgelet.',
    reward: { xp: 120, coins: 50 },
    questions: [
      {
        id: 'en-q1',
        type: 'answer-door',
        prompt: 'Welke rivier stroomt door Londen?',
        answers: [
          { id: 'a', label: 'De Theems', correct: true },
          { id: 'b', label: 'De Seine', correct: false },
          { id: 'c', label: 'De Rijn', correct: false },
        ],
        hint: 'De Seine hoort bij Parijs.',
        explanation: 'De Theems. Tower Bridge gaat open als er een groot schip langs moet.',
      },
      {
        id: 'en-q2',
        type: 'multiple-choice',
        prompt: 'Wat is Stonehenge?',
        answers: [
          { id: 'a', label: 'Een kring van enorme rechtopstaande stenen', correct: true },
          { id: 'b', label: 'Een oude brug', correct: false },
          { id: 'c', label: 'Een kasteel', correct: false },
        ],
        hint: '"Stone" betekent steen.',
        explanation:
          'Een steenkring van bijna 5.000 jaar oud. Niemand weet zeker hoe ze die stenen daar kregen.',
      },
      {
        id: 'en-q3',
        type: 'multiple-choice',
        prompt: 'Waarom zijn de kliffen van Dover wit?',
        answers: [
          { id: 'a', label: 'Ze bestaan uit krijt', correct: true },
          { id: 'b', label: 'Ze zijn geverfd', correct: false },
          { id: 'c', label: 'Er ligt altijd sneeuw', correct: false },
        ],
        hint: 'Denk aan waarmee je op een schoolbord schrijft.',
        explanation:
          'Krijt, gemaakt van miljoenen piepkleine zeediertjes. Vanuit Frankrijk zie je ze liggen.',
      },
      {
        id: 'en-q4',
        type: 'multiple-choice',
        prompt: 'Aan welke kant van de weg rijden ze in Engeland?',
        answers: [
          { id: 'a', label: 'Links', correct: true },
          { id: 'b', label: 'Rechts', correct: false },
          { id: 'c', label: 'In het midden', correct: false },
        ],
        hint: 'Andersom dan bij ons.',
        explanation: 'Links. Kijk dus goed uit als je oversteekt!',
      },
      {
        id: 'en-q5',
        type: 'true-false',
        prompt: 'Je kunt met de trein onder de zee door van Frankrijk naar Engeland.',
        answers: [
          { id: 'waar', label: 'Waar', correct: true },
          { id: 'niet-waar', label: 'Niet waar', correct: false },
        ],
        hint: 'Er loopt een tunnel onder het Kanaal.',
        explanation: 'De Kanaaltunnel is 50 km lang en de trein doet er ongeveer 35 minuten over.',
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
