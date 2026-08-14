import { create } from 'zustand';
import type { CountryId, Vec3 } from '@/data/types';

/**
 * Runtime-state van één speelsessie in een wereld.
 * Wordt NIET opgeslagen: dit leeft alleen zolang je in de wereld bent.
 */
interface SessionStore {
  world: CountryId | null;
  /** Waar de speler respawnt (checkpoint of startpunt). */
  respawnPoint: Vec3;
  /** Wisselt van waarde om een respawn te forceren. */
  respawnToken: number;
  /** Aantal keer gevallen deze sessie. */
  falls: number;
  /** Starttijd van de sessie (ms). */
  startedAt: number;
  /** Is het spel gepauzeerd (overlay open, tab verborgen)? */
  paused: boolean;
  /** Interactie die de speler nu kan uitvoeren (E / actieknop). */
  prompt: { id: string; label: string } | null;
  /** Verzamelde items in deze sessie, voor directe HUD-feedback. */
  sessionCollected: string[];

  beginSession: (world: CountryId, spawn: Vec3) => void;
  endSession: () => void;
  setRespawnPoint: (point: Vec3) => void;
  requestRespawn: () => void;
  setPaused: (paused: boolean) => void;
  setPrompt: (prompt: { id: string; label: string } | null) => void;
  noteCollected: (id: string) => void;
}

export const useSessionStore = create<SessionStore>((set) => ({
  world: null,
  respawnPoint: [0, 2, 0],
  respawnToken: 0,
  falls: 0,
  startedAt: 0,
  paused: false,
  prompt: null,
  sessionCollected: [],

  beginSession: (world, spawn) =>
    set({
      world,
      respawnPoint: spawn,
      respawnToken: 0,
      falls: 0,
      startedAt: Date.now(),
      paused: false,
      prompt: null,
      sessionCollected: [],
    }),

  endSession: () => set({ world: null, prompt: null, paused: false }),

  setRespawnPoint: (respawnPoint) => set({ respawnPoint }),

  requestRespawn: () =>
    set((s) => ({ respawnToken: s.respawnToken + 1, falls: s.falls + 1 })),

  setPaused: (paused) => set({ paused }),

  setPrompt: (prompt) => set({ prompt }),

  noteCollected: (id) =>
    set((s) =>
      s.sessionCollected.includes(id) ? s : { sessionCollected: [...s.sessionCollected, id] },
    ),
}));

/** Verstreken speeltijd in seconden. */
export function sessionSeconds(startedAt: number): number {
  return startedAt === 0 ? 0 : Math.round((Date.now() - startedAt) / 1000);
}
