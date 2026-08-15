import type { CollisionWorld, SolidBody } from '@/game/physics/collisionWorld';
import { rotatePointY } from '@/game/physics/aabb';
import { clamp } from '@/utils/math';

/**
 * Kinematische speler-controller.
 *
 * Ontwerpkeuzes voor een eerlijk speelgevoel:
 *  - Coyote time: je mag nog kort na de rand springen.
 *  - Jump buffer: je mag net vóór de landing al op springen drukken.
 *  - Ruime, iets smallere hitbox dan het model, zodat je niet vastloopt
 *    op randjes die er niet uitzien alsof ze in de weg staan.
 *  - Bewegende platformen dragen de speler mee (ook draaiende).
 */

export const PLAYER_HALF_WIDTH = 0.34;
export const PLAYER_HALF_HEIGHT = 0.8;
export const PLAYER_HEIGHT = PLAYER_HALF_HEIGHT * 2;

export const GRAVITY = -26;
export const JUMP_SPEED = 11;
export const MOVE_SPEED = 6.5;
export const GROUND_ACCEL = 55;
export const AIR_ACCEL = 26;
export const TERMINAL_VELOCITY = -34;
export const COYOTE_TIME = 0.14;
export const JUMP_BUFFER_TIME = 0.16;
/** Kleine marge zodat "op iets staan" niet als muur telt. */
const SKIN = 0.04;
/**
 * Randjes tot deze hoogte stap je automatisch op.
 * Zonder dit blijf je haken achter elk drempeltje van een paar
 * centimeter - precies het soort "vastlopen" dat een obby onprettig maakt.
 */
export const STEP_HEIGHT = 0.42;
/** Klimsnelheid aan een ladder. Rustig, zodat mikken makkelijk blijft. */
export const CLIMB_SPEED = 4.5;
/** Hoe snel je zakt als je aan de ladder hangt zonder te klimmen. */
export const CLIMB_SLIDE = -1.8;

export interface PlayerPhysicsState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  grounded: boolean;
  standingOn: string | null;
  coyote: number;
  jumpBuffer: number;
  /** Kijkrichting van het model in radialen. */
  facing: number;
  /**
   * Komt de huidige opwaartse beweging van een eigen sprong?
   * Alleen dan mag loslaten van de knop de sprong korter maken - een
   * springpad hoort altijd zijn volle hoogte te geven.
   */
  variableJump: boolean;
  /** Wordt op true gezet als de speler in een hazard viel of onder killY kwam. */
  needsRespawn: boolean;
}

export interface PlayerInput {
  /** Genormaliseerde bewegingsrichting in wereldruimte (-1..1). */
  moveX: number;
  moveZ: number;
  jumpPressed: boolean;
  jumpHeld: boolean;
  /**
   * Shift lock: als dit gezet is, kijkt de speler altijd deze kant op in
   * plaats van de kant waar hij heen loopt. Zo kun je zijwaarts lopen
   * zonder dat het model meedraait - veel preciezer op een smalle balk.
   */
  lockFacing?: number;
}

export interface StepEvents {
  landed: boolean;
  jumped: boolean;
  bounced: boolean;
  fell: boolean;
}

export function createPlayerState(spawn: readonly [number, number, number]): PlayerPhysicsState {
  return {
    x: spawn[0],
    y: spawn[1],
    z: spawn[2],
    vx: 0,
    vy: 0,
    vz: 0,
    grounded: false,
    standingOn: null,
    coyote: 0,
    jumpBuffer: 0,
    facing: 0,
    variableJump: false,
    needsRespawn: false,
  };
}

/** Overlappen speler en blok verticaal (met marge)? */
function overlapsVertically(state: PlayerPhysicsState, body: SolidBody): boolean {
  const playerBottom = state.y - PLAYER_HALF_HEIGHT;
  const playerTop = state.y + PLAYER_HALF_HEIGHT;
  return playerBottom < body.cy + body.hy - SKIN && playerTop > body.cy - body.hy + SKIN;
}

/**
 * Eén simulatiestap. `dt` wordt door de aanroeper begrensd (max 1/30 s)
 * zodat de speler bij een haperende frame nooit door een blok schiet.
 */
