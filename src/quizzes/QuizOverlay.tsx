import { useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { getQuiz } from '@/quizzes/quizData';
import { shuffleAnswers } from '@/quizzes/shuffle';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { audio } from '@/game/engine/audio';
import { assetUrl } from '@/utils/assets';

/**
 * Quizoverlay: één vraag per keer.
 *
 * Kindvriendelijke regels:
 *  - Fout antwoord = vriendelijke hint en gewoon opnieuw proberen.
 *  - Geen tijdslimiet, geen punten aftrek.
 *  - Juist antwoord = positieve feedback, geluid, XP en munten.
 */
export function QuizOverlay({ quizId, afterMediaId }: { quizId: string; afterMediaId?: string }) {
  const closeOverlay = useUiStore((s) => s.closeOverlay);
  const recordQuizResult = useProgressStore((s) => s.recordQuizResult);
  const grantReward = useProgressStore((s) => s.grantReward);
  const playerName = useProgressStore((s) => s.playerName);

  const quiz = useMemo(() => getQuiz(quizId), [quizId]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [done, setDone] = useState(false);

  const question = quiz?.questions[index];
  // Husselen zodra er een andere vraag in beeld komt. Zonder dit staat het
  // juiste antwoord bijna altijd bovenaan en raadt een kind het zo.
  const answers = useMemo(() => (question ? shuffleAnswers(question.answers) : []), [question]);

  if (!quiz) {
    return (
      <div className="overlay">
        <div className="overlay__panel">
          <h2 className="overlay__title">Quiz niet gevonden</h2>
          <p className="muted">Deze quiz bestaat niet (meer).</p>
          <Button variant="primary" onClick={closeOverlay}>
            Sluiten
          </Button>
        </div>
      </div>
    );
  }

  const total = quiz.questions.length;

  const finish = () => {
    recordQuizResult(quiz.id, total, total, Math.max(1, attempts));
    grantReward(quiz.reward);
    audio.play('badge');
    setDone(true);
  };

  const onAnswer = (answerId: string, correct: boolean) => {
    setSelected(answerId);
    setAttempts((a) => a + 1);
    if (correct) {
      audio.play('correct');
      if (!wrongIds.includes(question?.id ?? '')) setFirstTryCorrect((c) => c + 1);
    } else {
      audio.play('wrong');
      setWrongIds((w) => (question ? [...w, question.id] : w));
    }
  };

  const onNext = () => {
    setSelected(null);
    if (index + 1 < total) setIndex(index + 1);
    else finish();
  };

  if (done) {
    return (
      <div className="overlay" role="dialog" aria-modal="true">
        <div className="overlay__panel center">
          <div style={{ fontSize: '3rem' }} aria-hidden="true">
            🎉
          </div>
          <h2 className="overlay__title">Goed gedaan, {playerName}!</h2>
          <p>
            Je hebt de {quiz.title} gehaald: {total} van de {total} vragen goed.
          </p>
          <p className="muted">
            {firstTryCorrect === total
              ? 'Alles in één keer goed. Knap!'
              : 'Fouten maken mag — daar leer je van.'}
          </p>
          <div className="row center" style={{ justifyContent: 'center' }}>
            <span className="badge-pill">✨ +{quiz.reward.xp ?? 0} XP</span>
            <span className="badge-pill">🪙 +{quiz.reward.coins ?? 0}</span>
          </div>
          <div style={{ marginTop: '1.2rem' }}>
            <Button variant="primary" big block icon="▶" onClick={closeOverlay}>
              Verder spelen
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!question) return null;

  const answered = selected !== null;
  const selectedAnswer = question.answers.find((a) => a.id === selected);
  const isCorrect = selectedAnswer?.correct === true;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={quiz.title}>
      <div className="overlay__panel">
        <p className="muted" style={{ marginBottom: '0.3rem' }}>
          {quiz.title} — vraag {index + 1} van {total}
        </p>
        {index === 0 && !answered && <p>{quiz.intro}</p>}

        <h2 className="overlay__title">{question.prompt}</h2>

        {question.type === 'image' && question.image && (
          <img
            src={assetUrl(question.image)}
            alt=""
            style={{ width: '100%', maxHeight: 240, objectFit: 'contain', borderRadius: 14 }}
          />
        )}
        {question.type === 'after-vlog' && afterMediaId && (
          <p className="muted">Deze vraag hoort bij de vlog die je net bekeken hebt.</p>
        )}

        <div className="stack" style={{ marginTop: '1rem' }}>
          {answers.map((answer) => {
            const chosen = selected === answer.id;
            const variant = !answered
              ? 'secondary'
              : chosen && answer.correct
                ? 'success'
                : chosen
                  ? 'danger'
                  : 'secondary';
            return (
              <Button
                key={answer.id}
                variant={variant}
                big
                block
                disabled={answered && isCorrect}
                onClick={() => onAnswer(answer.id, answer.correct)}
              >
                {answer.label}
              </Button>
            );
          })}
        </div>

        {answered && !isCorrect && (
          <div
            className="card"
            style={{ marginTop: '1rem', borderColor: 'var(--c-sun)' }}
            role="status"
          >
            <p style={{ margin: 0 }}>
              <strong>Bijna!</strong> {question.hint}
            </p>
            <div style={{ marginTop: '0.7rem' }}>
              <Button variant="primary" onClick={() => setSelected(null)} icon="↻">
                Opnieuw proberen
              </Button>
            </div>
          </div>
        )}

        {answered && isCorrect && (
          <div
            className="card"
            style={{ marginTop: '1rem', borderColor: 'var(--c-success)' }}
            role="status"
          >
            <p style={{ margin: 0 }}>
              <strong>Goed! 🎉</strong> {question.explanation ?? ''}
            </p>
            <div style={{ marginTop: '0.7rem' }}>
              <Button variant="success" big block onClick={onNext} icon="➡">
                {index + 1 < total ? 'Volgende vraag' : 'Klaar!'}
              </Button>
            </div>
          </div>
        )}

        {!answered && (
          <div className="row" style={{ marginTop: '1rem', justifyContent: 'flex-end' }}>
            <Button variant="ghost" onClick={closeOverlay}>
              Later
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
