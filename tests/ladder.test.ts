import { describe, expect, it } from 'vitest';
import { CollisionWorld } from '@/game/physics/collisionWorld';
import { createPlayerState, stepPlayer } from '@/game/physics/characterController';
import { CYPRUS_WORLD } from '@/worlds';

const DT = 1 / 60;

function ladderOf(worldId = 'cy-ladder-1') {
  const def = CYPRUS_WORLD.platforms.find((p) => p.id === worldId);
  if (!def) throw new Error(`ladder ${worldId} niet gevonden`);
  return def;
}

/** Zet de speler midden in de ladder en simuleer een paar seconden. */
function climbFor(seconds: number, jumpHeld: boolean) {
  const collision = new CollisionWorld(CYPRUS_WORLD);
  const def = ladderOf();
  const state = createPlayerState([
    def.position[0],
    def.position[1] - def.size[1] / 2 + 1,
    def.position[2],
  ]);
  const startY = state.y;

  const steps = Math.round(seconds / DT);
  for (let i = 0; i < steps; i += 1) {
    collision.update(DT);
    stepPlayer(
      state,
      { moveX: 0, moveZ: 0, jumpPressed: false, jumpHeld },
      collision,
      DT,
      CYPRUS_WORLD.killY,
    );
  }
  return { state, startY };
}

describe('ladders', () => {
  it('staan in de wereld en zijn van het soort ladder', () => {
    const ladders = CYPRUS_WORLD.platforms.filter((p) => p.kind === 'ladder');
    expect(ladders.length).toBeGreaterThan(0);
    for (const l of ladders) {
      expect(l.size[1], `${l.id} moet hoog genoeg zijn om te klimmen`).toBeGreaterThan(2);
    }
  });

  it('met de springknop ingedrukt klim je omhoog', () => {
    const { state, startY } = climbFor(1, true);
    expect(state.y).toBeGreaterThan(startY + 2);
  });

  it('zonder knop zak je langzaam in plaats van te vallen', () => {
    const { state, startY } = climbFor(0.5, false);
    // Zakken mag, maar veel trager dan vrije val (die zou ruim 3 zijn).
    const gezakt = startY - state.y;
    expect(gezakt).toBeGreaterThan(0);
    expect(gezakt).toBeLessThan(1.5);
  });

  it('je valt niet door de ladder heen naar beneden', () => {
    const { state } = climbFor(2, false);
    expect(state.needsRespawn).toBe(false);
  });

  it('een ladder blokkeert je niet: je kunt er dwars doorheen lopen', () => {
    const collision = new CollisionWorld(CYPRUS_WORLD);
    const def = ladderOf();
    // Start vlak vóór de ladder en loop er in de z-richting doorheen.
    const state = createPlayerState([
      def.position[0],
      def.position[1],
      def.position[2] - 2,
    ]);
    for (let i = 0; i < 120; i += 1) {
      collision.update(DT);
      stepPlayer(
        state,
        { moveX: 0, moveZ: 1, jumpPressed: false, jumpHeld: true },
        collision,
        DT,
        CYPRUS_WORLD.killY,
      );
    }
    expect(state.z).toBeGreaterThan(def.position[2]);
  });
});