export function stepPlayer(
  state: PlayerPhysicsState,
  input: PlayerInput,
  world: CollisionWorld,
  dt: number,
  killY: number,
): StepEvents {
  const events: StepEvents = { landed: false, jumped: false, bounced: false, fell: false };
  const wasGrounded = state.grounded;

  /* --- 1. Meebewegen met het platform waarop je staat --------------- */
  if (state.standingOn) {
    const body = world.getBody(state.standingOn);
    if (body && body.active) {
      state.x += body.dx;
      state.y += body.dy;
      state.z += body.dz;
      if (body.dyaw !== 0) {
        const [nx, nz] = rotatePointY(state.x, state.z, body.cx, body.cz, body.dyaw);
        state.x = nx;
        state.z = nz;
        state.facing += body.dyaw;
      }
    }
  }

  /* --- 2. Horizontale snelheid ------------------------------------- */
  const targetVx = input.moveX * MOVE_SPEED;
  const targetVz = input.moveZ * MOVE_SPEED;
  const accel = state.grounded ? GROUND_ACCEL : AIR_ACCEL;
  state.vx = approach(state.vx, targetVx, accel * dt);
  state.vz = approach(state.vz, targetVz, accel * dt);

  if (input.lockFacing !== undefined) {
    state.facing = input.lockFacing;
  } else if (Math.abs(input.moveX) > 0.05 || Math.abs(input.moveZ) > 0.05) {
    state.facing = Math.atan2(input.moveX, input.moveZ);
  }

  /* --- 3. Zwaartekracht, springen en klimmen ------------------------ */
  state.coyote = state.grounded ? COYOTE_TIME : Math.max(0, state.coyote - dt);
  state.jumpBuffer = input.jumpPressed ? JUMP_BUFFER_TIME : Math.max(0, state.jumpBuffer - dt);

  const onLadder = touchingLadder(state, world);

  if (onLadder) {
    // Aan de ladder telt zwaartekracht niet. Springknop ingedrukt = klimmen,
    // loslaten = rustig zakken. Dat is met één knop te doen, ook op een
    // tablet waar je geen extra toets hebt.
    state.vy = input.jumpHeld ? CLIMB_SPEED : CLIMB_SLIDE;
    state.variableJump = false;
    state.jumpBuffer = 0;
  } else {
    if (state.jumpBuffer > 0 && state.coyote > 0) {
      state.vy = JUMP_SPEED;
      state.jumpBuffer = 0;
      state.coyote = 0;
      state.grounded = false;
      state.standingOn = null;
      state.variableJump = true;
      events.jumped = true;
    }

    // Kortere sprong wanneer je de knop loslaat: geeft fijne controle.
    // Geldt niet voor springpads, die geven altijd hun volle hoogte.
    if (state.vy > 0 && state.variableJump && !input.jumpHeld) {
      // 1,5x in plaats van meer: ook een kort tikje op de knop moet je nog
      // over een gewoon randje heen brengen.
      state.vy += GRAVITY * 1.5 * dt;
    } else {
      state.vy += GRAVITY * dt;
    }
    state.vy = Math.max(state.vy, TERMINAL_VELOCITY);
  }

  /* --- 4. Verticale beweging + botsing ------------------------------ */
  // De vorige voetenhoogte onthouden: alleen wie van BOVEN komt, landt
  // bovenop een blok. Zonder deze controle zou je vanuit een hoge muur
  // ineens bovenop die muur "ploppen".
  const previousBottom = state.y - PLAYER_HALF_HEIGHT;
  const previousTop = state.y + PLAYER_HALF_HEIGHT;
  state.y += state.vy * dt;
  state.grounded = false;
  const previousSupport = state.standingOn;
  state.standingOn = null;

  for (const body of world.bodies) {
    if (!body.active || body.kind === 'ladder') continue;
    if (!overlapsHorizontally(state, body, world)) continue;

    const bodyTop = body.cy + body.hy;
    const bodyBottom = body.cy - body.hy;
    const playerBottom = state.y - PLAYER_HALF_HEIGHT;
    const playerTop = state.y + PLAYER_HALF_HEIGHT;

    /*
     * "Swept" test: we kijken of de speler dit frame DOOR het boven- of
     * ondervlak heen is gegaan. Dat doet twee dingen tegelijk:
     *  - je landt alleen bovenop een blok als je van boven kwam (je ploft
     *    dus niet ineens bovenop een muur waar je tegenaan loopt);
     *  - je kunt ook bij een grote stap niet door een dun platform heen
     *    schieten.
     * De marge van 0,35 zorgt dat een omhooggaande lift je toch oppakt.
     */
    const crossedTop =
      state.vy <= 0 && previousBottom >= bodyTop - 0.35 && playerBottom < bodyTop;
    const crossedBottom =
      state.vy > 0 && previousTop <= bodyBottom + 0.35 && playerTop > bodyBottom;

    if (crossedTop) {
      landOn(state, body, world, events, wasGrounded);
    } else if (crossedBottom) {
      // Hoofd tegen de onderkant.
      state.y = bodyBottom - PLAYER_HALF_HEIGHT;
      state.vy = 0;
    }
  }

  /* --- 5. Horizontale beweging + botsing ---------------------------- */
  state.x += state.vx * dt;
  state.z += state.vz * dt;
  resolveHorizontal(state, world);

  /* --- 6. Grondcontrole met kleine voeler --------------------------- */
  if (!state.grounded && state.vy <= 0) {
    const probe = groundProbe(state, world);
    if (probe) {
      // Dezelfde afhandeling als bij een "echte" landing, zodat een
      // springpad ook hier gewoon lanceert.
      landOn(state, probe, world, events, wasGrounded);
    } else if (previousSupport !== null && state.vy <= 0) {
      // Net van een platform gestapt: coyote time blijft geldig.
      state.coyote = Math.max(state.coyote, COYOTE_TIME * 0.5);
    }
  }

  /* --- 7. In het water/de leegte gevallen --------------------------- */
  if (state.y < killY) {
    state.needsRespawn = true;
    events.fell = true;
  }

  return events;
}

