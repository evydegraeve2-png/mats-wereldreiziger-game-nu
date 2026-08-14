import type { QuizAnswer } from '@/data/types';

/**
 * Husselt de antwoorden van een vraag.
 *
 * Waarom dit moet: in de quizdata staat het juiste antwoord meestal
 * vooraan. Zonder husselen leert een kind binnen een paar vragen dat de
 * bovenste knop bijna altijd goed is, en toetst de quiz niets meer.
 *
 * Er wordt bewust écht willekeurig gehusseld (niet op vraag-id), zodat de
 * volgorde ook bij een tweede poging anders is en er niets te onthouden
 * valt behalve het antwoord zelf.
 */
export function shuffleAnswers(answers: readonly QuizAnswer[]): QuizAnswer[] {
  const out = [...answers];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * Op welke plaats staat het juiste antwoord? Alleen bedoeld voor tests,
 * zodat we kunnen controleren dat het niet altijd dezelfde plek is.
 */
export function correctIndex(answers: readonly QuizAnswer[]): number {
  return answers.findIndex((a) => a.correct);
}
