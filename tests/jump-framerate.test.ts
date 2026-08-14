import { describe, expect, it } from 'vitest';
import { CollisionWorld } from '@/game/physics/collisionWorld';
import { createPlayerState, stepPlayer, type PlayerInput } from '@/game/physics/characterController';
import { CYPRUS_WORLD } from '@/worlds';
import type { WorldDefinition } from '@/data/types';

/*
 * Regressietest voor: "springen doet niets op een 120Hz-scherm".
 *
 * De grondvoeler (stap 6 in stepPlayer) keek vroeger ook terwijl de speler
 * omhoog bewoog. Bij een korte frame (120 of 144 Hz) zit je na de
 * sprongimpuls nog binnen het voelerbereik van 0,12, waardoor je meteen
 * weer aan de grond werd geplakt en de sprong dus nooit begon.
 */

const IDLE: PlayerInput = { moveX: 0, moveZ: 0, jumpPressed: false, jumpHeld: false };
const HOLD: PlayerInput = { moveX: 0, moveZ: 0, jumpPressed: false, jumpHeld: true };
const JUMP: PlayerInput = { moveX: 0, moveZ: 0, jumpPressed: true, jumpHeld: true };

/** Vlakke testwereld: alleen een vloer, zodat enkel de sprong gemeten wordt. */
function flatWorld(): WorldDefinition {
  return {
    ...CYPRUS_WORLD,
    id: 'cyprus',
    spawn: [0, 2, 0],
    killY: -10,
    ground: { color: '#ffffff', size: [40, 40], y: 0 },
    props: [],
    collectibles: [],
    checkpoints: [],
    gates: [],
    screens: [],
    npcs: [],
    route: [],
    platforms: [],
  };
}

/** Hoogste punt van één sprong, gemeten vanaf de grond, bij framestap `dt`. */
function jumpHeight(dt: number): number {
  const world = flatWorld();
  const collision = new CollisionWorld(world);
  const state = createPlayerState(world.spawn);

  // Eerst laten landen.
  for (let i = 0; i < Math.ceil(1 / dt); i += 1) stepPlayer(state, IDLE, collision, dt, world.killY);
  const groundY = state.y;

  stepPlayer(state, JUMP, collision, dt, world.killY);
  let peak = state.y;
  for (let i = 0; i < Math.ceil(1.5 / dt); i += 1) {
    stepPlayer(state, HOLD, collision, dt, world.killY);
    peak = Math.max(peak, state.y);
  }
  return peak - groundY;
}

describe('springen blijft werken bij elke beeldsnelheid', () => {
  for (const hz of [30, 60, 90, 120, 144, 240]) {
    it(`${hz} Hz`, () => {
      expect(jumpHeight(1 / hz)).toBeGreaterThan(1.5);
    });
  }
});