/**
 * Zet de speler bovenop een blok neer en voert het effect van dat blok
 * uit: een springpad lanceert, een hazard laat je respawnen, de rest
 * draagt je gewoon.
 */
function landOn(
  state: PlayerPhysicsState,
  body: SolidBody,
  world: CollisionWorld,
  events: StepEvents,
  wasGrounded: boolean,
): void {
  state.y = body.cy + body.hy + PLAYER_HALF_HEIGHT;

  if (body.kind === 'hazard') {
    state.needsRespawn = true;
    events.fell = true;
    return;
  }
  if (body.bounce > 0) {
    state.vy = body.bounce;
    state.grounded = false;
    state.standingOn = null;
    state.variableJump = false;
    events.bounced = true;
    return;
  }

  state.vy = 0;
  state.grounded = true;
  state.standingOn = body.id;
  state.variableJump = false;
  world.touch(body);
  if (!wasGrounded) events.landed = true;
}

function approach(current: number, target: number, maxDelta: number): number {
  const diff = target - current;
  if (Math.abs(diff) <= maxDelta) return target;
  return current + Math.sign(diff) * maxDelta;
}

/** Hangt de speler op dit moment aan een ladder? */
function touchingLadder(state: PlayerPhysicsState, world: CollisionWorld): boolean {
  for (const body of world.bodies) {
    if (!body.active || body.kind !== 'ladder') continue;
    if (!overlapsVertically(state, body)) continue;
    if (overlapsHorizontally(state, body, world)) return true;
  }
  return false;
}

/** Overlapt de speler het blok in het horizontale vlak (rekening houdend met yaw)? */
function overlapsHorizontally(
  state: PlayerPhysicsState,
  body: SolidBody,
  world: CollisionWorld,
): boolean {
  const [lx, lz] = world.toLocal(body, state.x, state.z);
  return (
    Math.abs(lx - body.cx) < body.hx + PLAYER_HALF_WIDTH &&
    Math.abs(lz - body.cz) < body.hz + PLAYER_HALF_WIDTH
  );
}

/**
 * Duwt de speler uit blokken langs de as met de kleinste overlap.
 * Twee iteraties zodat hoeken netjes opgelost worden.
 */
