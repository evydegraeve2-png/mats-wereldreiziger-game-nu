import { describe, expect, it } from 'vitest';
import type { Vec3, WorldDefinition } from '@/data/types';
import { WORLDS } from '@/worlds';
import { CollisionWorld } from '@/game/physics/collisionWorld';
import {
  PLAYER_HALF_HEIGHT,
  createPlayerState,
  respawnPlayer,
  stepPlayer,
  type PlayerInput,
} from '@/game/physics/characterController';

/**
 * AUTOPILOT-TEST
 * ==============
 * Deze test speelt elke wereld daadwerkelijk uit met dezelfde physics als
 * het echte spel. Een eenvoudige "robotspeler" loopt de route af:
 *
 *   - loopt naar het volgende doel;
 *   - wacht netjes aan de rand als er een gat is (bv. tot een bewegend
 *     platform in de buurt is);
 *   - springt als het doel hoger ligt of als er een gat overbrugd moet
 *     worden;
 *   - begint opnieuw bij het startpunt als hij toch valt.
 *
 * Slaagt deze test, dan is de wereld echt uitspeelbaar - niet alleen op
 * papier. Faalt hij, dan is er een sprong die niet te maken is.
 */

const DT = 1 / 60;
/** Ruim genoeg voor meerdere pogingen per wereld. */
const MAX_SECONDS = 400;

type Goal =
  | { kind: 'point'; position: Vec3 }
  | { kind: 'platform'; id: string };

function buildGoals(world: WorldDefinition): Goal[] {
  const goals: Goal[] = [];
  for (const id of world.route) {
    for (const point of world.routeWaypoints?.[id] ?? []) {
      goals.push({ kind: 'point', position: point });
    }
    goals.push({ kind: 'platform', id });
  }
  return goals;
}

/**
 * Staat er iets om op te staan rond (x, z)?
 * `maxRise` bepaalt hoeveel hoger dat mag liggen: voor de stap vlak voor
 * je voeten is dat bijna niets, voor een landingsplek na een sprong mag
 * het tot sprongehoogte zijn.
 */
function hasSupportAt(
  collision: CollisionWorld,
  x: number,
  z: number,
  feetY: number,
  maxRise = 0.4,
): boolean {
  for (const body of collision.bodies) {
    if (!body.active || body.kind === 'hazard') continue;
    const bodyTop = body.cy + body.hy;
    if (bodyTop > feetY + maxRise || bodyTop < feetY - 2.6) continue;
    if (Math.abs(x - body.cx) < body.hx && Math.abs(z - body.cz) < body.hz) return true;
  }
  return false;
}

/**
 * Staat er een randje of muurtje vlak voor je? Geeft de hoogte van de
 * bovenkant terug, zodat de autopilot kan besluiten erop te springen.
 */
function obstacleAhead(
  collision: CollisionWorld,
  x: number,
  z: number,
  feetY: number,
): number | null {
  let highest: number | null = null;
  for (const body of collision.bodies) {
    if (!body.active) continue;
    const bodyTop = body.cy + body.hy;
    const bodyBottom = body.cy - body.hy;
    if (bodyTop <= feetY + 0.25) continue; // gewoon een stapje omhoog
    if (bodyBottom > feetY + 1.6) continue; // hangt boven je hoofd
    if (Math.abs(x - body.cx) < body.hx + 0.4 && Math.abs(z - body.cz) < body.hz + 0.4) {
      if (highest === null || bodyTop > highest) highest = bodyTop;
    }
  }
  return highest;
}

function clampBetween(value: number, a: number, b: number): number {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  return Math.min(hi, Math.max(lo, value));
}

interface RunResult {
  finished: boolean;
  reachedGoals: number;
  totalGoals: number;
  seconds: number;
  attempts: number;
  stuckAt: string;
}

