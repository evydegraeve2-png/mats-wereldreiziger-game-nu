import type {
  AmbienceKind,
  CollectibleDef,
  CountryId,
  FlagDef,
  PlatformDef,
  PropDef,
  Reward,
  SkyConfig,
  Vec3,
  WorldDefinition,
} from '@/data/types';
import {
  bouncyPad,
  bridge,
  coinLine,
  collectible,
  ladder,
  lasersFor,
  lift,
  movingPlatform,
  obbyStretch,
  rotatingBar,
  secretWall,
  spinningDisc,
  staticPlatform,
  studsFor,
  vanishingTile,
} from '@/worlds/builders';

/**
 * Fabriek voor de Europese landen.
 *
 * Cyprus, Kroatië, Turkije, België en Egypte zijn stuk voor stuk met de
 * hand gebouwd. Dat werkte, maar het betekende ook dat een verbetering
 * (lasers, ladders, legonoppen, checkpoints) vijf keer apart moest worden
 * ingebouwd - en precies daardoor bleven België en Egypte lang achter.
 *
 * Voor de landen die er nu bijkomen doen we het andersom: één opbouw die
 * alles al bevat, en per land alleen nog de eigen kleuren, teksten en
 * vragen. Zo krijgt elk nieuw land automatisch dezelfde kwaliteit.
 *
 * De afstanden komen uit de bestaande landen en zijn dus al bewezen
 * haalbaar; de leveltest en de autopilot bewaken dat opnieuw.
 */

/** Aantal obby-stages per lang stuk. Eén getal bepaalt de lengte. */
export const EUROPE_STAGES = 20;

export interface StageQuiz {
  /** Op welke stage van welk stuk de poort staat. */
  readonly stretch: 'a' | 'b';
  readonly stage: number;
  readonly label: string;
  readonly quizId: string;
  readonly color: string;
}

export interface EuropeWorldConfig {
  readonly id: CountryId;
  readonly name: string;
  readonly subtitle: string;
  readonly order: number;
  readonly unlockedBy: CountryId;
  readonly description: string;
  readonly flag: FlagDef;
  readonly badgeId: string;
  readonly stampLabel: string;
  readonly missionIds: readonly string[];
  readonly quizIds: readonly string[];
  readonly npcId: string;
  readonly ambience: AmbienceKind;
  readonly sky: SkyConfig;
  readonly ground: { readonly color: string; readonly water?: { color: string; y: number } };
  readonly completionReward: Reward;

  /** Kleuren van de blokken. */
  readonly base: string;
  readonly accent: string;
  readonly hazard: string;
  readonly moving: string;
  readonly bouncy: string;
  readonly paletteA: readonly string[];
  readonly paletteB: readonly string[];

  /** Namen van de drie hoofdstukken, voor de vlaggen onderweg. */
  readonly chapters: readonly [string, string, string];
  /** Quizpoorten onderweg. */
  readonly stageQuizzes: readonly StageQuiz[];
  /** Poort aan het einde van het middenstuk. */
  readonly midQuizId: string;
  /** Landeigen decor. */
  readonly props: readonly PropDef[];
}

