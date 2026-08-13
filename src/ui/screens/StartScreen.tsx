import { useState } from 'react';
import { Button } from '@/components/Button';
import { Overlay } from '@/components/Overlay';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { hasMeaningfulProgress, levelProgress } from '@/state/progressModel';
import { FIRST_WORLD_ID, getWorld } from '@/worlds';
import { InstallHint } from '@/ui/components/InstallHint';
import { audio } from '@/game/engine/audio';

/**
 * Startscherm: groot, rustig en met korte teksten.
 */
export function StartScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const playWorld = useUiStore((s) => s.playWorld);
  const progress = useProgressStore();
  const [confirmNew, setConfirmNew] = useState(false);

  const canContinue = hasMeaningfulProgress(progress);
  const level = levelProgress(progress.xp);
  const lastWorld = progress.lastWorld ? getWorld(progress.lastWorld) : null;

  const startFresh = () => {
    progress.startNewGame();
    audio.unlock();
    playWorld(FIRST_WORLD_ID);
  };

  const onStartAdventure = () => {
    if (canContinue) setConfirmNew(true);
    else startFresh();
  };

  const onContinue = () => {
    audio.unlock();
    const target = progress.lastWorld ?? FIRST_WORLD_ID;
    if (progress.unlockedCountries.includes(target)) playWorld(target);
    else goTo('map');
  };

  return (
    <div className="screen">
      <div className="screen__body stack" style={{ maxWidth: 780 }}>
        <header className="center" style={{ marginTop: '0.5rem' }}>
          <div style={{ fontSize: '3rem', lineHeight: 1 }} aria-hidden="true">
            🌍
          </div>
          <h1 style={{ fontSize: '2.4rem', margin: '0.4rem 0 0.2rem' }}>Mats Wereldreiziger</h1>
          <p className="muted">Spring, verzamel en ontdek de wereld met Mats.</p>
        </header>

        {canContinue && (
          <div className="card" style={{ padding: '0.9rem 1.1rem' }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <span className="badge-pill">⭐ Level {level.level}</span>
              <span className="badge-pill">🪙 {progress.coins}</span>
              <span className="badge-pill">🛂 {progress.stamps.length} stempels</span>
              {lastWorld && <span className="badge-pill">📍 {lastWorld.name}</span>}
            </div>
          </div>
        )}

        <div className="stack">
          <Button variant="primary" big block icon="🚀" onClick={onStartAdventure}>
            Start avontuur
          </Button>
          <Button
            variant="success"
            big
            block
            icon="▶"
            onClick={onContinue}
            disabled={!canContinue}
            aria-disabled={!canContinue}
          >
            Verder spelen
          </Button>
        </div>

        <div className="grid">
          <Button variant="secondary" block icon="🗺️" onClick={() => goTo('map')}>
            Wereldkaart
          </Button>
          <Button variant="secondary" block icon="🛂" onClick={() => goTo('passport')}>
            Paspoort
          </Button>
          <Button variant="secondary" block icon="🧢" onClick={() => goTo('avatar')}>
            Avatar
          </Button>
          <Button variant="secondary" block icon="📷" onClick={() => goTo('gallery')}>
            Foto’s en vlogs
          </Button>
          <Button variant="secondary" block icon="⚙️" onClick={() => goTo('settings')}>
            Instellingen
          </Button>
          <Button variant="secondary" block icon="📲" onClick={() => goTo('install')}>
            Installeren op tablet
          </Button>
        </div>

        <InstallHint compact />

        <p className="muted center" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Veilig spelen: geen chat, geen advertenties, geen aankopen. Alles blijft op dit toestel.
        </p>
      </div>

      {confirmNew && (
        <Overlay title="Nieuw avontuur starten?">
          <p>
            Je hebt al voortgang. Als je een nieuw avontuur start, beginnen alle landen, sterren en
            stempels opnieuw.
          </p>
          <p className="muted">Je eigen foto’s en vlogs blijven bewaard.</p>
          <div className="row" style={{ marginTop: '1rem' }}>
            <Button
              variant="danger"
              onClick={() => {
                setConfirmNew(false);
                startFresh();
              }}
            >
              Ja, opnieuw beginnen
            </Button>
            <Button variant="secondary" onClick={() => setConfirmNew(false)}>
              Nee, terug
            </Button>
          </div>
        </Overlay>
      )}
    </div>
  );
}
