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
          { label: 'Laat je vlog zien', action: { type: 'show-media', mediaId: 'vlog-cyprus-intro' } },
          { label: 'Doei!', action: { type: 'close' } },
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
];

const NPC_BY_ID = new Map(NPCS.map((n) => [n.id, n]));

export function getNpc(id: string): NpcDef | undefined {
  return NPC_BY_ID.get(id);
}
