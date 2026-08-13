import { create } from 'zustand';
import type {
  AvatarConfig,
  CollectibleKind,
  CountryId,
  PlayerProgress,
  Reward,
} from '@/data/types';
import { readJson, removeKey, writeJson } from '@/utils/storage';
import {
  PROGRESS_STORAGE_KEY,
  createNewProgress,
  hasMeaningfulProgress,
  levelForXp,
  migrateProgress,
} from '@/state/progressModel';
import { evaluateAllMissions, newlyCompletedMissions } from '@/missions/missionEngine';
import { getWorld } from '@/worlds';
import { getMission } from '@/missions/missionData';
import { pushNotice } from '@/state/useNoticeStore';
import { getBadge } from '@/data/badges';

/* ------------------------------------------------------------------ *
 * Store
 * ------------------------------------------------------------------ */

interface ProgressActions {
  /** Volledig nieuw spel starten (overschrijft de opslag). */
  startNewGame: () => void;
  /** Opgeslagen spel opnieuw laden vanaf schijf. */
  reload: () => void;
  /** Alles wissen en terug naar nul. */
  resetAll: () => void;
  /** Wachtende automatische opslag meteen wegschrijven. */
  flushSave: () => void;

  setLastWorld: (world: CountryId) => void;
  visitWorld: (world: CountryId) => void;
  collect: (world: CountryId, collectibleId: string) => void;
  reachMarker: (world: CountryId, markerId: string) => void;
  setCheckpoint: (world: CountryId, checkpointId: string) => void;
  talkTo: (world: CountryId, npcId: string) => void;
  watchMedia: (mediaId: string) => void;
  recordQuizResult: (quizId: string, correct: number, total: number, attempts: number) => void;
  completeWorld: (world: CountryId, timeSeconds?: number) => void;
  grantReward: (reward: Reward, source?: string) => void;
  setAvatar: (avatar: AvatarConfig) => void;
  setPlayerName: (name: string) => void;
  /** Alleen voor tests: zet de volledige state ineens. */
  __setProgress: (progress: PlayerProgress) => void;
}

export type ProgressStore = PlayerProgress & ProgressActions;

function loadProgress(): PlayerProgress {
  const raw = readJson<unknown>(PROGRESS_STORAGE_KEY, null);
  const progress = raw === null ? createNewProgress() : migrateProgress(raw);
  return { ...progress, missions: evaluateAllMissions(progress) };
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;

/** Automatisch opslaan, samengevoegd zodat we niet elke frame schrijven. */
function scheduleSave(progress: PlayerProgress): void {
  if (saveTimer !== null) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    writeJson(PROGRESS_STORAGE_KEY, stripActions(progress));
  }, 350);
}

export function saveNow(progress: PlayerProgress): void {
  if (saveTimer !== null) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  writeJson(PROGRESS_STORAGE_KEY, stripActions(progress));
}

function stripActions(state: PlayerProgress): PlayerProgress {
  const {
    version,
    playerName,
    xp,
    level,
    coins,
    lastWorld,
    unlockedCountries,
    worlds,
    missions,
    quizResults,
    stamps,
    badges,
    souvenirs,
    watchedMedia,
    outfits,
    accessories,
    avatar,
    createdAt,
  } = state;
  return {
    version,
    playerName,
    xp,
    level,
    coins,
    lastWorld,
    unlockedCountries,
    worlds,
    missions,
    quizResults,
    stamps,
    badges,
    souvenirs,
    watchedMedia,
    outfits,
    accessories,
    avatar,
    createdAt,
    updatedAt: Date.now(),
  };
}

/**
 * Past een wijziging toe, herberekent missies, kent missiebeloningen toe
 * en slaat op. Dit is het enige pad waarlangs voortgang verandert.
 */
