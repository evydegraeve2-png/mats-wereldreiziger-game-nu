import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { hasTouch, isPortrait, lockLandscape } from '@/utils/platform';

/**
 * Vriendelijke melding om de tablet te draaien.
 *
 * Landscape is de voorkeursstand voor gameplay. We blokkeren het spel
 * niet: de speler kan altijd doorgaan (belangrijk voor toestellen met
 * rotatievergrendeling).
 */
export function RotateHint({ active }: { active: boolean }) {
  const [portrait, setPortrait] = useState(isPortrait());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const update = () => setPortrait(isPortrait());
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  useEffect(() => {
    if (!portrait) setDismissed(false);
  }, [portrait]);

  if (!active || !portrait || dismissed || !hasTouch()) return null;

  return (
    <div className="overlay" style={{ zIndex: 80 }} role="dialog" aria-label="Draai je scherm">
      <div className="overlay__panel center">
        <div style={{ fontSize: '3rem' }} aria-hidden="true">
          🔄
        </div>
        <h2 className="overlay__title">Draai je tablet</h2>
        <p>Mats Wereldreiziger speelt het fijnst in liggende stand (landscape).</p>
        <p className="muted">
          Staat je scherm vergrendeld? Zet de rotatievergrendeling even uit, of speel gewoon door.
        </p>
        <div className="stack" style={{ marginTop: '1rem' }}>
          <Button
            variant="primary"
            big
            block
            onClick={() => {
              void lockLandscape();
              setDismissed(true);
            }}
          >
            Oké, ik draai hem
          </Button>
          <Button variant="ghost" block onClick={() => setDismissed(true)}>
            Toch zo doorspelen
          </Button>
        </div>
      </div>
    </div>
  );
}
