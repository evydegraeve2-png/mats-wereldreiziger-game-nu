/** Kleine wiskundige helpers zonder afhankelijkheden. */

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value;
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Framerate-onafhankelijke demping.
 * `smoothing` = fractie die per seconde overblijft (0.0001 = snel, 0.9 = traag).
 */
export function damp(current: number, target: number, smoothing: number, dt: number): number {
  return lerp(target, current, Math.pow(smoothing, dt));
}

/** Kortste hoekverschil in radialen, resultaat in (-PI, PI]. */
export function angleDelta(from: number, to: number): number {
  let d = (to - from) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d <= -Math.PI) d += Math.PI * 2;
  return d;
}

/** Draai `current` richting `target` met framerate-onafhankelijke demping. */
export function dampAngle(current: number, target: number, smoothing: number, dt: number): number {
  return current + angleDelta(current, target) * (1 - Math.pow(smoothing, dt));
}

export function distance2D(ax: number, az: number, bx: number, bz: number): number {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.sqrt(dx * dx + dz * dz);
}

export function distance3D(a: readonly number[], b: readonly number[]): number {
  const dx = (a[0] ?? 0) - (b[0] ?? 0);
  const dy = (a[1] ?? 0) - (b[1] ?? 0);
  const dz = (a[2] ?? 0) - (b[2] ?? 0);
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/** Ping-pong tussen 0 en 1 met periode `duration`. */
export function pingPong(time: number, duration: number, phase = 0): number {
  if (duration <= 0) return 0;
  const t = ((time / duration + phase) % 1 + 1) % 1;
  return t < 0.5 ? t * 2 : 2 - t * 2;
}

/** Zachte versnelling/vertraging (ease-in-out) voor bewegende platformen. */
export function smoothStep(t: number): number {
  return t * t * (3 - 2 * t);
}