function applyChange(
  set: (partial: Partial<ProgressStore>) => void,
  get: () => ProgressStore,
  mutate: (draft: PlayerProgress) => PlayerProgress,
): void {
  const before = get();
  let next = mutate(stripActions(before));
  next = { ...next, level: levelForXp(next.xp) };

  // Missies herberekenen en nieuwe voltooiingen belonen.
  const missionsBefore = before.missions;
  let missionsAfter = evaluateAllMissions(next);
  const completed = newlyCompletedMissions(missionsBefore, missionsAfter);

  for (const mission of completed) {
    next = applyRewardTo(next, mission.reward);
    pushNotice({
      kind: 'mission',
      title: 'Missie voltooid!',
      message: mission.title,
    });
  }
  if (completed.length > 0) {
    next = { ...next, level: levelForXp(next.xp) };
    missionsAfter = evaluateAllMissions(next);
  }

  const result: PlayerProgress = { ...next, missions: missionsAfter, updatedAt: Date.now() };
  set(result);
  scheduleSave(result);
}

/** Past een beloning toe op een progress-object (puur, zonder side effects op de store). */
export function applyRewardTo(progress: PlayerProgress, reward: Reward): PlayerProgress {
  let next: PlayerProgress = { ...progress };

  if (reward.xp) next = { ...next, xp: next.xp + reward.xp };
  if (reward.coins) next = { ...next, coins: next.coins + reward.coins };

  if (reward.badge && !next.badges.includes(reward.badge)) {
    next = { ...next, badges: [...next.badges, reward.badge] };
    const badge = getBadge(reward.badge);
    pushNotice({
      kind: 'badge',
      title: 'Nieuwe badge!',
      message: badge ? badge.title : reward.badge,
      color: badge?.color,
    });
  }
  if (reward.stamp && !next.stamps.includes(reward.stamp)) {
    next = { ...next, stamps: [...next.stamps, reward.stamp] };
    pushNotice({
      kind: 'stamp',
      title: 'Paspoortstempel!',
      message: getWorld(reward.stamp)?.stampLabel ?? reward.stamp,
    });
  }
  if (reward.unlockCountry && !next.unlockedCountries.includes(reward.unlockCountry)) {
    next = { ...next, unlockedCountries: [...next.unlockedCountries, reward.unlockCountry] };
    pushNotice({
      kind: 'unlock',
      title: 'Nieuwe bestemming vrijgespeeld!',
      message: getWorld(reward.unlockCountry)?.name ?? reward.unlockCountry,
    });
  }
  if (reward.souvenir && !next.souvenirs.includes(reward.souvenir)) {
    next = { ...next, souvenirs: [...next.souvenirs, reward.souvenir] };
  }
  if (reward.outfit && !next.outfits.includes(reward.outfit)) {
    next = { ...next, outfits: [...next.outfits, reward.outfit] };
  }
  if (reward.accessory && !next.accessories.includes(reward.accessory)) {
    next = { ...next, accessories: [...next.accessories, reward.accessory] };
  }

  const newLevel = levelForXp(next.xp);
  if (newLevel > progress.level) {
    pushNotice({ kind: 'level', title: 'Level omhoog!', message: `Je bent nu level ${newLevel}` });
  }
  return { ...next, level: newLevel };
}

