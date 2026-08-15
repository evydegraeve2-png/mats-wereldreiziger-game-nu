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
 * De zeven stages die elkaar afwisselen:
 *  0  breed rustpunt
 *  1  wegvallende tegel (verdwijnt na 0,55s)
 *  2  bewegend blok
 *  3  smalle balk om over te balanceren
 *  4  klimtrede: steil omhoog
 *  5  springplank die je omhoog schiet
 *  6  draaischijf: je draait mee, dus blijven lopen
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
    const kind = i % 7;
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
        // Heel smalle balk: recht lopen of eraf.
        out.push(staticPlatform(id, [x, y, z], [1.6, 1, 3.4], color, accent));
        break;
      case 4:
        // Klimtrede.
        out.push(staticPlatform(id, [x, y, z], [3.6, 1, 3.6], color, accent));
        break;
      case 5:
        out.push(bouncyPad(id, [x, y, z], [2.8, 0.6, 3], bouncy, 15));
        break;
      case 6:
        // Draaischijf: breed genoeg om op te landen, maar hij draait onder
        // je voeten weg. Traag gehouden, anders is het niet meer te doen.
        out.push(spinningDisc(id, [x, y, z], [4.6, 0.7, 4.6], color, 0.5 + (i % 2) * 0.2));
        break;
      default:
        out.push(staticPlatform(id, [x, y, z], [4.5, 1, 4], color, accent));
    }
  }
  return out;
}

/**
 * Ladder. Je loopt er dwars doorheen, maar zolang je hem raakt klim je
 * omhoog met de springknop. Loslaten = rustig zakken.
 *
 * Geeft naast het klimvlak ook de zijbalken en de sporten terug, puur als
 * sier, zodat het er ook echt als een ladder uitziet.
 */
export function ladder(
  id: string,
  /** Middelpunt van de onderkant van de ladder. */
  foot: Vec3,
  height: number,
  color = '#8f5c34',
  width = 1.6,
): PlatformDef[] {
  const [x, y, z] = foot;
  const cy = y + height / 2;
  const out: PlatformDef[] = [
    // Het klimvlak zelf: dit is wat de speler laat klimmen.
    { id, kind: 'ladder', position: [x, cy, z], size: [width, height, 0.6], color },
    // Twee staanders.
    {
      id: `${id}-rail-l`,
      kind: 'static',
      position: [x - width / 2, cy, z],
      size: [0.18, height, 0.18],
      color,
      decorative: true,
    },
    {
      id: `${id}-rail-r`,
      kind: 'static',
      position: [x + width / 2, cy, z],
      size: [0.18, height, 0.18],
      color,
      decorative: true,
    },
  ];
  // Sporten om de halve meter.
  const rungs = Math.max(2, Math.floor(height / 0.55));
  for (let i = 1; i < rungs; i += 1) {
    out.push({
      id: `${id}-rung-${i}`,
      kind: 'static',
      position: [x, y + (height * i) / rungs, z],
      size: [width, 0.12, 0.12],
      color,
      decorative: true,
    });
  }
  return out;
}

/**
 * Draaischijf: een breed, plat blok dat om zijn as draait. Je kunt erop
 * staan en draait mee, dus je moet lopen om op je plek te blijven.
 */
export function spinningDisc(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  speed = 0.6,
): PlatformDef {
  return { id, kind: 'rotating', position, size, color, rotating: { speed } };
}

/**
 * Legonoppen boven op een blok. Puur sier: je loopt er dwars doorheen.
 * Vier noppen per blok, netjes binnen de rand.
 */
export function studsFor(platforms: readonly PlatformDef[], color?: string): PlatformDef[] {
  const out: PlatformDef[] = [];
  for (const p of platforms) {
    // Alleen op blokken waar je echt op staat, en die breed genoeg zijn.
    if (p.kind !== 'static' || p.size[0] < 3 || p.size[2] < 3) continue;
    const top = p.position[1] + p.size[1] / 2;
    const ox = p.size[0] * 0.22;
    const oz = p.size[2] * 0.22;
    let n = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        n += 1;
        out.push({
          id: `${p.id}-stud-${n}`,
          kind: 'static',
          position: [p.position[0] + sx * ox, top + 0.14, p.position[2] + sz * oz],
          size: [0.7, 0.28, 0.7],
          color: color ?? p.accent ?? p.color,
          decorative: true,
        });
      }
    }
  }
  return out;
}

/**
 * Muur naast het pad. Massief, dus je moet eromheen. Staat bewust náást
 * de looplijn zodat de route zelf altijd begaanbaar blijft.
 */
export function sideWall(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  accent?: string,
): PlatformDef {
  return { id, kind: 'static', position, size, color, accent };
}

/**
 * Geheime muur: blijft staan tot je hem aanraakt en verdwijnt dan. Er zit
 * automatisch een rode rand omheen (zie WorldGeometry), zodat je ziet dat
 * er iets gaat gebeuren. Erachter kun je iets verstoppen.
 */
export function secretWall(
  id: string,
  position: Vec3,
  size: Size3,
  color: string,
  delay = 0.8,
  respawn = 6,
): PlatformDef {
  return { id, kind: 'vanishing', position, size, color, vanishing: { delay, respawn } };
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
  opts: { readonly every?: number; readonly rise?: number; readonly color?: string } = {},
): PlatformDef[] {
  const { every = 2, rise = 0.35, color = '#ff2d55' } = opts;
  const out: PlatformDef[] = [];
  for (let i = 0; i < stretch.length - 1; i += 1) {
    if (i % every !== every - 1) continue;
    const a = stretch[i];
    const b = stretch[i + 1];

    /*
     * Alleen een laser als er een ECHT gat tussen de twee platformen zit.
     *
     * Overlappen ze elkaar (dat gebeurt bij brede platformen die dicht bij
     * elkaar staan), dan zou de straal bovenop de vloer komen te liggen en
     * loop je er dwars in terwijl je gewoon over de route wandelt.
     */
    const eindA = a.position[2] + a.size[2] / 2;
    const startB = b.position[2] - b.size[2] / 2;
    if (startB - eindA < 0.8) continue;

    const mx = (a.position[0] + b.position[0]) / 2;
    const mz = (eindA + startB) / 2;
    // Bovenkant van de laagste van de twee platformen.
    const vloer = Math.min(
      a.position[1] + a.size[1] / 2,
      b.position[1] + b.size[1] / 2,
    );
    const my = vloer + rise;

    /*
     * De straal ligt midden in het gat, net bóven de rand.
     *
     * Eerst hing hij een meter ONDER de rand; dan zie je hem alleen als je
     * al aan het vallen bent en heeft hij geen enkele functie. Nu staat hij
     * recht voor je neus en moet je er echt overheen springen. De boog van
     * een sprong gaat er ruim overheen, dus wie springt komt erdoor.
     */
    out.push(laser(`${a.id}-laser`, [mx, my, mz], [7, 0.22, 0.22], color));

    // Twee palen die de straal vasthouden, vlak naast de looplijn zodat het
    // een echte laserpoort wordt om doorheen te springen.
    out.push(laser(`${a.id}-laser-l`, [mx - 3.2, my + 1.2, mz], [0.22, 2.6, 0.22], color));
    out.push(laser(`${a.id}-laser-r`, [mx + 3.2, my + 1.2, mz], [0.22, 2.6, 0.22], color));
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
