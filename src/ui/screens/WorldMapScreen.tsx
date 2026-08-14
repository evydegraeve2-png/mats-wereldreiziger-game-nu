import { Button } from '@/components/Button';
import { FlagIcon } from '@/components/FlagIcon';
import { ProgressBar } from '@/components/Overlay';
import { WORLDS } from '@/worlds';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { countCollected, countTotal, worldCompletionPercent } from '@/missions/missionEngine';
import { getBadge } from '@/data/badges';
import { getMission } from '@/missions/missionData';

/**
 * Wereldkaart: per land de vlag, titel, voortgang, sterren, verzamelde
 * objecten, badge, paspoortstempel en of het land vrijgespeeld is.
 */
export function WorldMapScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const playWorld = useUiStore((s) => s.playWorld);
  const progress = useProgressStore();

  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Wereldkaart</h1>
      </div>

      <div className="screen__body stack">
        <p className="muted">
          Kies een bestemming. Nieuwe landen komen vrij zodra je het vorige land uitspeelt.
        </p>

        <div className="grid grid--wide">
          {WORLDS.map((world) => {
            const unlocked = progress.unlockedCountries.includes(world.id);
            const worldProgress = progress.worlds[world.id];
            const percent = worldCompletionPercent(progress, world.id);
            const badge = getBadge(world.badgeId);
            const hasBadge = progress.badges.includes(world.badgeId);
            const hasStamp = progress.stamps.includes(world.id);

            const mainKind =
              world.id === 'belgium' ? 'waffle' : world.id === 'egypt' ? 'scarab' : 'star';
            const mainCollected = countCollected(progress, world.id, mainKind);
            const mainTotal = countTotal(world.id, mainKind);
            const stars = countCollected(progress, world.id, 'star');
            const starTotal = countTotal(world.id, 'star');

            const unlockedBy = world.unlockedBy;
            const requirementName = unlockedBy
              ? WORLDS.find((w) => w.id === unlockedBy)?.name
              : null;

            return (
              <article key={world.id} className={`card${unlocked ? '' : ' card--locked'}`}>
                <div className="row" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
                  <FlagIcon flag={world.flag} size={54} />
                  <div style={{ flex: 1 }}>
                    <h2 className="card__title">
                      {world.name} {unlocked ? '' : '🔒'}
                    </h2>
                    <p className="card__meta" style={{ margin: 0 }}>
                      {world.subtitle}
                    </p>
                  </div>
                </div>

                <p style={{ marginTop: '0.7rem' }}>{world.description}</p>

                <div className="stack" style={{ gap: '0.5rem' }}>
                  <div className="row" style={{ justifyContent: 'space-between' }}>
                    <span className="card__meta">Voortgang</span>
                    <strong>{percent}%</strong>
                  </div>
                  <ProgressBar value={percent} max={100} />
                </div>

                <div className="row" style={{ marginTop: '0.8rem' }}>
                  <span className="badge-pill">
                    ⭐ {stars}/{starTotal || 0}
                  </span>
                  {mainKind !== 'star' && (
                    <span className="badge-pill">
                      {mainKind === 'waffle' ? '🧇' : '🪲'} {mainCollected}/{mainTotal}
                    </span>
                  )}
                  <span className="badge-pill">
                    🪙 {countCollected(progress, world.id, 'coin')}/{countTotal(world.id, 'coin')}
                  </span>
                  <span className="badge-pill" title={badge?.title}>
                    {hasBadge ? '🏅' : '⚪'} {hasBadge ? (badge?.title ?? 'Badge') : 'Geen badge'}
                  </span>
                  <span className="badge-pill">{hasStamp ? '🛂 Stempel' : '⚪ Geen stempel'}</span>
                  {worldProgress?.completed && <span className="badge-pill">✅ Voltooid</span>}
                </div>

                <details style={{ marginTop: '0.8rem' }}>
                  <summary style={{ cursor: 'pointer', minHeight: 44, padding: '0.5rem 0' }}>
                    Missies ({world.missionIds.length})
                  </summary>
                  <ul>
                    {world.missionIds.map((id) => {
                      const mission = getMission(id);
                      const state = progress.missions[id];
                      if (!mission) return null;
                      return (
                        <li key={id}>
                          {state?.status === 'completed' ? '✅' : '⬜'} {mission.title}{' '}
                          {mission.objective.amount > 1 && (
                            <span className="muted">
                              ({state?.progress ?? 0}/{mission.objective.amount})
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </details>

                <div style={{ marginTop: '1rem' }}>
                  {unlocked ? (
                    <Button variant="primary" block icon="▶" onClick={() => playWorld(world.id)}>
                      {worldProgress?.visited ? 'Verder spelen' : 'Reis naar ' + world.name}
                    </Button>
                  ) : (
                    <Button variant="secondary" block disabled aria-disabled="true" icon="🔒">
                      Speel eerst {requirementName ?? 'het vorige land'} uit
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