export const useProgressStore = create<ProgressStore>((set, get) => ({
  ...loadProgress(),

  startNewGame: () => {
    const fresh = createNewProgress();
    const withMissions = { ...fresh, missions: evaluateAllMissions(fresh) };
    set(withMissions);
    saveNow(withMissions);
  },

  reload: () => {
    set(loadProgress());
  },

  flushSave: () => {
    saveNow(get());
  },

  resetAll: () => {
    removeKey(PROGRESS_STORAGE_KEY);
    const fresh = createNewProgress();
    const withMissions = { ...fresh, missions: evaluateAllMissions(fresh) };
    set(withMissions);
    saveNow(withMissions);
  },

  setLastWorld: (world) => applyChange(set, get, (d) => ({ ...d, lastWorld: world })),

  visitWorld: (world) =>
    applyChange(set, get, (d) => ({
      ...d,
      lastWorld: world,
      worlds: { ...d.worlds, [world]: { ...d.worlds[world], visited: true } },
    })),

  collect: (world, collectibleId) =>
    applyChange(set, get, (d) => {
      const w = d.worlds[world];
      if (!w || w.collected.includes(collectibleId)) return d;
      let next: PlayerProgress = {
        ...d,
        worlds: { ...d.worlds, [world]: { ...w, collected: [...w.collected, collectibleId] } },
      };
      const def = getWorld(world);
      const item = def?.collectibles.find((c) => c.id === collectibleId);
      if (item) {
        const value = item.value ?? 1;
        if (item.kind === 'coin') next = applyRewardTo(next, { coins: value });
        else next = applyRewardTo(next, { xp: 10 * value });
      }
      return next;
    }),

  reachMarker: (world, markerId) =>
    applyChange(set, get, (d) => {
      const w = d.worlds[world];
      if (!w || w.reached.includes(markerId)) return d;
      return {
        ...d,
        worlds: { ...d.worlds, [world]: { ...w, reached: [...w.reached, markerId] } },
      };
    }),

  setCheckpoint: (world, checkpointId) =>
    applyChange(set, get, (d) => {
      const w = d.worlds[world];
      if (!w) return d;
      if (w.checkpointId === checkpointId && w.reached.includes(checkpointId)) return d;
      const reached = w.reached.includes(checkpointId) ? w.reached : [...w.reached, checkpointId];
      return {
        ...d,
        worlds: { ...d.worlds, [world]: { ...w, checkpointId, reached } },
      };
    }),

  talkTo: (world, npcId) =>
    applyChange(set, get, (d) => {
      const w = d.worlds[world];
      if (!w || w.talked.includes(npcId)) return d;
      return { ...d, worlds: { ...d.worlds, [world]: { ...w, talked: [...w.talked, npcId] } } };
    }),

  watchMedia: (mediaId) =>
    applyChange(set, get, (d) =>
      d.watchedMedia.includes(mediaId)
        ? d
        : { ...d, watchedMedia: [...d.watchedMedia, mediaId] },
    ),

  recordQuizResult: (quizId, correct, total, attempts) =>
    applyChange(set, get, (d) => {
      const existing = d.quizResults[quizId];
      // Bewaar het beste resultaat, maar tel alle pogingen op.
      const best = existing && existing.correct > correct ? existing.correct : correct;
      return {
        ...d,
        quizResults: {
          ...d.quizResults,
          [quizId]: {
            quizId,
            correct: best,
            total,
            attempts: (existing?.attempts ?? 0) + attempts,
            completedAt: Date.now(),
          },
        },
      };
    }),

  completeWorld: (world, timeSeconds) =>
    applyChange(set, get, (d) => {
      const w = d.worlds[world];
      const def = getWorld(world);
      if (!w || !def) return d;
      const alreadyDone = w.completed;
      const bestTime =
        typeof timeSeconds === 'number'
          ? w.bestTimeSeconds === null
            ? timeSeconds
            : Math.min(w.bestTimeSeconds, timeSeconds)
          : w.bestTimeSeconds;

      let next: PlayerProgress = {
        ...d,
        worlds: {
          ...d.worlds,
          [world]: { ...w, completed: true, visited: true, bestTimeSeconds: bestTime },
        },
      };
      if (!alreadyDone) {
        next = applyRewardTo(next, def.completionReward);
        pushNotice({ kind: 'world', title: 'Wereld voltooid!', message: def.name });
      }
      return next;
    }),

  grantReward: (reward) => applyChange(set, get, (d) => applyRewardTo(d, reward)),

  setAvatar: (avatar) => applyChange(set, get, (d) => ({ ...d, avatar })),

  setPlayerName: (name) =>
    applyChange(set, get, (d) => ({ ...d, playerName: name.trim() || 'Mats' })),

  __setProgress: (progress) => {
    const withMissions = { ...progress, missions: evaluateAllMissions(progress) };
    set(withMissions);
    saveNow(withMissions);
  },
}));

/* ------------------------------------------------------------------ *
 * Selectors
 * ------------------------------------------------------------------ */

export function selectCanContinue(state: ProgressStore): boolean {
  return hasMeaningfulProgress(state);
}

export function selectIsUnlocked(state: ProgressStore, world: CountryId): boolean {
  return state.unlockedCountries.includes(world);
}

export function selectCollectedCount(
  state: ProgressStore,
  world: CountryId,
  kind: CollectibleKind,
): number {
  const def = getWorld(world);
  if (!def) return 0;
  const collected = new Set(state.worlds[world]?.collected ?? []);
  return def.collectibles.filter((c) => c.kind === kind && collected.has(c.id)).length;
}

export function selectMissionTitle(id: string): string {
  return getMission(id)?.title ?? id;
}
