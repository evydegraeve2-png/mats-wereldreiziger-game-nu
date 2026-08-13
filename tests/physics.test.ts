import { describe, expect, it } from 'vitest';
import { CollisionWorld } from '@/game/physics/collisionWorld';
import {
  GRAVITY,
  JUMP_SPEED,
  PLAYER_HALF_HEIGHT,
  clampDelta,
  createPlayerState,
  respawnPlayer,
  stepPlayer,
  type PlayerInput,
} from '@/game/physics/characterController';
import { CYPRUS_WORLD } from '@/worlds';
import type { WorldDefinition } from '@/data/types';

const IDLE: PlayerInput = { moveX: 0, moveZ: 0, jumpPressed: false, jumpHeld: false };
const DT = 1 / 60;

/** Minimale testwereld: één vloer, één bewegend platform, één springpad. */
function testWorld(overrides: Partial<WorldDefinition> = {}): WorldDefinition {
  return {
    ...CYPRUS_WORLD,
    id: 'cyprus',
    spawn: [0, 2, 0],
    killY: -10,
    ground: { color: '#fff', size: [40, 40], y: 0 },
    props: [],
    collectibles: [],
    checkpoints: [],
    gates: [],
    screens: [],
    npcs: [],
    route: [],
    platforms: [
      {
        id: 'block',
        kind: 'static',
        position: [6, 1, 0],
        size: [4, 2, 4],
        color: '#fff',
      },
      {
        id: 'mover',
        kind: 'moving',
        position: [-6, 1, 0],
        size: [4, 1, 4],
        color: '#fff',
        moving: { to: [-6, 1, 8], duration: 4 },
      },
      {
        id: 'pad',
        kind: 'bouncy',
        position: [0, 0.3, 10],
        size: [3, 0.6, 3],
        color: '#fff',
        bouncy: { power: 15 },
      },
      {
        id: 'tile',
        kind: 'vanishing',
        position: [0, 0.3, -10],
        size: [3, 0.6, 3],
        color: '#fff',
        vanishing: { delay: 0.5, respawn: 1 },
      },
    ],
    ...overrides,
  };
}

/** Simuleert n frames. */
function simulate(
  world: WorldDefinition,
  state: ReturnType<typeof createPlayerState>,
  collision: CollisionWorld,
  frames: number,
  input: PlayerInput = IDLE,
) {
  let events = { landed: false, jumped: false, bounced: false, fell: false };
  for (let i = 0; i < frames; i += 1) {
    collision.update(DT);
    const result = stepPlayer(state, input, collision, DT, world.killY);
    events = {
      landed: events.landed || result.landed,
      jumped: events.jumped || result.jumped,
      bounced: events.bounced || result.bounced,
      fell: events.fell || result.fell,
    };
    if (state.needsRespawn) break;
  }
  return events;
}

describe('zwaartekracht en landen', () => {
  it('valt naar beneden en blijft op de grond staan', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 6, 0]);

    simulate(world, state, collision, 120);

    expect(state.grounded).toBe(true);
    // Voeten precies op de grond (y = 0).
    expect(state.y).toBeCloseTo(PLAYER_HALF_HEIGHT, 3);
    expect(state.vy).toBe(0);
  });

  it('valt niet door de vloer bij een enorme framesprong', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 30, 0]);

    // clampDelta begrenst grote sprongen; zonder die begrenzing zou je
    // door dunne platformen heen kunnen tunnelen.
    expect(clampDelta(5)).toBeLessThanOrEqual(1 / 30);

    for (let i = 0; i < 400; i += 1) {
      collision.update(clampDelta(0.5));
      stepPlayer(state, IDLE, collision, clampDelta(0.5), world.killY);
    }
    expect(state.y).toBeGreaterThan(0);
    expect(state.grounded).toBe(true);
  });
});

describe('springen', () => {
  it('springt en komt weer terug op de grond', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 1, 0]);
    simulate(world, state, collision, 40);

    const jump = stepPlayer(
      state,
      { ...IDLE, jumpPressed: true, jumpHeld: true },
      collision,
      DT,
      world.killY,
    );
    expect(jump.jumped).toBe(true);
    expect(state.vy).toBeGreaterThan(0);

    let peak = state.y;
    for (let i = 0; i < 120; i += 1) {
      collision.update(DT);
      stepPlayer(state, { ...IDLE, jumpHeld: true }, collision, DT, world.killY);
      peak = Math.max(peak, state.y);
      if (state.grounded && i > 10) break;
    }

    const theoreticalHeight = (JUMP_SPEED * JUMP_SPEED) / (2 * -GRAVITY);
    expect(peak - PLAYER_HALF_HEIGHT).toBeGreaterThan(theoreticalHeight * 0.8);
    expect(state.grounded).toBe(true);
  });

  it('springt niet nogmaals in de lucht (geen dubbelsprong)', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 1, 0]);
    simulate(world, state, collision, 40);

    stepPlayer(state, { ...IDLE, jumpPressed: true, jumpHeld: true }, collision, DT, world.killY);
    // Tot ver voorbij de coyote time doorspringen.
    for (let i = 0; i < 20; i += 1) {
      collision.update(DT);
      stepPlayer(state, { ...IDLE, jumpHeld: true }, collision, DT, world.killY);
    }
    const heightBefore = state.y;
    const second = stepPlayer(
      state,
      { ...IDLE, jumpPressed: true, jumpHeld: true },
      collision,
      DT,
      world.killY,
    );
    expect(second.jumped).toBe(false);
    expect(state.y).toBeLessThan(heightBefore + 0.3);
  });

  it('springt hoger vanaf een springpad', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 4, 10]);

    let bounced = false;
    let peak = state.y;
    let velocityAtBounce = 0;
    for (let i = 0; i < 200; i += 1) {
      collision.update(DT);
      const events = stepPlayer(state, IDLE, collision, DT, world.killY);
      if (events.bounced) {
        bounced = true;
        velocityAtBounce = state.vy;
      }
      if (bounced) peak = Math.max(peak, state.y);
    }

    expect(bounced).toBe(true);
    expect(velocityAtBounce).toBeGreaterThan(JUMP_SPEED);
    // Het springpad brengt je hoger dan een gewone sprong.
    const normalJumpHeight = (JUMP_SPEED * JUMP_SPEED) / (2 * -GRAVITY);
    expect(peak - 0.6 - PLAYER_HALF_HEIGHT).toBeGreaterThan(normalJumpHeight);
  });
});

