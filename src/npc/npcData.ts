import type { NpcDef } from '@/data/types';

/**
 * NPC's met configureerbare dialoogbomen.
 *
 * Een dialoognode heeft tekst + keuzes. Elke keuze voert één actie uit:
 * close / goto / start-quiz / show-media / give-mission / reward.
 */
export const NPCS: readonly NpcDef[] = [
  {
    id: 'npc-nikos',
    world: 'cyprus',
    name: 'Havenmeester Nikos',
    role: 'Havenmeester van Larnaca',
    colors: { skin: '#e8b48c', shirt: '#1b7fa8', pants: '#25455e', hat: '#f2f2f2' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Kalimera, Mats! Welkom in Larnaca. Wat wil je weten?',
        choices: [
          { label: 'Wat moet ik hier doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Heb je een tip?', action: { type: 'goto', node: 'tip' } },
          { label: 'Stel me de quiz!', action: { type: 'start-quiz', quizId: 'quiz-cyprus-1' } },
          { label: 'Leer me iets over Cyprus', action: { type: 'goto', node: 'leren' } },
          { label: 'Laat je vlog zien', action: { type: 'show-media', mediaId: 'vlog-cyprus-intro' } },
          { label: 'Doei!', action: { type: 'close' } },
        ],
      },
      {
        id: 'leren',
        text: 'Waar wil je meer over weten? Ik heb hier mijn hele leven gewoond, dus vraag maar raak.',
        choices: [
          { label: 'Leer me Grieks!', action: { type: 'start-quiz', quizId: 'quiz-cyprus-grieks' } },
          {
            label: 'De zeeschildpadden',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-schildpadden' },
          },
          {
            label: 'Kakkerlakken en vleermuizen',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-dieren' },
          },
          {
            label: 'Het zoutmeer en de flamingo’s',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-zoutmeer' },
          },
          {
            label: 'Kerken, moskeeën en luchtbogen',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-gebouwen' },
          },
          {
            label: 'Geef me rekenwerk!',
            action: { type: 'start-quiz', quizId: 'quiz-rekenen-cyprus' },
          },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'mission',
        text: 'Verzamel vijf wereldsterren langs de boulevard, activeer de vlag en kom dan naar de havenpoort.',
        choices: [
          { label: 'Komt goed!', action: { type: 'give-mission', missionId: 'cyprus-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'tip',
        text: 'De blauwe platformen bewegen. Wacht rustig tot ze bij je zijn en spring dan pas. De oranje blokken laten je extra hoog springen!',
        choices: [
          { label: 'Bedankt!', action: { type: 'reward', reward: { xp: 15, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-louise',
    world: 'belgium',
    name: 'Gids Louise',
    role: 'Stadsgids in Brussel',
    colors: { skin: '#f0c9a8', shirt: '#c8102e', pants: '#2b2b33', hat: '#ffd200' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Dag Mats! Ik ben Louise en ik ken elk dak van Brussel. Waarmee kan ik helpen?',
        choices: [
          { label: 'Wat is de opdracht?', action: { type: 'goto', node: 'mission' } },
          { label: 'Tip over de trams?', action: { type: 'goto', node: 'tip' } },
          { label: 'Start de quiz', action: { type: 'start-quiz', quizId: 'quiz-belgium-1' } },
          {
            label: 'Vertel over België en Aalst',
            action: { type: 'start-quiz', quizId: 'quiz-belgium-2' },
          },
          {
            label: 'Geef me rekenwerk!',
            action: { type: 'start-quiz', quizId: 'quiz-rekenen-belgium' },
          },
          { label: 'Tot ziens', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Verzamel vijf wafels op de daken en klim daarna naar de bollentoren. Daar wacht je stempel!',
        choices: [
          { label: 'Op naar de wafels', action: { type: 'give-mission', missionId: 'belgium-waffles' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'tip',
        text: 'De trampakketten rijden heen en weer. Stap in het midden op, dan glijd je er niet af. Smalle bruggen? Loop recht en kijk vooruit.',
        choices: [
          { label: 'Dank je!', action: { type: 'reward', reward: { xp: 15, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-amari',
    world: 'egypt',
    name: 'Tempelwachter Amari',
    role: 'Bewaker van de schatkamer',
    colors: { skin: '#c98f5c', shirt: '#e8d27a', pants: '#7a5a2e', hat: '#2f6f8f' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Stil… hoor je dat? De piramide fluistert. Ik ben Amari, wachter van de schatkamer.',
        choices: [
          { label: 'Wat moet ik doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Tip voor het doolhof?', action: { type: 'goto', node: 'tip' } },
          { label: 'Ik ben klaar voor de quiz', action: { type: 'start-quiz', quizId: 'quiz-egypt-1' } },
          {
            label: 'Vertel over het oude Egypte',
            action: { type: 'start-quiz', quizId: 'quiz-egypt-2' },
          },
          {
            label: 'Geef me rekenwerk!',
            action: { type: 'start-quiz', quizId: 'quiz-rekenen-egypt' },
          },
          { label: 'Later!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Vind vijf gouden scarabeeën, vind de geheime doorgang en bereik de schatkamer. Wees niet bang, je begint gewoon opnieuw bij de vlag als je valt.',
        choices: [
          { label: 'Ik ga ervoor', action: { type: 'give-mission', missionId: 'egypt-scarabs' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'tip',
        text: 'De zandkleurige tegels vallen weg als je erop blijft staan. Blijf bewegen! De fakkels wijzen altijd naar de juiste weg.',
        choices: [
          { label: 'Slim, bedankt!', action: { type: 'reward', reward: { xp: 20, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },
  {
    id: 'npc-peter',
    world: 'cyprus',
    name: 'Peter "Snottertje"',
    role: 'AI-nerd en bouwer van de allereerste app',
    // Grote man van vijftig met grijs haar en een grijze trui.
    colors: { skin: '#e8c4a4', shirt: '#8c8c96', pants: '#3f4450', hat: '#c4c4cc' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Ha, Mats! Peter hier — of Snottertje, zoals je me noemt. Ik heb de allereerste versie van deze app gebouwd. Wat wil je weten?',
        choices: [
          { label: 'Hoe heb je dat gemaakt?', action: { type: 'goto', node: 'app' } },
          { label: 'Wat is AI eigenlijk?', action: { type: 'goto', node: 'ai' } },
          { label: 'Waarom heet je Snottertje?', action: { type: 'goto', node: 'naam' } },
          { label: 'Leg me iets wetenschappelijks uit', action: { type: 'goto', node: 'wetenschap' } },
          { label: 'Geef me je moeilijkste quiz!', action: { type: 'start-quiz', quizId: 'quiz-cyprus-2' } },
          { label: 'Tot later!', action: { type: 'close' } },
        ],
      },
      {
        id: 'wetenschap',
        text: 'Oei, nu vraag je er wat. Kies maar, ik kan hier úren over doorgaan.',
        choices: [
          {
            label: 'Wat is een zwart gat?',
            action: { type: 'start-quiz', quizId: 'quiz-peter-wetenschap' },
          },
          {
            label: 'Waarom is er hier bijna geen eb en vloed?',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-getijden' },
          },
          {
            label: 'Waarom is het in Aalst langer licht?',
            action: { type: 'start-quiz', quizId: 'quiz-cyprus-zon' },
          },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'app',
        text: 'Met code, en heel veel opnieuw proberen. Weet je wat het geheim is? Je eerste versie mág lelijk zijn. Je maakt hem daarna gewoon beter. Zo is deze game ook ontstaan.',
        choices: [
          { label: 'Slim!', action: { type: 'reward', reward: { xp: 25, coins: 10 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'ai',
        text: 'AI is een computer die patronen leert uit heel veel voorbeelden. Hij begrijpt niets écht — hij is alleen razendsnel in gokken wat er meestal klopt. Daarom moet jij altijd zelf blijven nadenken!',
        choices: [
          { label: 'Dat wist ik niet', action: { type: 'reward', reward: { xp: 30, coins: 10 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'naam',
        text: 'Haha! Die bijnaam heb ik aan jou te danken, en ik ga hem nooit meer kwijtraken. Een grote grijze man van vijftig die Snottertje heet — daar moet ik zelf ook elke keer om lachen.',
        choices: [
          { label: 'Hihi!', action: { type: 'reward', reward: { xp: 15, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-mama-evy',
    world: 'croatia',
    name: 'Mama Evy',
    role: 'Reisgenoot in Kroatië',
    colors: { skin: '#f0c9a8', shirt: '#c8102e', pants: '#2f4f6f', hat: '#f6f2e7' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Hé Mats! Weet je nog toen wij hier samen liepen? Kijk, dezelfde rode daken!',
        choices: [
          { label: 'Wat moeten we doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Vertel over Plitvice', action: { type: 'goto', node: 'plitvice' } },
          { label: 'Tip voor de daken?', action: { type: 'goto', node: 'tip' } },
          { label: 'Stel me de quiz!', action: { type: 'start-quiz', quizId: 'quiz-croatia-1' } },
          {
            label: 'Leer me Kroatisch!',
            action: { type: 'start-quiz', quizId: 'quiz-croatia-taal' },
          },
          {
            label: 'Geef me rekenwerk!',
            action: { type: 'start-quiz', quizId: 'quiz-rekenen-croatia' },
          },
          { label: 'Later, mama!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Verzamel vijf sterren over de stadsmuur en de vlonderpaden, en klim dan naar het paleis van Split.',
        choices: [
          { label: 'Doen we!', action: { type: 'give-mission', missionId: 'croatia-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'plitvice',
        text: 'Plitvice heeft zestien meren die in elkaar overlopen, met meer dan negentig watervallen. Het water is turquoise omdat er kalk in zit!',
        choices: [
          { label: 'Wauw!', action: { type: 'reward', reward: { xp: 25, coins: 8 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'tip',
        text: 'De rode daken schuiven heen en weer. Wacht tot het dak vlak voor je is en spring dan pas. En de houten planken bij de waterval vallen weg, dus blijf doorlopen!',
        choices: [
          { label: 'Bedankt mama!', action: { type: 'reward', reward: { xp: 15, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-papa-bruno',
    world: 'turkey',
    name: 'Papa Bruno',
    role: 'Reisgenoot in Turkije',
    colors: { skin: '#e8b48c', shirt: '#e30a17', pants: '#3a3a44', hat: '#e6b455' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Merhaba Mats! Kijk omhoog: de ballonnen gaan zo de lucht in. Net als toen, weet je nog?',
        choices: [
          { label: 'Wat is de opdracht?', action: { type: 'goto', node: 'mission' } },
          { label: 'Vertel over Pamukkale', action: { type: 'goto', node: 'pamukkale' } },
          { label: 'Tip voor de terrassen?', action: { type: 'goto', node: 'tip' } },
          { label: 'Start de quiz', action: { type: 'start-quiz', quizId: 'quiz-turkey-1' } },
          { label: 'Leer me Turks!', action: { type: 'start-quiz', quizId: 'quiz-turkey-taal' } },
          {
            label: 'Geef me rekenwerk!',
            action: { type: 'start-quiz', quizId: 'quiz-rekenen-turkey' },
          },
          { label: 'Straks, papa!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Vijf sterren verzamelen, langs de witte terrassen omhoog, en dan met de ballonmand naar het uitkijkpunt.',
        choices: [
          { label: 'Ik ga ervoor!', action: { type: 'give-mission', missionId: 'turkey-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'pamukkale',
        text: 'Pamukkale betekent "katoenkasteel". Het is spierwit omdat er al duizenden jaren warm bronwater overheen loopt dat kalk achterlaat.',
        choices: [
          { label: 'Gaaf!', action: { type: 'reward', reward: { xp: 25, coins: 8 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
      {
        id: 'tip',
        text: 'De witte randen brokkelen af als je blijft staan. En de blauwe bron schiet je hoog de lucht in, dus spring er gerust bovenop!',
        choices: [
          { label: 'Dank je papa!', action: { type: 'reward', reward: { xp: 15, coins: 5 } } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },
  {
    id: 'npc-madame-chantal',
    world: 'france',
    name: 'Madame Chantal',
    role: 'Gids in Parijs',
    colors: { skin: '#f0c9a8', shirt: '#0055a4', pants: '#2b2b33', hat: '#ef4135' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Bonjour Mats! Welkom in Parijs. Kijk maar eens omhoog naar de toren.',
        choices: [
          { label: 'Wat moet ik doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Leer me Frans!', action: { type: 'start-quiz', quizId: 'quiz-france-taal' } },
          { label: 'Vragen over Frankrijk', action: { type: 'start-quiz', quizId: 'quiz-france-1' } },
          { label: 'Geef me taalhuiswerk', action: { type: 'start-quiz', quizId: 'quiz-huiswerk-taal' } },
          { label: 'Au revoir!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Verzamel acht sterren over de daken, langs de Loire en door de lavendel. Bij elke poort stel ik een vraag.',
        choices: [
          { label: 'Allez!', action: { type: 'give-mission', missionId: 'france-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-herr-lukas',
    world: 'germany',
    name: 'Herr Lukas',
    role: 'Gids in Berlijn',
    colors: { skin: '#e8c4a4', shirt: '#dd0000', pants: '#2b2b33', hat: '#ffce00' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Guten Tag, Mats! Duits lijkt vaak op Nederlands. Luister maar.',
        choices: [
          { label: 'Wat moet ik doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Leer me Duits!', action: { type: 'start-quiz', quizId: 'quiz-germany-taal' } },
          { label: 'Vragen over Duitsland', action: { type: 'start-quiz', quizId: 'quiz-germany-1' } },
          { label: 'Geef me rekenhuiswerk', action: { type: 'start-quiz', quizId: 'quiz-huiswerk-rekenen' } },
          { label: 'Tschüss!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Acht sterren: over de daken van Berlijn, langs de burchten van de Rijn en door het Zwarte Woud.',
        choices: [
          { label: 'Los geht’s!', action: { type: 'give-mission', missionId: 'germany-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },

  {
    id: 'npc-mister-oliver',
    world: 'england',
    name: 'Mister Oliver',
    role: 'Gids in Londen',
    colors: { skin: '#f0c9a8', shirt: '#00247d', pants: '#3a3a44', hat: '#cf142b' },
    startNode: 'start',
    nodes: [
      {
        id: 'start',
        text: 'Hello Mats! Engels ken je vast al een beetje van Roblox, of niet?',
        choices: [
          { label: 'Wat moet ik doen?', action: { type: 'goto', node: 'mission' } },
          { label: 'Leer me Engels!', action: { type: 'start-quiz', quizId: 'quiz-england-taal' } },
          { label: 'Vragen over Engeland', action: { type: 'start-quiz', quizId: 'quiz-england-1' } },
          {
            label: 'Geef me werkwoordenhuiswerk',
            action: { type: 'start-quiz', quizId: 'quiz-huiswerk-werkwoorden' },
          },
          { label: 'Goodbye!', action: { type: 'close' } },
        ],
      },
      {
        id: 'mission',
        text: 'Acht sterren: over de daken van Londen, tussen de stenen van Stonehenge en boven op de witte kliffen.',
        choices: [
          { label: 'Let’s go!', action: { type: 'give-mission', missionId: 'england-stars' } },
          { label: 'Terug', action: { type: 'goto', node: 'start' } },
        ],
      },
    ],
  },
];

const NPC_BY_ID = new Map(NPCS.map((n) => [n.id, n]));

export function getNpc(id: string): NpcDef | undefined {
  return NPC_BY_ID.get(id);
}