function resolveHorizontal(state: PlayerPhysicsState, world: CollisionWorld): void {
  for (let iteration = 0; iteration < 2; iteration += 1) {
    let moved = false;

    for (const body of world.bodies) {
      if (!body.active || body.kind === 'ladder') continue;
      if (!overlapsVertically(state, body)) continue;

      const [lx, lz] = world.toLocal(body, state.x, state.z);
      const dx = lx - body.cx;
      const dz = lz - body.cz;
      const overlapX = body.hx + PLAYER_HALF_WIDTH - Math.abs(dx);
      const overlapZ = body.hz + PLAYER_HALF_WIDTH - Math.abs(dz);
      if (overlapX <= 0 || overlapZ <= 0) continue;

      // Automatisch een laag randje op stappen in plaats van erop vastlopen.
      const bodyTop = body.cy + body.hy;
      const feet = state.y - PLAYER_HALF_HEIGHT;
      const step = bodyTop - feet;
      if (
        state.vy <= 0 &&
        step > 0 &&
        step <= STEP_HEIGHT &&
        hasHeadroom(state, world, bodyTop)
      ) {
        state.y = bodyTop + PLAYER_HALF_HEIGHT;
        state.vy = 0;
        state.grounded = true;
        state.standingOn = body.id;
        world.touch(body);
        moved = true;
        continue;
      }

      let nlx = lx;
      let nlz = lz;
      if (overlapX < overlapZ) {
        nlx = lx + Math.sign(dx || 1) * overlapX;
      } else {
        nlz = lz + Math.sign(dz || 1) * overlapZ;
      }

      const [wx, wz] = world.toWorld(body, nlx, nlz);
      const pushX = wx - state.x;
      const pushZ = wz - state.z;
      state.x = wx;
      state.z = wz;
      moved = true;

      // Snelheid richting de muur wegnemen zodat je er niet tegenaan blijft duwen.
      const len = Math.hypot(pushX, pushZ);
      if (len > 1e-6) {
        const nx = pushX / len;
        const nz = pushZ / len;
        const into = state.vx * nx + state.vz * nz;
        if (into < 0) {
          state.vx -= into * nx;
          state.vz -= into * nz;
        }
      }
    }

    if (!moved) break;
  }
}

/** Past de speler nog wel op dit randje, of zit er iets boven zijn hoofd? */
function hasHeadroom(state: PlayerPhysicsState, world: CollisionWorld, newFeetY: number): boolean {
  const newCenterY = newFeetY + PLAYER_HALF_HEIGHT;
  for (const body of world.bodies) {
    if (!body.active || body.kind === 'ladder') continue;
    const bodyBottom = body.cy - body.hy;
    const bodyTop = body.cy + body.hy;
    // Het blok waar we op willen stappen zelf overslaan.
    if (Math.abs(bodyTop - newFeetY) < 0.001) continue;
    if (bodyBottom >= newCenterY + PLAYER_HALF_HEIGHT) continue;
    if (bodyTop <= newFeetY + 0.02) continue;
    const [lx, lz] = world.toLocal(body, state.x, state.z);
    if (
      Math.abs(lx - body.cx) < body.hx + PLAYER_HALF_WIDTH &&
      Math.abs(lz - body.cz) < body.hz + PLAYER_HALF_WIDTH
    ) {
      return false;
    }
  }
  return true;
}

/** Zoekt een blok vlak onder de voeten (voorkomt "zweven" op randen en trappen). */
function groundProbe(state: PlayerPhysicsState, world: CollisionWorld): SolidBody | null {
  const feet = state.y - PLAYER_HALF_HEIGHT;
  let best: SolidBody | null = null;
  let bestTop = -Infinity;

  for (const body of world.bodies) {
    if (!body.active || body.kind === 'hazard' || body.kind === 'ladder') continue;
    const top = body.cy + body.hy;
    if (top > feet + 0.02 || top < feet - 0.12) continue;
    if (!overlapsHorizontally(state, body, world)) continue;
    if (top > bestTop) {
      bestTop = top;
      best = body;
    }
  }
  return best;
}

/** Zet de speler terug op een respawnpunt. */
export function respawnPlayer(
  state: PlayerPhysicsState,
  point: readonly [number, number, number],
): void {
  state.x = point[0];
  state.y = point[1];
  state.z = point[2];
  state.vx = 0;
  state.vy = 0;
  state.vz = 0;
  state.grounded = false;
  state.standingOn = null;
  state.coyote = 0;
  state.jumpBuffer = 0;
  state.variableJump = false;
  state.needsRespawn = false;
}

/** Maximale sprongafstanden - gebruikt door de leveltest. */
export const JUMP_LIMITS = {
  /** Hoogste hoogteverschil dat je nog kunt overbruggen. */
  maxHeight: (JUMP_SPEED * JUMP_SPEED) / (2 * -GRAVITY),
  /** Horizontale afstand bij een sprong van gelijke hoogte. */
  maxDistance: ((2 * JUMP_SPEED) / -GRAVITY) * MOVE_SPEED,
} as const;

export function clampDelta(dt: number): number {
  return clamp(dt, 0, 1 / 30);
}
