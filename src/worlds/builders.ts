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
 * Rijbanen waar de obby doorheen slingert. Het pad gaat dus niet kaarsrecht
 * vooruit maar zwenkt links en rechts, zoals in een echte Roblox-obby.
 * Klein genoeg gehouden dat de schuine sprong altijd haalbaar blijft.
 */
const LANES = [0, 1.8, 0, -1.8] as const;

/**
 * Bouwt een lange obby-reeks in Roblox-stijl. De reeks wisselt af tussen
 * zes soorten stages, slingert links en rechts, klimt af en toe steil
 * omhoog, en gebruikt een kleurenpalet zodat het niet één saaie kleur is.
 *
 * De zes stages die elkaar afwisselen:
 *  0  breed rustpunt
 *  1  wegvallende tegel (verdwijnt na 0,55s)
 *  2  bewegend blok
 *  3  smalle balk om over te balanceren
 *  4  klimtrede: steil omhoog
 *  5  springplank die je omhoog schiet
 *
 * De afstanden zijn zo gekozen dat elke sprong haalbaar blijft. Het
 * laatste platform ligt altijd weer op x = 0, zodat poorten en vlaggen
 * er netjes op aansluiten.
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
  /** Kleuren die om beurten gebruikt worden. */
  readonly palette: readonly string[];
  readonly accent: string;
  readonly hazard: string;
  readonly moving: string;
  readonly bouncy: string;
}): PlatformDef[] {
  const {
    prefix,
    from,
    stages,
    step = 5,
    rise = 0.22,
    palette,
    accent,
    hazard,
    moving,
    bouncy,
  } = opts;

  const out: PlatformDef[] = [];
  let y = from[1];

  for (let i = 0; i < stages; i += 1) {
    const kind = i % 6;
    const last = i === stages - 1;
    // Klimtredes gaan een flink stuk steiler omhoog dan de rest.
    if (i > 0) y += kind === 4 ? rise + 1.0 : rise;

    const z = from[2] + i * step;
    const x = last ? from[0] : from[0] + LANES[i % LANES.length];
    const color = palette[i % palette.length];
    const id = `${prefix}-${i + 1}`;

    switch (kind) {
      case 1:
        out.push(vanishingTile(id, [x, y, z], [2.4, 0.6, 2.4], hazard, 0.55, 2.5));
        break;
      case 2:
        // Schuift heen en weer rond zijn eigen rijbaan.
        out.push(
          movingPlatform(
            id,
            [x - 1.2, y, z],
            [x + 1.2, y, z],
            [3.5, 0.8, 3.5],
            moving,
            4 + (i % 3),
          ),
        );
        break;
      case 3:
        // Smalle balk: recht lopen of eraf.
        out.push(staticPlatform(id, [x, y, z], [2.2, 1, 3.4], color, accent));
        break;
      case 4:
        // Klimtrede.
        out.push(staticPlatform(id, [x, y, z], [3.6, 1, 3.6], color, accent));
        break;
      case 5:
        out.push(bouncyPad(id, [x, y, z], [2.8, 0.6, 3], bouncy, 15));
        break;
      default:
        out.push(staticPlatform(id, [x, y, z], [4.5, 1, 4], color, accent));
    }
  }
  return out;
}

/**
 * Laserstraal. Raak je hem, dan ga je terug naar je laatste checkpoint.
 *
 * Lasers worden bewust ónder de looplijn gespannen, in de gaten tussen de
 * platformen. Wie netjes springt heeft er geen last van; wie te kort
 * springt valt niet gewoon naar beneden maar wordt door de laser geraakt.
 * Dat maakt missen spannender zonder de route onmogelijk te maken.
 */
export function laser(
  id: string,
  position: Vec3,
  size: Size3,
  color = '#ff2d55',
): PlatformDef {
  return { id, kind: 'hazard', position, size, color };
}

/**
 * Spant laserstralen in de gaten van een obby-reeks.
 *
 * Let op: deze blokken horen NIET in de route. De route is de bedoelde
 * looplijn; lasers zijn juist wat er onder hangt als je die lijn mist.
 */
export function lasersFor(
  stretch: readonly PlatformDef[],
  opts: { readonly every?: number; readonly drop?: number; readonly color?: string } = {},
): PlatformDef[] {
  const { every = 3, drop = 2.2, color = '#ff2d55' } = opts;
  const out: PlatformDef[] = [];
  for (let i = 0; i < stretch.length - 1; i += 1) {
    if (i % every !== every - 1) continue;
    const a = stretch[i].position;
    const b = stretch[i + 1].position;
    out.push(
      laser(
        `${stretch[i].id}-laser`,
        [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - drop, (a[2] + b[2]) / 2],
        [9, 0.22, 0.22],
        color,
      ),
    );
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
