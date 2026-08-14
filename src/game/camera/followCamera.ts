import type { CollisionWorld } from '@/game/physics/collisionWorld';
import { clamp, damp } from '@/utils/math';

/**
 * Volgcamera achter de speler.
 *
 * - Draaien met de muis (slepen) of met de rechterhelft van het scherm.
 * - De camera wordt naar voren getrokken als er een blok tussen zit,
 *   zodat je nooit "in" een gebouw kijkt.
 */

export interface CameraRig {
  yaw: number;
  pitch: number;
  distance: number;
  /** Gladgestreken kijkpunt. */
  targetX: number;
  targetY: number;
  targetZ: number;
}

export const CAMERA_MIN_PITCH = -0.25;
export const CAMERA_MAX_PITCH = 1.05;
export const CAMERA_DISTANCE = 8.5;
/** Radialen per pixel sleepbeweging. */
export const LOOK_SPEED = 0.0055;

export function createCameraRig(
  spawn: readonly [number, number, number],
  yaw = Math.PI,
): CameraRig {
  return {
    yaw,
    pitch: 0.32,
    distance: CAMERA_DISTANCE,
    targetX: spawn[0],
    targetY: spawn[1],
    targetZ: spawn[2],
  };
}

export function applyLook(rig: CameraRig, dx: number, dy: number): void {
  rig.yaw -= dx * LOOK_SPEED;
  rig.pitch = clamp(rig.pitch + dy * LOOK_SPEED, CAMERA_MIN_PITCH, CAMERA_MAX_PITCH);
}

/** Zet de invoerassen (cameraruimte) om naar wereldrichtingen. */
export function inputToWorld(
  yaw: number,
  moveX: number,
  moveY: number,
): { x: number; z: number } {
  const forwardX = -Math.sin(yaw);
  const forwardZ = -Math.cos(yaw);
  const rightX = Math.cos(yaw);
  const rightZ = -Math.sin(yaw);

  let x = rightX * moveX + forwardX * moveY;
  let z = rightZ * moveX + forwardZ * moveY;
  const length = Math.hypot(x, z);
  if (length > 1) {
    x /= length;
    z /= length;
  }
  return { x, z };
}

export interface CameraPose {
  x: number;
  y: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

/**
 * Berekent de camerapositie. `smoothing` = 0 betekent direct volgen
 * (gebruikt bij "minder camerabeweging").
 */
export function updateCamera(
  rig: CameraRig,
  playerX: number,
  playerY: number,
  playerZ: number,
  dt: number,
  collision: CollisionWorld | null,
  smooth: boolean,
): CameraPose {
  const desiredY = playerY + 1.1;
  if (smooth) {
    rig.targetX = damp(rig.targetX, playerX, 0.0001, dt);
    rig.targetY = damp(rig.targetY, desiredY, 0.002, dt);
    rig.targetZ = damp(rig.targetZ, playerZ, 0.0001, dt);
  } else {
    rig.targetX = playerX;
    rig.targetY = desiredY;
    rig.targetZ = playerZ;
  }

  const cosPitch = Math.cos(rig.pitch);
  const dirX = Math.sin(rig.yaw) * cosPitch;
  const dirY = Math.sin(rig.pitch);
  const dirZ = Math.cos(rig.yaw) * cosPitch;

  let distance = rig.distance;
  if (collision) {
    distance = Math.min(
      distance,
      castCameraRay(collision, rig.targetX, rig.targetY, rig.targetZ, dirX, dirY, dirZ, distance),
    );
  }
  distance = Math.max(2.2, distance);

  return {
    x: rig.targetX + dirX * distance,
    y: rig.targetY + dirY * distance,
    z: rig.targetZ + dirZ * distance,
    lookX: rig.targetX,
    lookY: rig.targetY,
    lookZ: rig.targetZ,
  };
}

/**
 * Simpele ray/AABB-test: hoe ver kan de camera naar achteren voordat
 * ze een blok raakt? Rotatie van blokken wordt genegeerd (die zijn dun).
 */
function castCameraRay(
  collision: CollisionWorld,
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  maxDistance: number,
): number {
  let closest = maxDistance;
  const padding = 0.45;

  for (const body of collision.bodies) {
    if (!body.active) continue;
    if (body.kind === 'rotating' || body.kind === 'bridge') continue;

    const hit = rayBox(
      ox,
      oy,
      oz,
      dx,
      dy,
      dz,
      body.cx - body.hx - padding,
      body.cy - body.hy - padding,
      body.cz - body.hz - padding,
      body.cx + body.hx + padding,
      body.cy + body.hy + padding,
      body.cz + body.hz + padding,
    );
    if (hit !== null && hit >= 0 && hit < closest) closest = hit;
  }
  return closest;
}

function rayBox(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  minX: number,
  minY: number,
  minZ: number,
  maxX: number,
  maxY: number,
  maxZ: number,
): number | null {
  let tMin = 0;
  let tMax = Infinity;

  const axes: Array<[number, number, number, number]> = [
    [ox, dx, minX, maxX],
    [oy, dy, minY, maxY],
    [oz, dz, minZ, maxZ],
  ];

  for (const [origin, direction, lo, hi] of axes) {
    if (Math.abs(direction) < 1e-8) {
      if (origin < lo || origin > hi) return null;
      continue;
    }
    const inverse = 1 / direction;
    let t1 = (lo - origin) * inverse;
    let t2 = (hi - origin) * inverse;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }
  return tMin;
}
