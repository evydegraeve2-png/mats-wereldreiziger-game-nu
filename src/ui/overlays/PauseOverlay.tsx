import type { WorldDefinition } from '@/data/types';
import { Button } from '@/components/Button';
import { ProgressBar } from '@/components/Overlay';
import { useUiStore } from '@/state/useUiStore';
import { useSessionStore } from '@/state/useSessionStore';
import { useProgressStore } from '@/state/useProgressStore';
import { missionsForWorld, worldCompletionPercent } from '@/missions/missionEngine';

export function PauseOverlay({ world }: { world: WorldDefinition }) {
  const closeOverlay = useUiStore((s) => s.closeOverlay);
  const goTo = useUiStore((s) => s.goTo);
  const requestRespawn = useSessionStore((s) => s.requestRespawn);
  const progress = useProgressStore();
  const percent = worldCompletionPercent(progress, world.id);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Pauze">
      <div className="overlay__panel">
        <h2 className="overlay__title">⏸ Pauze — {world.name}</h2>

        <div className="stack" style={{ marginBottom: '1rem' }}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="muted">Voltooiing</span>
            <strong>{percent}%</strong>
          </div>
          <ProgressBar value={percent} max={100} />
        </div>

        <h3>Missies</h3>
        <ul style={{ marginBottom: '1.2rem' }}>
          {missionsForWorld(world.id).map((mission) => {
            const state = progress.missions[mission.id];
            return (
              <li key={mission.id}>
                {state?.status === 'completed' ? '✅' : '⬜'} {mission.title}
                {mission.objective.amount > 1 && (
                  <span className="muted">
                    {' '}
                    ({state?.progress ?? 0}/{mission.objective.amount})
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="stack">
          <Button variant="primary" big block icon="▶" onClick={closeOverlay}>
            Verder spelen
          </Button>
          <Button
            variant="secondary"
            block
            icon="🚩"
            onClick={() => {
              requestRespawn();
              closeOverlay();
            }}
          >
            Terug naar checkpoint
          </Button>
          <Button variant="secondary" block icon="🗺️" onClick={() => goTo('map')}>
            Wereldkaart
          </Button>
          <Button variant="secondary" block icon="🛂" onClick={() => goTo('passport')}>
            Paspoort
          </Button>
          <Button variant="secondary" block icon="⚙️" onClick={() => goTo('settings')}>
            Instellingen
          </Button>
          <Button variant="ghost" block icon="🏠" onClick={() => goTo('start')}>
            Naar het startscherm
          </Button>
        </div>
      </div>
    </div>
  );
}
