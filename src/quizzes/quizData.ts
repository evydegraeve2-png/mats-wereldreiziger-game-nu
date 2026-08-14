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
];

const QUIZ_BY_ID = new Map(QUIZZES.map((q) => [q.id, q]));

export function getQuiz(id: string): QuizDef | undefined {
  return QUIZ_BY_ID.get(id);
}

export function getQuizzesForWorld(world: string): QuizDef[] {
  return QUIZZES.filter((q) => q.world === world);
}
