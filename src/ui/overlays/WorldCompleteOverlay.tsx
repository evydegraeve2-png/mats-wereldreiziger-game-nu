import type { CountryId } from '@/data/types';
import { Button } from '@/components/Button';
import { FlagIcon } from '@/components/FlagIcon';
import { getWorld } from '@/worlds';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { getBadge } from '@/data/badges';
import { worldCompletionPercent } from '@/missions/missionEngine';

/** Feestelijk scherm wanneer een land is uitgespeeld. */
export function WorldCompleteOverlay({ world }: { world: CountryId }) {
  const definition = getWorld(world);
  const goTo = useUiStore((s) => s.goTo);
  const playWorld = useUiStore((s) => s.playWorld);
  const closeOverlay = useUiStore((s) => s.closeOverlay);
  const progress = useProgressStore();

  if (!definition) return null;

  const badge = getBadge(definition.badgeId);
  const unlocked = definition.completionReward.unlockCountry;
  const unlockedWorld = unlocked ? getWorld(unlocked) : null;
  const percent = worldCompletionPercent(progress, world);

  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="overlay__panel center">
        <div style={{ fontSize: '3.2rem' }} aria-hidden="true">
          🏁
        </div>
        <h2 className="overlay__title">Wereld voltooid!</h2>
        <div className="row" style={{ justifyContent: 'center' }}>
          <FlagIcon flag={definition.flag} size={64} />
        </div>
        <p style={{ marginTop: '0.8rem' }}>
          Goed gedaan, {progress.playerName}! Je hebt {definition.name} uitgespeeld.
        </p>

        <div className="row" style={{ justifyContent: 'center', margin: '1rem 0' }}>
          <span className="badge-pill">🛂 {definition.stampLabel}</span>
          {badge && <span className="badge-pill">🏅 {badge.title}</span>}
          <span className="badge-pill">✨ +{definition.completionReward.xp ?? 0} XP</span>
          <span className="badge-pill">🪙 +{definition.completionReward.coins ?? 0}</span>
          <span className="badge-pill">📊 {percent}% voltooid</span>
        </div>

        {unlockedWorld && (
          <p>
            🎉 <strong>Nieuwe bestemming vrijgespeeld:</strong> {unlockedWorld.name}!
          </p>
        )}
        {percent < 100 && (
          <p className="muted">
            Je kunt terugkomen om de rest van de missies af te maken en 100% te halen.
          </p>
        )}

        <div className="stack" style={{ marginTop: '1.2rem' }}>
          {unlockedWorld && (
            <Button variant="primary" big block icon="✈️" onClick={() => playWorld(unlockedWorld.id)}>
              Reis naar {unlockedWorld.name}
            </Button>
          )}
          <Button variant="secondary" block icon="🛂" onClick={() => goTo('passport')}>
            Bekijk je paspoort
          </Button>
          <Button variant="secondary" block icon="🗺️" onClick={() => goTo('map')}>
            Wereldkaart
          </Button>
          <Button variant="ghost" block icon="↩" onClick={closeOverlay}>
            Blijf nog even hier
          </Button>
        </div>
      </div>
    </div>
  );
}