function playWorld(world: WorldDefinition): RunResult {
  const collision = new CollisionWorld(world);
  // De autopilot test de sprongen, niet de poortvoorwaarden.
  for (const gate of world.gates) collision.setGateOpen(gate.id, true);

  const state = createPlayerState(world.spawn);
  const goals = buildGoals(world);

  let goalIndex = 0;
  let bestGoalIndex = 0;
  let attempts = 1;
  let elapsed = 0;
  let jumpHeldFrames = 0;

  while (elapsed < MAX_SECONDS && goalIndex < goals.length) {
    elapsed += DT;
    collision.update(DT);

    const goal = goals[goalIndex]!;

    /*
     * Sta je op een obstakel dat bovenóp je doel ligt (zoals de draaiende
     * balk)? Mik dan alvast op het volgende doel, zodat je eraf stapt in
     * plaats van eeuwig te blijven staan.
     */
    let aim = goal;
    if (state.grounded && state.standingOn && goal.kind === 'platform') {
      const targetBody = collision.getBody(goal.id);
      const standing = collision.getBody(state.standingOn);
      if (
        targetBody &&
        standing &&
        standing.id !== goal.id &&
        standing.cy + standing.hy > targetBody.cy + targetBody.hy + 0.4
      ) {
        aim = goals[goalIndex + 1] ?? goal;
      }
    }

    let targetX: number;
    let targetZ: number;
    let targetTop: number;

    if (aim.kind === 'point') {
      targetX = aim.position[0];
      targetZ = aim.position[2];
      targetTop = aim.position[1];
    } else if (collision.getBody(aim.id)?.kind === 'ladder') {
      // Een ladder klim je: mik op de bovenkant en blijf de knop ingedrukt
      // houden zolang je hem raakt. Precies zoals een speler dat doet.
      const body = collision.getBody(aim.id)!;
      targetX = body.cx;
      targetZ = body.cz;
      targetTop = body.cy + body.hy;
    } else {
      const body = collision.getBody(aim.id);
      if (!body) throw new Error(`Onbekend platform in route: ${aim.id}`);

      // Bij een bewegend platform mik je op waar het straks IS, niet op
      // waar het nu is - precies zoals een speler dat doet.
      const moving = body.def.moving;
      const lead = moving ? 26 : 0;
      targetX = body.cx + body.dx * lead;
      targetZ = body.cz + body.dz * lead;
      targetTop = body.cy + body.dy * lead + body.hy;
      if (moving) {
        targetX = clampBetween(targetX, body.def.position[0], moving.to[0]);
        targetZ = clampBetween(targetZ, body.def.position[2], moving.to[2]);
        targetTop = clampBetween(
          targetTop,
          body.def.position[1] + body.hy,
          moving.to[1] + body.hy,
        );
      }
    }

    const feetY = state.y - PLAYER_HALF_HEIGHT;
    const dx = targetX - state.x;
    const dz = targetZ - state.z;
    const distance = Math.hypot(dx, dz);
    const rise = targetTop - feetY;

    const dirX = distance > 0.001 ? dx / distance : 0;
    const dirZ = distance > 0.001 ? dz / distance : 0;

    // Is er grond onder de volgende stap? En iets verderop?
    const supportAhead = hasSupportAt(
      collision,
      state.x + dirX * 0.9,
      state.z + dirZ * 0.9,
      feetY,
    );
    const supportAfterGap =
      hasSupportAt(collision, state.x + dirX * 2.4, state.z + dirZ * 2.4, feetY, 2.0) ||
      hasSupportAt(collision, state.x + dirX * 3.6, state.z + dirZ * 3.6, feetY, 2.0);

    // Springen: op een randje klimmen, omhoog moeten, of een gat
    // overbruggen dat binnen bereik is.
    const ledge = obstacleAhead(collision, state.x + dirX * 0.7, state.z + dirZ * 0.7, feetY);
    const wantsLedge = ledge !== null && ledge - feetY <= 2.15;
    const wantsHeight = rise > 0.35 && distance < 4.2;
    const wantsGap = !supportAhead && distance <= 4.6 && rise <= 2.1;
    // Klein gaatje met vaste grond erachter: gewoon overheen wippen.
    const wantsSmallGap = !supportAhead && supportAfterGap;
    const shouldJump =
      state.grounded && (wantsLedge || wantsHeight || wantsGap || wantsSmallGap);

    if (shouldJump) jumpHeldFrames = 12;

    // Aan de rand wachten in plaats van blindelings de leegte in lopen.
    const waiting = state.grounded && !supportAhead && !shouldJump;

    // Klimmen: zit het doel op een ladder en sta je er vlakbij, dan knop
    // vasthouden tot je boven bent.
    const goalBody = goal.kind === 'platform' ? collision.getBody(goal.id) : undefined;
    const klimt = goalBody?.kind === 'ladder' && distance < 1.6;

    const input: PlayerInput = {
      moveX: waiting && !klimt ? 0 : dirX,
      moveZ: waiting && !klimt ? 0 : dirZ,
      jumpPressed: shouldJump,
      jumpHeld: klimt || jumpHeldFrames > 0,
    };
    if (jumpHeldFrames > 0) jumpHeldFrames -= 1;

    const events = stepPlayer(state, input, collision, DT, world.killY);

    // Doel bereikt?
    if (goal.kind === 'point') {
      if (distance < 1.3 && Math.abs(rise) < 2.5) goalIndex += 1;
    } else {
      const body = collision.getBody(goal.id);
      if (state.standingOn === goal.id) goalIndex += 1;
      // Springpads vangen je niet op: aanraken telt.
      else if (body?.kind === 'bouncy' && events.bounced) goalIndex += 1;
      // Op een ladder sta je nooit: boven zijn telt.
      else if (body?.kind === 'ladder' && state.y >= body.cy + body.hy - 0.6) goalIndex += 1;
    }
    bestGoalIndex = Math.max(bestGoalIndex, goalIndex);

    // Gevallen of ver onder het doel beland: opnieuw proberen vanaf het begin.
    const fellBehind = state.y < targetTop - 6;
    if (state.needsRespawn || fellBehind) {
      respawnPlayer(state, world.spawn);
      collision.resetVanishing();
      goalIndex = 0;
      attempts += 1;
    }
  }

  const stuck = goals[Math.min(goalIndex, goals.length - 1)]!;
  return {
    finished: goalIndex >= goals.length,
    reachedGoals: bestGoalIndex,
    totalGoals: goals.length,
    seconds: elapsed,
    attempts,
    stuckAt: stuck.kind === 'platform' ? stuck.id : `punt ${stuck.position.join(',')}`,
  };
}

describe('autopilot: elke wereld is echt uitspeelbaar', () => {
  it.each(WORLDS.map((w) => [w.name, w] as const))(
    '%s kan van start tot finish gespeeld worden',
    (name, world) => {
      const result = playWorld(world);

      expect(
        result.finished,
        `${name}: de autopilot kwam tot doel ${result.reachedGoals}/${result.totalGoals} ` +
          `(vast bij "${result.stuckAt}") na ${result.seconds.toFixed(0)}s en ` +
          `${result.attempts} poging(en).`,
      ).toBe(true);
    },
    30000,
  );
});