/** Alles wat één wereld nodig heeft, in één keer opgebouwd. */
export function buildEuropeWorld(config: EuropeWorldConfig): WorldDefinition {
  const {
    base,
    accent,
    hazard,
    moving,
    bouncy,
    paletteA,
    paletteB,
    chapters,
    id,
  } = config;
  const p = (suffix: string) => `${id}-${suffix}`;

  /* ----------------------- 1. De opening ---------------------------- */
  const intro: PlatformDef[] = [
    staticPlatform(p('step'), [0, 0.2, 21], [8, 0.4, 3], base, accent),
    staticPlatform(p('i1'), [0, 0.5, 26], [8, 1, 8], paletteA[1] ?? base, accent),
    vanishingTile(p('i2'), [0, 0.9, 31], [2.6, 0.6, 2.6], hazard, 0.7, 2.5),
    staticPlatform(p('i3'), [0, 1.1, 35], [4.5, 1, 4], paletteA[2] ?? base, accent),
    movingPlatform(p('i4'), [-3.5, 1.7, 40], [3.5, 1.7, 40], [3.5, 0.8, 3.5], moving, 5),
    spinningDisc(p('i5'), [0, 2.1, 45], [4.6, 0.7, 4.6], paletteA[3] ?? base, 0.5),
    staticPlatform(p('i6'), [0, 2.3, 49.5], [4.5, 1, 4], base, accent),
    bridge(p('i7'), [0, 2.7, 54], [1.6, 0.4, 6], accent),
  ];

  /* --------------------- 2. Eerste lange stuk ----------------------- */
  const stretchA = obbyStretch({
    prefix: p('a'),
    from: [0, 3.2, 58],
    stages: EUROPE_STAGES,
    palette: paletteA,
    accent,
    hazard,
    moving,
    bouncy,
  });

  const endA = stretchA[stretchA.length - 1].position;
  const m1 = { y: endA[1] + 0.26, z: endA[2] + 6 };

  /*
   * Klimwand middenin de route.
   *
   * Hier kún je niet omheen: de volgende richel hangt vijf hoog, veel te
   * ver om te springen. Je moet de springknop ingedrukt houden en klimmen.
   * De autopilot doet dat in de test ook, dus we weten dat het haalbaar is.
   */
  const klimHoogte = 5;
  /** Voet van de ladder: op de rand van het platform eronder. */
  const klimVoet = { y: m1.y + 0.5, z: m1.z + 2 };
  /** De richel erboven; de ladder loopt tegen de voorkant omhoog. */
  const klimTop = { y: klimVoet.y + klimHoogte - 0.4, z: m1.z + 4.5 };

  const m2 = { y: klimTop.y + 0.4, z: klimTop.z + 5 };
  const m3 = { y: m2.y + 0.4, z: m2.z + 5 };
  const m4 = { y: m3.y + 0.4, z: m3.z + 4.5 };
  const m5 = { y: m4.y + 2.6, z: m4.z + 4.5 };

  const TILES = 4;
  const tileY = m5.y + 0.2;
  const tileZ = (i: number) => m5.z + 6 + i * 3;

  /* --------------------- 3. Tweede lange stuk ----------------------- */
  const stretchB = obbyStretch({
    prefix: p('b'),
    from: [0, tileY + 0.4, tileZ(TILES - 1) + 6],
    stages: EUROPE_STAGES,
    palette: paletteB,
    accent,
    hazard,
    moving,
    bouncy,
  });

  const endB = stretchB[stretchB.length - 1].position;
  const plein = { y: endB[1] + 0.46, z: endB[2] + 6 };
  const liftPos = { y: plein.y + 0.6, z: plein.z + 7 };
  const finish = { y: liftPos.y + 3.6, z: liftPos.z + 7 };

  const atStage = (s: readonly PlatformDef[], i: number): Vec3 =>
    s[Math.min(Math.max(i, 0), s.length - 1)].position;
  const stretchOf = (which: 'a' | 'b') => (which === 'a' ? stretchA : stretchB);

  const platforms: PlatformDef[] = [
    ...intro,
    ...stretchA,

    staticPlatform(p('m1'), [0, m1.y, m1.z], [5, 1, 5], base, accent),

    /*
     * De klimwand: ladder tegen de voorkant van de richel, zodat je er
     * vanaf het platform eronder zo in stapt.
     *
     * De ladder loopt bewust 1,5 hoger door dan de richel. Stopt hij op
     * dezelfde hoogte, dan laat je precies op de rand los en val je er
     * even vaak naast als op. Nu kom je erboven uit en stap je erop.
     */
    ...ladder(p('klim'), [0, klimVoet.y, klimVoet.z], klimHoogte + 1.5, accent, 2.2),
    staticPlatform(p('klimtop'), [0, klimTop.y, klimTop.z], [5, 0.8, 5], base, bouncy),

    movingPlatform(p('m2'), [-3.5, m2.y, m2.z], [3.5, m2.y, m2.z], [3.5, 0.8, 3.5], moving, 4.2),
    staticPlatform(p('m3'), [0, m3.y, m3.z], [4.5, 1, 4], base, accent),
    bouncyPad(p('m4'), [0, m4.y, m4.z], [2.6, 0.6, 3], bouncy, 15),
    staticPlatform(p('m5'), [0, m5.y, m5.z], [5, 1, 5], base, accent),
    rotatingBar(p('obst'), [0, m5.y + 1.1, m5.z], [9, 0.6, 0.8], accent, 1.25),

    ...Array.from({ length: TILES }, (_, i) =>
      vanishingTile(p(`t${i + 1}`), [0, tileY, tileZ(i)], [2.4, 0.6, 2.4], hazard, 0.55, 2.5),
    ),

    ...stretchB,

    staticPlatform(p('plein'), [0, plein.y, plein.z], [6, 1, 5], base, accent),
    lift(p('lift'), [0, liftPos.y, liftPos.z], 3.5, [4, 0.8, 4], accent, 8),
    staticPlatform(p('finish'), [0, finish.y, finish.z], [12, 1, 9], base, bouncy),
    staticPlatform(p('rail-l'), [-6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], '#f6f2e7'),
    staticPlatform(p('rail-r'), [6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], '#f6f2e7'),

    // Laserpoorten, legonoppen, klimroute en een geheime muur.
    ...lasersFor(intro, { every: 2, color: '#ff2d55' }),
    ...lasersFor(stretchA, { every: 2, color: '#ff2d55' }),
    ...lasersFor(stretchB, { every: 2, color: '#4fd1ff' }),
    ...studsFor(intro),
    ...studsFor(stretchA),
    ...studsFor(stretchB),

    staticPlatform(p('ladder-foot'), [5.6, 0.5, 26], [3.6, 0.8, 3.6], base, accent),
    ...ladder(p('ladder'), [5.6, 0.9, 26], 5, accent),
    staticPlatform(p('ledge'), [5.6, 6.2, 26], [3.2, 0.6, 3.2], base, bouncy),

    secretWall(
      p('secret'),
      [4.6, atStage(stretchA, 12)[1] + 1.4, atStage(stretchA, 12)[2]],
      [2.6, 2.6, 0.5],
      base,
    ),
  ];

  const route = [
    ...intro.map((x) => x.id),
    ...stretchA.map((x) => x.id),
    p('m1'),
    p('klim'),
    p('klimtop'),
    p('m2'),
    p('m3'),
    p('m4'),
    p('m5'),
    ...Array.from({ length: TILES }, (_, i) => p(`t${i + 1}`)),
    ...stretchB.map((x) => x.id),
    p('plein'),
    p('lift'),
    p('finish'),
  ];

  const ster = (naam: string, s: readonly PlatformDef[], stage: number): CollectibleDef => {
    const [x, y, z] = atStage(s, stage);
    return collectible(p(naam), 'star', [x, y + 1.5, z]);
  };

  const kwart = Math.floor(EUROPE_STAGES / 4);
  const half = Math.floor(EUROPE_STAGES / 2);
  const driekwart = Math.floor((EUROPE_STAGES * 3) / 4);

  const collectibles: CollectibleDef[] = [
    collectible(p('star-1'), 'star', [0, 2.1, 26]),
    collectible(p('star-2'), 'star', [0, 3.3, 49.5]),
    ster('star-3', stretchA, kwart),
    ster('star-4', stretchA, half),
    ster('star-5', stretchA, driekwart),
    collectible(p('star-6'), 'star', [0, m5.y + 1.5, m5.z]),
    ster('star-7', stretchB, kwart),
    ster('star-8', stretchB, driekwart),

    ...coinLine(p('coin-a'), [-6, 1.6, -14], [6, 1.6, -14], 5),
    ...coinLine(p('coin-b'), [0, 2.0, 27], [0, 2.6, 34], 4),
    ...coinLine(p('coin-c'), [0, tileY + 1.2, tileZ(0)], [0, tileY + 1.2, tileZ(TILES - 1)], 4),
    ...coinLine(
      p('coin-d'),
      [-4, finish.y + 1.5, finish.z - 2],
      [4, finish.y + 1.5, finish.z - 2],
      4,
      2,
    ),
    collectible(p('ladder-coin'), 'coin', [5.6, 7.1, 26], 8),
    collectible(
      p('secret-coin'),
      'coin',
      [6.4, atStage(stretchA, 12)[1] + 1.2, atStage(stretchA, 12)[2]],
      5,
    ),
  ];

  const checkpointOp = (naam: string, s: readonly PlatformDef[], stage: number, label: string) => {
    const [x, y, z] = atStage(s, stage);
    return { id: p(naam), position: [x, y + 0.5, z] as Vec3, label };
  };

  return {
    id: config.id,
    name: config.name,
    subtitle: config.subtitle,
    order: config.order,
    unlockedBy: config.unlockedBy,
    description: config.description,
    flag: config.flag,
    badgeId: config.badgeId,
    stampLabel: config.stampLabel,
    missionIds: [...config.missionIds],
    quizIds: [...config.quizIds],
    npcs: [{ npcId: config.npcId, position: [5, 0, -13], rotationY: Math.PI }],
    spawn: [0, 1.2, -18],
    killY: -8,
    ambience: config.ambience,
    sky: config.sky,
    ground: { color: config.ground.color, size: [76, 60], y: 0, water: config.ground.water },
    platforms,
    route,
    props: [...config.props],
    collectibles,
    checkpoints: [
      { id: p('cp-1'), position: [0, 2.8, 49.5], label: `${chapters[0]}vlag` },
      checkpointOp('cp-a1', stretchA, 5, `${chapters[0]}, eerste post`),
      checkpointOp('cp-a2', stretchA, 10, `${chapters[0]}, halverwege`),
      checkpointOp('cp-a3', stretchA, 15, `${chapters[0]}, laatste post`),
      { id: p('cp-2'), position: [0, m5.y + 0.5, m5.z], label: `${chapters[1]}vlag` },
      checkpointOp('cp-b1', stretchB, 5, `${chapters[2]}, eerste post`),
      checkpointOp('cp-b2', stretchB, 10, `${chapters[2]}, halverwege`),
      checkpointOp('cp-b3', stretchB, 15, `${chapters[2]}, laatste post`),
      { id: p('cp-3'), position: [0, plein.y + 0.5, plein.z], label: `${chapters[2]}plein` },
    ],
    gates: [
      ...config.stageQuizzes.map((q) => {
        const [x, y, z] = atStage(stretchOf(q.stretch), q.stage);
        return {
          id: p(`gate-${q.stretch}${q.stage}`),
          position: [x, y + 0.5, z + 2.5] as Vec3,
          label: q.label,
          requirement: { type: 'quiz' as const, quizId: q.quizId },
          color: q.color,
        };
      }),
      {
        id: p('gate-quiz'),
        position: [0, plein.y + 0.5, plein.z + 3] as Vec3,
        label: 'Quizpoort',
        requirement: { type: 'quiz' as const, quizId: config.midQuizId },
        color: '#2f6f8f',
      },
      {
        id: p('gate-finish'),
        position: [0, finish.y + 0.5, finish.z + 5] as Vec3,
        label: 'Eindpoort',
        requirement: { type: 'collect' as const, kind: 'star' as const, amount: 8 },
        isFinish: true,
        color: config.bouncy,
      },
    ],
    screens: [],
    completionReward: config.completionReward,
  };
}
