import type { CountryId, WorldDefinition } from '@/data/types';
import { CYPRUS_WORLD } from '@/worlds/cyprus';
import { BELGIUM_WORLD } from '@/worlds/belgium';
import { EGYPT_WORLD } from '@/worlds/egypt';
import { CROATIA_WORLD } from '@/worlds/croatia';
import { TURKEY_WORLD } from '@/worlds/turkey';
import { FRANCE_WORLD } from '@/worlds/france';
import { GERMANY_WORLD } from '@/worlds/germany';
import { ENGLAND_WORLD } from '@/worlds/england';

/**
 * Register van alle speelbare werelden.
 *
 * Een land toevoegen:
 *  1. Maak src/worlds/<land>/index.ts met een WorldDefinition
 *  2. Voeg het land-id toe aan `CountryId` in src/data/types.ts
 *  3. Importeer en voeg toe aan WORLDS hieronder
 *  4. Zet `unlockedBy` op het vorige land
 * Zie CONTENT-GUIDE.md.
 */
export const WORLDS: readonly WorldDefinition[] = [
  CYPRUS_WORLD,
  BELGIUM_WORLD,
  EGYPT_WORLD,
  CROATIA_WORLD,
  TURKEY_WORLD,
  FRANCE_WORLD,
  GERMANY_WORLD,
  ENGLAND_WORLD,
].sort((a, b) => a.order - b.order);

export const WORLD_IDS: readonly CountryId[] = WORLDS.map((w) => w.id);

const WORLD_BY_ID = new Map<CountryId, WorldDefinition>(WORLDS.map((w) => [w.id, w]));

export function getWorld(id: CountryId): WorldDefinition | undefined {
  return WORLD_BY_ID.get(id);
}

/** Het eerste land is altijd direct beschikbaar. */
export const FIRST_WORLD_ID: CountryId = WORLDS[0]?.id ?? 'cyprus';

export {
  CYPRUS_WORLD,
  BELGIUM_WORLD,
  EGYPT_WORLD,
  CROATIA_WORLD,
  TURKEY_WORLD,
  FRANCE_WORLD,
  GERMANY_WORLD,
  ENGLAND_WORLD,
};