describe('muren en platformen', () => {
  it('loopt niet door een blok heen', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 1, 0]);
    simulate(world, state, collision, 30);

    // Stevig naar rechts lopen richting het blok op x = 6 (breedte 4).
    simulate(world, state, collision, 180, { ...IDLE, moveX: 1, moveZ: 0 });

    // Blok loopt van x = 4 tot 8; de speler moet ervoor blijven of erop staan.
    if (state.grounded && state.standingOn === 'block') {
      expect(state.y).toBeCloseTo(2 + PLAYER_HALF_HEIGHT, 1);
    } else {
      expect(state.x).toBeLessThan(4);
    }
  });

  it('wordt meegedragen door een bewegend platform', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    // Precies boven het bewegende platform starten.
    const state = createPlayerState([-6, 3, 0]);

    simulate(world, state, collision, 45);
    expect(state.standingOn).toBe('mover');

    const startZ = state.z;
    simulate(world, state, collision, 90);

    expect(state.standingOn).toBe('mover');
    // Het platform beweegt van z = 0 naar z = 8: de speler schuift mee.
    expect(Math.abs(state.z - startZ)).toBeGreaterThan(0.5);
  });

  it('laat een verdwijnende tegel verdwijnen en weer terugkomen', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const tile = collision.getBody('tile')!;
    const state = createPlayerState([0, 3, -10]);

    simulate(world, state, collision, 45);
    expect(state.standingOn).toBe('tile');
    expect(tile.vanishState).toBe('fading');

    // Na de vertraging verdwijnt hij.
    for (let i = 0; i < 40; i += 1) collision.update(DT);
    expect(tile.active).toBe(false);

    // En na de respawn-tijd komt hij terug.
    for (let i = 0; i < 80; i += 1) collision.update(DT);
    expect(tile.active).toBe(true);
    expect(tile.vanishState).toBe('solid');
  });

  it('zet verdwijnende tegels terug bij een respawn', () => {
    const world = testWorld();
    const collision = new CollisionWorld(world);
    const tile = collision.getBody('tile')!;
    tile.vanishState = 'gone';
    tile.active = false;

    collision.resetVanishing();

    expect(tile.active).toBe(true);
    expect(tile.vanishState).toBe('solid');
  });
});

describe('poorten blokkeren', () => {
  it('een gesloten poort houdt de speler tegen, een open poort niet', () => {
    const world = testWorld({
      gates: [
        {
          id: 'gate-test',
          position: [0, 0, 5],
          label: 'Testpoort',
          requirement: { type: 'collect', kind: 'star', amount: 5 },
        },
      ],
    });
    const collision = new CollisionWorld(world);
    const state = createPlayerState([0, 1, 0]);
    simulate(world, state, collision, 30);

    collision.setGateOpen('gate-test', false);
    simulate(world, state, collision, 180, { ...IDLE, moveZ: 1 });
    expect(state.z, 'gesloten poort moet blokkeren').toBeLessThan(5);

    collision.setGateOpen('gate-test', true);
    simulate(world, state, collision, 180, { ...IDLE, moveZ: 1 });
    expect(state.z, 'open poort moet doorlaten').toBeGreaterThan(5);
  });
});

describe('vallen en respawnen', () => {
  it('meldt een val onder de dodelijke grens', () => {
    const world = testWorld({ ground: { color: '#fff', size: [2, 2], y: 0 } });
    const collision = new CollisionWorld(world);
    const state = createPlayerState([20, 4, 20]); // ver buiten de kleine vloer

    const events = simulate(world, state, collision, 300);
    expect(events.fell).toBe(true);
    expect(state.needsRespawn).toBe(true);
  });

  it('zet de speler terug op het respawnpunt', () => {
    const state = createPlayerState([10, 20, 10]);
    state.vy = -30;
    state.needsRespawn = true;

    respawnPlayer(state, [1, 2, 3]);

    expect([state.x, state.y, state.z]).toEqual([1, 2, 3]);
    expect(state.vy).toBe(0);
    expect(state.needsRespawn).toBe(false);
  });
});
