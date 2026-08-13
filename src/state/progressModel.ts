import type { CountryId, PlayerProgress, WorldProgress } from '@/data/types';
import { DEFAULT_AVATAR, normalizeAvatar } from '@/data/avatarOptions';
import { FIRST_WORLD_ID, WORLD_IDS } from '@/worlds';

/** Verhoog dit nummer bij een niet-compatibele wijziging van het opslagformaat. */
export const PROGRESS_VERSION = 1;
export const PROGRESS_STORAGE_KEY = 'mats-wereldreiziger:progress:v1';

export function emptyWorldProgress(): WorldProgress {
  return {
    visited: false,
    completed: false,
    collected: [],
    reached: [],
    talked: [],
    checkpointId: null,
    bestTimeSeconds: null,
  };
}

export function createNewProgress(now = Date.now()): PlayerProgress {
  const worlds = {} as Record<CountryId, WorldProgress>;
  for (const id of WORLD_IDS) worlds[id] = emptyWorldProgress();

  return {
    version: PROGRESS_VERSION,
    playerName: 'Mats',
    xp: 0,
    level: 1,
    coins: 0,
    lastWorld: null,
    unlockedCountries: [FIRST_WORLD_ID],
    worlds,
    missions: {},
    quizResults: {},
    stamps: [],
    badges: [],
    souvenirs: [],
    watchedMedia: [],
    outfits: [],
    accessories: [],
    avatar: DEFAULT_AVATAR,
    createdAt: now,
    updatedAt: now,
  };
}

/* ------------------------------------------------------------------ *
 * Levels
 * ------------------------------------------------------------------ */

/** XP die nodig is om vanaf `level` naar het volgende level te gaan. */
export function xpForNextLevel(level: number): number {
  return 200 + Math.max(0, level - 1) * 100;
}

/** Totale XP die nodig is om `level` te bereiken. */
export function totalXpForLevel(level: number): number {
  let total = 0;
  for (let l = 1; l < level; l += 1) total += xpForNextLevel(l);
  return total;
}

export function levelForXp(xp: number): number {
  let level = 1;
  let remaining = Math.max(0, xp);
  while (remaining >= xpForNextLevel(level) && level < 99) {
    remaining -= xpForNextLevel(level);
    level += 1;
  }
  return level;
}

/** Voortgang binnen het huidige level, 0..1. */
export function levelProgress(xp: number): { level: number; current: number; needed: number; ratio: number } {
  const level = levelForXp(xp);
  const base = totalXpForLevel(level);
  const needed = xpForNextLevel(level);
  const current = Math.max(0, xp - base);
  return { level, current, needed, ratio: needed > 0 ? Math.min(1, current / needed) : 0 };
}

/* ------------------------------------------------------------------ *
 * Migratie / validatie van opgeslagen data
 * ------------------------------------------------------------------ */

function asStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

function asCountryArray(value: unknown): CountryId[] {
  return asStringArray(value).filter((v): v is CountryId =>
    (WORLD_IDS as readonly string[]).includes(v),
  );
}

/**
 * Maakt van willekeurige (mogelijk oude of beschadigde) opgeslagen data
 * altijd een geldig PlayerProgress-object. De game mag nooit crashen op
 * een oud savebestand.
 */
export function migrateProgress(raw: unknown): PlayerProgress {
  const fresh = createNewProgress();
  if (!raw || typeof raw !== 'object') return fresh;
  const input = raw as Partial<PlayerProgress> & Record<string, unknown>;

  const worlds = {} as Record<CountryId, WorldProgress>;
  const savedWorlds = (input.worlds ?? {}) as Record<string, Partial<WorldProgress>>;
  for (const id of WORLD_IDS) {
    const w = savedWorlds[id] ?? {};
    worlds[id] = {
      visited: w.visited === true,
      completed: w.completed === true,
      collected: asStringArray(w.collected),
      reached: asStringArray(w.reached),
      talked: asStringArray(w.talked),
      checkpointId: typeof w.checkpointId === 'string' ? w.checkpointId : null,
      bestTimeSeconds: typeof w.bestTimeSeconds === 'number' ? w.bestTimeSeconds : null,
    };
  }

  const unlocked = asCountryArray(input.unlockedCountries);
  if (!unlocked.includes(FIRST_WORLD_ID)) unlocked.unshift(FIRST_WORLD_ID);

  const xp = typeof input.xp === 'number' && Number.isFinite(input.xp) ? Math.max(0, input.xp) : 0;

  return {
    version: PROGRESS_VERSION,
    playerName: typeof input.playerName === 'string' && input.playerName ? input.playerName : 'Mats',
    xp,
    level: levelForXp(xp),
    coins:
      typeof input.coins === 'number' && Number.isFinite(input.coins) ? Math.max(0, input.coins) : 0,
    lastWorld:
      typeof input.lastWorld === 'string' && (WORLD_IDS as readonly string[]).includes(input.lastWorld)
        ? (input.lastWorld as CountryId)
        : null,
    unlockedCountries: unlocked,
    worlds,
    missions: typeof input.missions === 'object' && input.missions ? input.missions : {},
    quizResults: typeof input.quizResults === 'object' && input.quizResults ? input.quizResults : {},
    stamps: asCountryArray(input.stamps),
    badges: asStringArray(input.badges),
    souvenirs: asStringArray(input.souvenirs),
    watchedMedia: asStringArray(input.watchedMedia),
    outfits: asStringArray(input.outfits),
    accessories: asStringArray(input.accessories),
    avatar: normalizeAvatar(input.avatar),
    createdAt: typeof input.createdAt === 'number' ? input.createdAt : Date.now(),
    updatedAt: Date.now(),
  };
}

/** Heeft de speler al iets gedaan? Bepaalt of "Verder spelen" zinvol is. */
export function hasMeaningfulProgress(progress: PlayerProgress): boolean {
  if (progress.lastWorld !== null) return true;
  if (progress.xp > 0 || progress.coins > 0) return true;
  return WORLD_IDS.some((id) => {
    const w = progress.worlds[id];
    return w.visited || w.collected.length > 0 || w.completed;
  });
}
