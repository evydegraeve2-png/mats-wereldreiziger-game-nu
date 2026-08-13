import type { PlatformDef, PlatformKind, WorldDefinition } from '@/data/types';
import { pingPong, smoothStep } from '@/utils/math';
import { rotatePointY, type Box } from '@/game/physics/aabb';

/** Een botsbaar blok in de wereld, met eventuele beweging/rotatie. */
export interface SolidBody extends Box {
  readonly id: string;
  readonly kind: PlatformKind;
  /** Rotatie rond de y-as in radialen (alleen voor 'rotating'). */
  yaw: number;
  /** Verplaatsing sinds de vorige frame - gebruikt om de speler mee te dragen. */
  dx: number;
  dy: number;
  dz: number;
  /** Rotatieverschil sinds de vorige frame. */
  dyaw: number;
  /** Staat het blok er nu (verdwijnende tegels)? */
  active: boolean;
  /** Springkracht (alleen 'bouncy'). */
  bounce: number;
  /** Interne toestand voor verdwijnende tegels. */
  vanishState: 'solid' | 'fading' | 'gone';
  vanishTimer: number;
  readonly def: PlatformDef;
}

/** Id van het onzichtbare blokkeerblok van een poort. */
export function gateBodyId(gateId: string): string {
  return `gate:${gateId}`;
}

function bodyFromPlatform(p: PlatformDef): SolidBody {
  return {
    id: p.id,
    kind: p.kind,
    cx: p.position[0],
    cy: p.position[1],
    cz: p.position[2],
    hx: p.size[0] / 2,
    hy: p.size[1] / 2,
    hz: p.size[2] / 2,
    yaw: 0,
    dx: 0,
    dy: 0,
    dz: 0,
    dyaw: 0,
    active: true,
    bounce: p.bouncy?.power ?? 0,
    vanishState: 'solid',
    vanishTimer: 0,
    def: p,
  };
}

/**
 * Beheert alle botsbare blokken van één wereld en werkt hun beweging bij.
 * Dit is bewust een gewone class (geen React-state): het draait per frame.
 */
export class CollisionWorld {
  readonly bodies: SolidBody[] = [];
  private time = 0;
  private readonly groundBody: SolidBody | null = null;

  constructor(readonly world: WorldDefinition) {
    for (const p of world.platforms) {
      if (p.decorative) continue;
      this.bodies.push(bodyFromPlatform(p));
    }
    // De grond is een grote, dikke doos zodat je er nooit doorheen valt.
    const [gw, gd] = world.ground.size;
    this.groundBody = {
      id: '__ground__',
      kind: 'static',
      cx: 0,
      cy: world.ground.y - 5,
      cz: 0,
      hx: gw / 2,
      hy: 5,
      hz: gd / 2,
      yaw: 0,
      dx: 0,
      dy: 0,
      dz: 0,
      dyaw: 0,
      active: true,
      bounce: 0,
      vanishState: 'solid',
      vanishTimer: 0,
      def: {
        id: '__ground__',
        kind: 'static',
        position: [0, world.ground.y - 5, 0],
        size: [gw, 10, gd],
        color: world.ground.color,
      },
    };
    this.bodies.push(this.groundBody);

    // Poorten blokkeren de doorgang zolang ze op slot zitten.
    for (const gate of world.gates) {
      this.bodies.push(
        bodyFromPlatform({
          id: gateBodyId(gate.id),
          kind: 'static',
          position: [gate.position[0], gate.position[1] + 1.6, gate.position[2]],
          size: [3, 3.2, 0.5],
          color: gate.color ?? '#2f6f8f',
          decorative: false,
        }),
      );
    }
  }

  /** Zet een poort open (doorloopbaar) of op slot (blokkeert). */
  setGateOpen(gateId: string, open: boolean): void {
    const body = this.getBody(gateBodyId(gateId));
    if (body) body.active = !open;
  }

  getBody(id: string): SolidBody | undefined {
    return this.bodies.find((b) => b.id === id);
  }

  /** Zet alle verdwijnende tegels terug (bij respawn). */
  resetVanishing(): void {
    for (const b of this.bodies) {
      if (b.kind !== 'vanishing') continue;
      b.vanishState = 'solid';
      b.vanishTimer = 0;
      b.active = true;
    }
  }

  /** Markeert een verdwijnende tegel als aangeraakt. */
  touch(body: SolidBody): void {
    if (body.kind === 'vanishing' && body.vanishState === 'solid') {
      body.vanishState = 'fading';
      body.vanishTimer = body.def.vanishing?.delay ?? 0.9;
    }
  }

  /** Werkt beweging, rotatie en verdwijntimers bij. */
  update(dt: number): void {
    this.time += dt;

    for (const body of this.bodies) {
      const prevX = body.cx;
      const prevY = body.cy;
      const prevZ = body.cz;
      const prevYaw = body.yaw;

      const def = body.def;

      if ((body.kind === 'moving' || body.kind === 'lift') && def.moving) {
        const t = smoothStep(pingPong(this.time, def.moving.duration, def.moving.phase ?? 0));
        const from = def.position;
        const to = def.moving.to;
        body.cx = from[0] + (to[0] - from[0]) * t;
        body.cy = from[1] + (to[1] - from[1]) * t;
        body.cz = from[2] + (to[2] - from[2]) * t;
      }

      if (body.kind === 'rotating' && def.rotating) {
        body.yaw = (this.time * def.rotating.speed) % (Math.PI * 2);
      }

      if (body.kind === 'vanishing') {
        if (body.vanishState === 'fading') {
          body.vanishTimer -= dt;
          if (body.vanishTimer <= 0) {
            body.vanishState = 'gone';
            body.active = false;
            body.vanishTimer = def.vanishing?.respawn ?? 2.5;
          }
        } else if (body.vanishState === 'gone') {
          body.vanishTimer -= dt;
          if (body.vanishTimer <= 0) {
            body.vanishState = 'solid';
            body.active = true;
            body.vanishTimer = 0;
          }
        }
      }

      body.dx = body.cx - prevX;
      body.dy = body.cy - prevY;
      body.dz = body.cz - prevZ;
      body.dyaw = body.yaw - prevYaw;
      // Sprong bij het "omklappen" van de rotatiehoek wegfilteren.
      if (Math.abs(body.dyaw) > Math.PI) body.dyaw = 0;
    }
  }

  /**
   * Zet een wereldpunt om naar de lokale ruimte van een geroteerd blok.
   * Voor niet-geroteerde blokken is dit een no-op.
   */
  toLocal(body: SolidBody, x: number, z: number): [number, number] {
    if (body.yaw === 0) return [x, z];
    return rotatePointY(x, z, body.cx, body.cz, -body.yaw);
  }

  toWorld(body: SolidBody, x: number, z: number): [number, number] {
    if (body.yaw === 0) return [x, z];
    return rotatePointY(x, z, body.cx, body.cz, body.yaw);
  }
}
