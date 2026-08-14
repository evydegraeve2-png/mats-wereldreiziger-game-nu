import type {
  CollectibleDef,
  CollectibleKind,
  PlatformDef,
  PropDef,
  PropKind,
  Size3,
  Vec3,
} from '@/data/types';

/**
 * Kleine hulpfuncties om levels compact en foutloos te beschrijven.
 *
 * Belangrijk: `position` is altijd het MIDDELPUNT van een blok.
 * `top()` geeft de bovenkant terug - handig om objecten netjes op een
 * platform te plaatsen.
 */

export function top(platform: PlatformDef): number {
  return platform.position[1] + platform.size[1] / 2;
}

export function staticPlatform(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  accent?: string,
): PlatformDef {
  return { id, kind: 'static', position, size, color, accent };
}

export function bridge(id: string, position: Vec3, size: Size3, color: string): PlatformDef {
  return { id, kind: 'bridge', position, size, color };
}

export function movingPlatform(
  id: string,
  position: Vec3,
  to: Vec3,
  size: Size3,
  color: string,
  duration = 6,
  phase = 0,
): PlatformDef {
  return { id, kind: 'moving', position, size, color, moving: { to, duration, phase } };
}

export function lift(
  id: string,
  position: Vec3,
  height: number,
  size: Size3,
  color: string,
  duration = 7,
  phase = 0,
): PlatformDef {
  const to: Vec3 = [position[0], position[1] + height, position[2]];
  return { id, kind: 'lift', position, size, color, moving: { to, duration, phase } };
}

export function rotatingBar(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  speed = 1,
): PlatformDef {
  return { id, kind: 'rotating', position, size, color, rotating: { speed } };
}

export function vanishingTile(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  delay = 0.9,
  respawn = 2.5,
): PlatformDef {
  return { id, kind: 'vanishing', position, size, color, vanishing: { delay, respawn } };
}

export function bouncyPad(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  power = 15,
): PlatformDef {
  return { id, kind: 'bouncy', position, size, color, bouncy: { power } };
}

/**
 * Bouwt een lange obby-reeks in Roblox-stijl: een rij platformen die
 * afwisselt tussen vast, wegvallend, bewegend en smal.
 *
 * Bedoeld om een wereld flink langer te maken zonder tientallen regels
 * handwerk. De afstanden zijn zo gekozen dat elke sprong haalbaar blijft:
 * `step` is de hart-op-hart afstand, en het grootste gat dat ontstaat is
 * ongeveer `step - 3`. Houd `step` dus op 5 of minder.
 *
 * Het bewegende platform schuift maar 1,2 opzij, zodat het altijd over de
 * looplijn (x = 0) heen blijft liggen en je nooit hoeft te wachten.
 */
export function obbyStretch(opts: {
  readonly prefix: string;
  /** Middelpunt van het eerste platform. */
  readonly from: Vec3;
  readonly stages: number;
  /** Hart-op-hart afstand in z. Maximaal 5. */
  readonly step?: number;
  /** Hoogtewinst per stage. */
  readonly rise?: number;
  readonly base: string;
  readonly accent: string;
  readonly hazard: string;
  readonly moving: string;
}): PlatformDef[] {
  const { prefix, from, stages, step = 5, rise = 0.22, base, accent, hazard, moving } = opts;
  const out: PlatformDef[] = [];
  for (let i = 0; i < stages; i += 1) {
    const z = from[2] + i * step;
    const y = from[1] + i * rise;
    const id = `${prefix}-${i + 1}`;
    switch (i % 4) {
      case 1:
        // Wegvallende tegel: smal en verdwijnt snel.
        out.push(vanishingTile(id, [from[0], y, z], [2.4, 0.6, 2.4], hazard, 0.55, 2.5));
        break;
      case 2:
        // Bewegend blok, klein genoeg om altijd de looplijn te raken.
        out.push(
          movingPlatform(
            id,
            [from[0] - 1.2, y, z],
            [from[0] + 1.2, y, z],
            [3.5, 0.8, 3.5],
            moving,
            4 + (i % 3),
          ),
        );
        break;
      case 3:
        // Smal richeltje.
        out.push(staticPlatform(id, [from[0], y, z], [2.8, 1, 3.4], base, accent));
        break;
      default:
        out.push(staticPlatform(id, [from[0], y, z], [4.5, 1, 4], base, accent));
    }
  }
  return out;
}

export function collectible(
  id: string,
  kind: CollectibleKind,
  position: Vec3,
  value = 1,
): CollectibleDef {
  return { id, kind, position, value };
}

/** Reeks munten op een rij - handig voor "broodkruimel"-paden. */
export function coinLine(
  idPrefix: string,
  from: Vec3,
  to: Vec3,
  count: number,
  value = 1,
): CollectibleDef[] {
  const out: CollectibleDef[] = [];
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0 : i / (count - 1);
    out.push({
      id: `${idPrefix}-${i + 1}`,
      kind: 'coin',
      value,
      position: [
        from[0] + (to[0] - from[0]) * t,
        from[1] + (to[1] - from[1]) * t,
        from[2] + (to[2] - from[2]) * t,
      ],
    });
  }
  return out;
}

export function prop(
  id: string,
  kind: PropKind,
  position: Vec3,
  extra: Partial<Omit<PropDef, 'id' | 'kind' | 'position'>> = {},
): PropDef {
  return { id, kind, position, ...extra };
}

/** Verspreidt props semi-willekeurig maar deterministisch (geen Math.random). */
export function scatterProps(
  idPrefix: string,
  kind: PropKind,
  count: number,
  bounds: { x: readonly [number, number]; z: readonly [number, number]; y: number },
  extra: Partial<Omit<PropDef, 'id' | 'kind' | 'position'>> = {},
): PropDef[] {
  const out: PropDef[] = [];
  // Eenvoudige deterministische pseudo-random (LCG) zodat levels reproduceerbaar zijn.
  let seed = 1337 + idPrefix.length * 17;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let i = 0; i < count; i += 1) {
    const x = bounds.x[0] + rand() * (bounds.x[1] - bounds.x[0]);
    const z = bounds.z[0] + rand() * (bounds.z[1] - bounds.z[0]);
    out.push({
      id: `${idPrefix}-${i + 1}`,
      kind,
      position: [Math.round(x * 10) / 10, bounds.y, Math.round(z * 10) / 10],
      rotationY: Math.round(rand() * 628) / 100,
      scale: 0.8 + Math.round(rand() * 60) / 100,
      ...extra,
    });
  }
  return out;
}
