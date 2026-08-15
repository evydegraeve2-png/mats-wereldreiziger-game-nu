import { useMemo } from 'react';
import type { WorldDefinition } from '@/data/types';
import { useProgressStore } from '@/state/useProgressStore';
import { useSessionStore } from '@/state/useSessionStore';
import { useSettingsStore } from '@/state/useSettingsStore';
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
  const respawn = useSessionStore((s) => s.respawnPoint);
  const setRespawnPoint = useSessionStore((s) => s.setRespawnPoint);
  const requestRespawn = useSessionStore((s) => s.requestRespawn);
  const setCheckpoint = useProgressStore((s) => s.setCheckpoint);
  const shiftLock = useSettingsStore((s) => s.shiftLock);
  const toggleSetting = useSettingsStore((s) => s.toggle);
  const level = levelProgress(progress.xp);

  // Welke checkpoints heeft Mats al gehaald? Alleen daarheen mag je
  // terugspringen; vooruitspringen naar iets wat je nog niet gehaald hebt
  // zou het spel voor je uitspelen.
  const worldState = progress.worlds[world.id];
  const reached = worldState?.reached ?? [];
  const stages = world.checkpoints.filter((c) => reached.includes(c.id));
  const currentIndex = Math.max(
    0,
    stages.findIndex((c) => c.id === worldState?.checkpointId),
  );

  const goToStage = (index: number) => {
    const target = stages[index];
    if (!target) return;
    setCheckpoint(world.id, target.id);
    setRespawnPoint(target.position);
    requestRespawn();
  };

  // Hoe ver je in dit land bent. We meten aan je laatste checkpoint, want
  // dat is de voortgang die je ook echt niet meer kwijtraakt.
  const route = useMemo(() => {
    const byId = new Map(world.platforms.map((p) => [p.id, p]));
    const zs = world.route
      .map((id) => byId.get(id)?.position[2])
      .filter((z): z is number => typeof z === 'number');
    return { from: Math.min(...zs), to: Math.max(...zs) };
  }, [world]);

  const span = Math.max(1, route.to - route.from);
  const percent = Math.round(Math.min(1, Math.max(0, (respawn[2] - route.from) / span)) * 100);
  const passed = world.checkpoints.filter((c) => c.position[2] <= respawn[2] + 0.5).length;

  const mainKind = world.id === 'belgium' ? 'waffle' : world.id === 'egypt' ? 'scarab' : 'star';
  const activeMission = missionsForWorld(world.id).find(
    (m) => progress.missions[m.id]?.status === 'active',
  );
  const activeState = activeMission ? progress.missions[activeMission.id] : undefined;

  return (
    <div className={styles.hud}>
      {/* Levelbalk bovenaan: waar sta je, en spring terug naar een eerder
          checkpoint. Vooruit kan alleen naar iets wat je al gehaald hebt. */}
      {stages.length > 0 && (
        <div className={styles.stageBar}>
          <button
            type="button"
            className={styles.stageArrow}
            onClick={() => goToStage(currentIndex - 1)}
            disabled={currentIndex <= 0}
            aria-label="Vorig checkpoint"
          >
            ◀
          </button>
          <span className={styles.stageLabel}>
            {stages[currentIndex]?.label ?? 'Start'}
            <small>
              {currentIndex + 1} / {world.checkpoints.length}
            </small>
          </span>
          <button
            type="button"
            className={styles.stageArrow}
            onClick={() => goToStage(currentIndex + 1)}
            disabled={currentIndex >= stages.length - 1}
            aria-label="Volgend checkpoint"
          >
            ▶
          </button>
        </div>
      )}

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
          <button
            type="button"
            className={styles.lockChip}
            data-on={shiftLock}
            onClick={() => toggleSetting('shiftLock')}
            aria-pressed={shiftLock}
            title="Shift lock: Mats kijkt met de camera mee, zodat zijwaarts lopen preciezer wordt."
          >
            {shiftLock ? '🔒' : '🔓'} Shift lock
          </button>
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

      {/* Voortgangsbalk onderaan: waar zit je in dit land? */}
      <div className={styles.progress}>
        <span className={styles.progressLabel}>
          🚩 {passed}/{world.checkpoints.length}
        </span>
        <div
          className={styles.progressTrack}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Voortgang in ${world.name}`}
        >
          <div className={styles.progressFill} style={{ width: `${percent}%` }} />
        </div>
        <span className={styles.progressLabel}>{percent}%</span>
      </div>
    </div>
  );
}
