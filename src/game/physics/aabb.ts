/**
 * Eenvoudige, voorspelbare AABB-hulpfuncties.
 *
 * Bewust géén zware physics-engine: een blokkerige obby heeft alleen
 * axis-aligned dozen nodig. Dat is snel op een tablet, geeft eerlijke
 * hitboxen en levert nooit "rare" natuurkunde op.
 */

export interface Box {
  /** Middelpunt. */
  cx: number;
  cy: number;
  cz: number;
  /** Halve afmetingen. */
  hx: number;
  hy: number;
  hz: number;
}

export function minX(b: Box): number {
  return b.cx - b.hx;
}
export function maxX(b: Box): number {
  return b.cx + b.hx;
}
export function minY(b: Box): number {
  return b.cy - b.hy;
}
export function maxY(b: Box): number {
  return b.cy + b.hy;
}
export function minZ(b: Box): number {
  return b.cz - b.hz;
}
export function maxZ(b: Box): number {
  return b.cz + b.hz;
}

export function overlaps(a: Box, b: Box): boolean {
  return (
    Math.abs(a.cx - b.cx) < a.hx + b.hx &&
    Math.abs(a.cy - b.cy) < a.hy + b.hy &&
    Math.abs(a.cz - b.cz) < a.hz + b.hz
  );
}

/** Overlappen twee dozen in het horizontale vlak (x/z)? */
export function overlapsXZ(a: Box, b: Box, shrink = 0): boolean {
  return (
    Math.abs(a.cx - b.cx) < a.hx + b.hx - shrink &&
    Math.abs(a.cz - b.cz) < a.hz + b.hz - shrink
  );
}

/** Roteert punt (x, z) rond (ox, oz) over `angle` radialen. */
export function rotatePointY(
  x: number,
  z: number,
  ox: number,
  oz: number,
  angle: number,
): [number, number] {
  const dx = x - ox;
  const dz = z - oz;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [ox + dx * c - dz * s, oz + dx * s + dz * c];
}

/** Kwadratische afstand in het xz-vlak. */
export function distanceSqXZ(ax: number, az: number, bx: number, bz: number): number {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
}
