import { describe, expect, it } from 'vitest';
import { correctIndex, shuffleAnswers } from '@/quizzes/shuffle';
import { QUIZZES } from '@/quizzes/quizData';

const ANSWERS = [
  { id: 'a', label: 'juist', correct: true },
  { id: 'b', label: 'fout 1', correct: false },
  { id: 'c', label: 'fout 2', correct: false },
  { id: 'd', label: 'fout 3', correct: false },
];

describe('antwoorden husselen', () => {
  it('houdt alle antwoorden precies één keer over', () => {
    for (let i = 0; i < 50; i += 1) {
      const shuffled = shuffleAnswers(ANSWERS);
      expect(shuffled).toHaveLength(ANSWERS.length);
      expect([...shuffled].map((a) => a.id).sort()).toEqual(['a', 'b', 'c', 'd']);
      expect(shuffled.filter((a) => a.correct)).toHaveLength(1);
    }
  });

  it('laat het bronlijstje ongemoeid', () => {
    const before = ANSWERS.map((a) => a.id);
    shuffleAnswers(ANSWERS);
    expect(ANSWERS.map((a) => a.id)).toEqual(before);
  });

  it('zet het juiste antwoord niet altijd op dezelfde plaats', () => {
    // Dit is precies wat er misging: het juiste antwoord stond altijd
    // bovenaan, dus een kind kon de bovenste knop blijven kiezen.
    const posities = new Set<number>();
    for (let i = 0; i < 200; i += 1) {
      posities.add(correctIndex(shuffleAnswers(ANSWERS)));
    }
    expect(posities.size).toBe(ANSWERS.length);
  });

  it('werkt ook voor vragen met maar twee antwoorden', () => {
    const tf = [
      { id: 'waar', label: 'Waar', correct: true },
      { id: 'niet-waar', label: 'Niet waar', correct: false },
    ];
    const posities = new Set<number>();
    for (let i = 0; i < 100; i += 1) posities.add(correctIndex(shuffleAnswers(tf)));
    expect(posities.size).toBe(2);
  });
});

describe('quizdata', () => {
  it('elke vraag heeft precies één juist antwoord en minstens twee keuzes', () => {
    for (const quiz of QUIZZES) {
      for (const q of quiz.questions) {
        expect(q.answers.length, `${quiz.id}/${q.id}`).toBeGreaterThanOrEqual(2);
        expect(q.answers.filter((a) => a.correct), `${quiz.id}/${q.id}`).toHaveLength(1);
        expect(q.hint, `${quiz.id}/${q.id}`).toBeTruthy();
      }
    }
  });
});
