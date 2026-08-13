import type {
  CollectibleKind,
  CountryId,
  MissionDef,
  MissionState,
  PlayerProgress,
} from '@/data/types';
import { MISSIONS } from '@/missions/missionData';
import { getWorld } from '@/worlds';

/**
 * Missies worden AFGELEID uit de voortgang, niet los bijgehouden.
 * Zo kan de voortgang nooit uit de pas lopen met wat de speler
 * daadwerkelijk verzameld of gedaan heeft.
 */

/** Aantal collectibles van een bepaalde soort dat in deze wereld is opgeraapt. */
export function countCollected(
  progress: PlayerProgress,
  world: CountryId,
  kind: CollectibleKind,
): number {
  const def = getWorld(world);
  if (!def) return 0;
  const collected = new Set(progress.worlds[world]?.collected ?? []);
  let n = 0;
  for (const c of def.collectibles) {
    if (c.kind === kind && collected.has(c.id)) n += 1;
  }
  return n;
}

/** Hoeveel collectibles van deze soort bestaan er in de wereld? */
export function countTotal(world: CountryId, kind: CollectibleKind): number {
  const def = getWorld(world);
  if (!def) return 0;
  return def.collectibles.filter((c) => c.kind === kind).length;
}

function progressForMission(mission: MissionDef, progress: PlayerProgress): number {
  const world = progress.worlds[mission.world];
  const { objective } = mission;

  switch (objective.type) {
    case 'collect':
      return countCollected(progress, mission.world, objective.target as CollectibleKind);
    case 'find':
      return world?.collected.includes(objective.target) ? 1 : 0;
    case 'reach':
      return world?.reached.includes(objective.target) ? 1 : 0;
    case 'talk':
      return world?.talked.includes(objective.target) ? 1 : 0;
    case 'watch':
      return progress.watchedMedia.includes(objective.target) ? 1 : 0;
    case 'quiz': {
      const result = progress.quizResults[objective.target];
      return result && result.correct >= result.total ? 1 : 0;
    }
    case 'complete-obby':
      return progress.worlds[objective.target as CountryId]?.completed ? 1 : 0;
    default:
      return 0;
  }
}

export function evaluateMission(mission: MissionDef, progress: PlayerProgress): MissionState {
  const value = progressForMission(mission, progress);
  const required = Math.max(1, mission.objective.amount);
  const locked =
    mission.requiresMission !== undefined &&
    (progress.missions[mission.requiresMission]?.status ?? 'active') !== 'completed';

  const status: MissionState['status'] =
    value >= required ? 'completed' : locked ? 'locked' : 'active';

  return { id: mission.id, progress: Math.min(value, required), status };
}

/** Herberekent alle missiestatussen op basis van de huidige voortgang. */
export function evaluateAllMissions(progress: PlayerProgress): Record<string, MissionState> {
  const out: Record<string, MissionState> = {};
  // Twee passes zodat `requiresMission` naar een missie eerder in de lijst kan wijzen.
  const ordered = [...MISSIONS].sort((a, b) => a.order - b.order);
  const staged: PlayerProgress = { ...progress, missions: out };
  for (const mission of ordered) {
    out[mission.id] = evaluateMission(mission, staged);
  }
  for (const mission of ordered) {
    out[mission.id] = evaluateMission(mission, staged);
  }
  return out;
}

/** Missies die net van 'niet voltooid' naar 'voltooid' gingen. */
export function newlyCompletedMissions(
  before: Record<string, MissionState>,
  after: Record<string, MissionState>,
): MissionDef[] {
  return MISSIONS.filter(
    (m) => after[m.id]?.status === 'completed' && before[m.id]?.status !== 'completed',
  );
}

export function missionsForWorld(world: CountryId): MissionDef[] {
  return MISSIONS.filter((m) => m.world === world).sort((a, b) => a.order - b.order);
}

/** Voltooiingspercentage van een land (0..100). */
export function worldCompletionPercent(progress: PlayerProgress, world: CountryId): number {
  const missions = missionsForWorld(world);
  if (missions.length === 0) return 0;
  const done = missions.filter((m) => progress.missions[m.id]?.status === 'completed').length;
  return Math.round((done / missions.length) * 100);
}
