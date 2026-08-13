import type { WorldDefinition } from '@/data/types';
import { useProgressStore } from '@/state/useProgressStore';
import { useSessionStore } from '@/state/useSessionStore';
import { countCollected, countTotal, missionsForWorld } from '@/missions/missionEngine';
import { levelProgress } from '@/state/progressModel';
import styles from './Hud.module.css';

const KIND_ICON: Record<string, string> = {
  star: '⭐',
  coin: '🪙',
  waffle: '🧇',
  scarab: '🪲',
};

/**
 * Heads-up display tijdens het spelen: verzamelde items, munten, level
 * en de actieve missie. Bewust klein en aan de rand, zodat het zicht
 * op het spel vrij blijft.
 */
export function Hud({ world }: { world: WorldDefinition }) {
  const progress = useProgressStore();
  const prompt = useSessionStore((s) => s.prompt);
  const falls = useSessionStore((s) => s.falls);
  const level = levelProgress(progress.xp);

  const mainKind = world.id === 'belgium' ? 'waffle' : world.id === 'egypt' ? 'scarab' : 'star';
  const activeMission = missionsForWorld(world.id).find(
    (m) => progress.missions[m.id]?.status === 'active',
  );
  const activeState = activeMission ? progress.missions[activeMission.id] : undefined;

  return (
    <div className={styles.hud}>
      <div className={styles.topLeft}>
        <div className={styles.chips}>
          <span className={styles.chip}>
            {KIND_ICON[mainKind]} {countCollected(progress, world.id, mainKind)}/
            {countTotal(world.id, mainKind)}
          </span>
          <span className={styles.chip}>
            🪙 {countCollected(progress, world.id, 'coin')}/{countTotal(world.id, 'coin')}
          </span>
          <span className={styles.chip}>⬆️ {level.level}</span>
          {falls > 0 && <span className={styles.chip}>💧 {falls}</span>}
        </div>

        {activeMission && (
          <div className={styles.mission}>
            <div className={styles.missionTitle}>🎯 {activeMission.title}</div>
            <div className={styles.missionText}>{activeMission.description}</div>
            {activeMission.objective.amount > 1 && (
              <div className={styles.missionProgress}>
                {activeState?.progress ?? 0} / {activeMission.objective.amount}
              </div>
            )}
          </div>
        )}
      </div>

      {prompt && (
        <div className={styles.prompt}>
          <span className={styles.promptKey}>E</span>
          <span>{prompt.label}</span>
        </div>
      )}
    </div>
  );
}
