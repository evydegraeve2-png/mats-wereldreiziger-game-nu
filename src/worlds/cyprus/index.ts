import type { CollectibleDef, PlatformDef, PropDef, Vec3, WorldDefinition } from '@/data/types';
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
  secretWall,
  sideWall,
  spinningDisc,
  studsFor,
  prop,
  rotatingBar,
  scatterProps,
  staticPlatform,
  vanishingTile,
} from '@/worlds/builders';

/**
 * CYPRUS - Larnaca, Nicosia en Paphos
 * ===================================
 * De langste obby van het spel, in drie hoofdstukken:
 *
 *  1. Larnaca: strand, pier en een lange steigerroute over zee
 *  2. Nicosia: over de Groene Lijn met de VN-blauwhelmen en de muren
 *  3. Paphos: omhoog langs de kliffen naar de Rots van Aphrodite
 *
 * Wil je de wereld langer of korter? Pas alleen STAGES hieronder aan.
 * Alles wat na een obby-stuk komt (platformen, vlaggen, poorten, decor)
 * wordt uit de vorige positie berekend en schuift dus vanzelf mee.
 */

const SAND = '#e9d5a5';
const DECK = '#c98b52';
const DECK_ACCENT = '#a86c3a';
const SEA_BLUE = '#2fa8cc';
const SUN = '#f4a259';
const WHITE = '#f6f2e7';
const UN_BLUE = '#5b92e5';
const STONE = '#d8c9a8';

/** Aantal obby-stages per lang stuk. Eén getal bepaalt de lengte. */
const STAGES = 20;

/** Laatste platform van een reeks, om het vervolg erop te laten aansluiten. */
function endOf(stretch: readonly PlatformDef[]): Vec3 {
  return stretch[stretch.length - 1].position;
}

/** Positie van stage `i` binnen een reeks (voor sterren en decor). */
function atStage(stretch: readonly PlatformDef[], i: number): Vec3 {
  return stretch[Math.min(Math.max(i, 0), stretch.length - 1)].position;
}

/* ------------------- 1. Larnaca: de pier over zee ------------------- */

const stretchLarnaca = obbyStretch({
  prefix: 'cy-a',
  from: [0, 3.8, 60],
  stages: STAGES,
  // Warme strandkleuren: hout, zand, zon en koraal.
  palette: [DECK, '#e0a458', '#f2c14e', '#e4572e'],
  accent: DECK_ACCENT,
  hazard: '#dcb887',
  moving: SEA_BLUE,
  bouncy: SUN,
});

const [, larnacaEndY, larnacaEndZ] = endOf(stretchLarnaca);

/* --------------- 2. Nicosia: de Groene Lijn en de muren -------------- */

const p6 = { y: larnacaEndY + 0.26, z: larnacaEndZ + 6 };
const p7 = { y: p6.y + 0.4, z: p6.z + 5 };
const p8 = { y: p7.y + 2.6, z: p7.z + 5 };

/** De vijf tegels van de bufferzone. */
const TILE_COUNT = 5;
const tileY = p8.y + 0.2;
const tileZ = (i: number) => p8.z + 6 + i * 3.5;

const stretchNicosia = obbyStretch({
  prefix: 'cy-b',
  from: [0, tileY + 0.4, tileZ(TILE_COUNT - 1) + 6],
  stages: STAGES,
  // Steen, VN-blauw en het groen van de bufferzone.
  palette: [STONE, '#a8c8e8', '#8fb98f', '#e8e0cc'],
  accent: DECK_ACCENT,
  hazard: '#cfc0a0',
  moving: UN_BLUE,
  bouncy: '#4a7a4a',
});

const [, nicosiaEndY, nicosiaEndZ] = endOf(stretchNicosia);

/* ------------- 3. Paphos: naar de Rots van Aphrodite ---------------- */

const p13 = { y: nicosiaEndY + 0.26, z: nicosiaEndZ + 6 };
const p14 = { y: p13.y + 0.6, z: p13.z + 7 };
const p14b = { y: p14.y + 4.0, z: p14.z + 6 };

const stretchPaphos = obbyStretch({
  prefix: 'cy-c',
  from: [0, p14b.y + 0.6, p14b.z + 9],
  stages: STAGES,
  rise: 0.2,
  // Zonsondergangkleuren boven de kliffen.
  palette: [STONE, SUN, '#e8763f', '#f7d08a'],
  accent: SUN,
  hazard: '#e0cba8',
  moving: SEA_BLUE,
  bouncy: '#7b6cd9',
});

const [, paphosStartY, paphosStartZ] = atStage(stretchPaphos, 0);
const [, paphosEndY, paphosEndZ] = endOf(stretchPaphos);

const finish = { y: paphosEndY + 0.4, z: paphosEndZ + 6 };

/**
 * De opening van het level.
 *
 * Dit stuk bepaalt wat een speler denkt dat het spel is. Het stond hier
 * lang als een rij identieke bruine blokken, waardoor Mats terecht dacht
 * dat er geen lasers, ladders of kleuren in zaten - die begonnen pas 85
 * eenheden verderop. Nu zie je vanaf de eerste sprong waar het over gaat.
 */
const intro: PlatformDef[] = [
  staticPlatform('cy-step', [0, 0.2, 21], [8, 0.4, 3], DECK, DECK_ACCENT),
  staticPlatform('cy-p1', [0, 0.6, 26], [8, 1, 7], SUN, DECK_ACCENT),

  // Meteen een wegvallende tegel, met rode rand, zodat je die leert kennen.
  vanishingTile('cy-p1b', [0, 1.0, 31], [2.6, 0.6, 2.6], '#dcb887', 0.7, 2.5),

  // Smaller dek in een andere kleur.
  staticPlatform('cy-p2', [0, 1.4, 35], [5, 1, 4], '#e4572e', DECK_ACCENT),

  // Vlot dat over de volle breedte heen en weer vaart.
  movingPlatform('cy-p3', [-4, 2.2, 40.5], [4, 2.2, 40.5], [3.5, 0.8, 3.5], SEA_BLUE, 5),

  // Draaischijf, meteen in de opening.
  spinningDisc('cy-p3b', [0, 2.6, 45.5], [4.6, 0.7, 4.6], '#f2c14e', 0.5),

  // Checkpointeiland (smal).
  staticPlatform('cy-p4', [0, 3.0, 50], [4.5, 1, 4], DECK, DECK_ACCENT),

  // Smal richeltje als opstapje. Een springplank stond hier eerst, maar
  // die schoot je over de steiger heen: die is te smal om op te landen
  // als je met volle vaart naar beneden komt.
  staticPlatform('cy-p4b', [0, 3.2, 54.5], [2.8, 1, 3.4], '#e0a458', DECK_ACCENT),

  // Hele smalle steiger: recht lopen of je valt in zee.
  bridge('cy-p5', [0, 3.4, 59], [1.6, 0.4, 8], DECK_ACCENT),
];

const platforms: PlatformDef[] = [
  /* ---------------- 1. Larnaca: het strand en de pier ---------------- */
  ...intro,

  // Lasers, noppen en een ladder al in de opening.
  ...lasersFor(intro, { every: 2, drop: 1.0, color: '#ff2d55' }),
  ...studsFor(intro),
  staticPlatform('cy-intro-ladder-foot', [5.6, 0.6, 26], [3.6, 0.8, 3.6], DECK, DECK_ACCENT),
  ...ladder('cy-intro-ladder', [5.6, 1.0, 26], 5, DECK_ACCENT),
  staticPlatform('cy-intro-ledge', [5.6, 6.3, 26], [3.2, 0.6, 3.2], DECK, SUN),

  // De lange pier over zee.
  ...stretchLarnaca,

  staticPlatform('cy-p6', [0, p6.y, p6.z], [5, 1, 5], DECK, DECK_ACCENT),

  /* ------------- 2. Nicosia: de Groene Lijn en de muren -------------- */
  bouncyPad('cy-p7', [0, p7.y, p7.z], [2.6, 0.6, 3], SUN, 15),

  staticPlatform('cy-p8', [0, p8.y, p8.z], [5, 1, 5], STONE, DECK_ACCENT),

  // Slagboom bij de grensovergang.
  rotatingBar('cy-obst-1', [0, p8.y + 1.1, p8.z], [9, 0.6, 0.8], '#8f5c34', 1.3),

  // De Groene Lijn: vijf smalle tegels die snel wegvallen.
  vanishingTile('cy-p9', [0, tileY, tileZ(0)], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p10', [0, tileY, tileZ(1)], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p11', [0, tileY, tileZ(2)], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p12', [0, tileY, tileZ(3)], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),
  vanishingTile('cy-p12b', [0, tileY, tileZ(4)], [2.4, 0.6, 2.4], '#dcb887', 0.55, 2.5),

  // Over de Venetiaanse muren.
  ...stretchNicosia,

  // Quizplein voor de muren.
  staticPlatform('cy-p13', [0, p13.y, p13.z], [6, 1, 5], STONE, DECK_ACCENT),

  /* --------------- 3. Paphos: naar de Rots van Aphrodite ------------- */
  lift('cy-p14', [0, p14.y, p14.z], 3.5, [4, 0.8, 4], '#7fb2c9', 8),

  // Vlot dat naar de rots toe vaart. Het beweegt in de lengte (niet
  // zijwaarts), zodat het altijd in de looplijn blijft liggen.
  movingPlatform(
    'cy-p14b',
    [0, p14b.y, p14b.z],
    [0, p14b.y, p14b.z + 3.5],
    [3.5, 0.8, 3.5],
    SEA_BLUE,
    4.5,
  ),

  // Laatste klim over de kliffen.
  ...stretchPaphos,

  // Rotsplateau (finish).
  staticPlatform('cy-p15', [0, finish.y, finish.z], [12, 1, 9], STONE, SUN),

  staticPlatform('cy-rail-l', [-6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),
  staticPlatform('cy-rail-r', [6.2, finish.y + 0.9, finish.z], [0.4, 0.8, 9], WHITE),

  // Laserstralen in de gaten. Wie netjes springt raakt ze nooit.
  ...lasersFor(stretchLarnaca, { color: '#ff2d55' }),
  ...lasersFor(stretchNicosia, { color: '#4fd1ff' }),
  ...lasersFor(stretchPaphos, { color: '#ff9f0a' }),

  // Legonoppen boven op de brede blokken.
  ...studsFor(stretchLarnaca),
  ...studsFor(stretchNicosia),
  ...studsFor(stretchPaphos),

  // De Venetiaanse muren langs het pad in Nicosia: massief, dus je loopt
  // eromheen. Ze staan buiten de looplijn (x = ±6).
  sideWall('cy-wall-1', [-6, tileY + 2, tileZ(1)], [1.2, 5, 12], STONE, DECK_ACCENT),
  sideWall('cy-wall-2', [6, tileY + 2, tileZ(3)], [1.2, 5, 12], STONE, DECK_ACCENT),
  sideWall('cy-wall-3', [-6, atStage(stretchNicosia, 8)[1] + 2, atStage(stretchNicosia, 8)[2]], [1.2, 5, 14], STONE, DECK_ACCENT),
  sideWall('cy-wall-4', [6, atStage(stretchNicosia, 13)[1] + 2, atStage(stretchNicosia, 13)[2]], [1.2, 5, 14], STONE, DECK_ACCENT),

  // Eerste klimroute meteen aan het begin van de pier, zodat je er niet
  // omheen kunt: hier leer je dat de springknop ook klimmen is.
  staticPlatform('cy-ladder-foot-0', [5.6, atStage(stretchLarnaca, 1)[1], atStage(stretchLarnaca, 1)[2]], [3.6, 0.8, 3.6], DECK, DECK_ACCENT),
  ...ladder('cy-ladder-0', [5.6, atStage(stretchLarnaca, 1)[1] + 0.4, atStage(stretchLarnaca, 1)[2]], 5, DECK_ACCENT),
  staticPlatform('cy-ledge-0', [5.6, atStage(stretchLarnaca, 1)[1] + 5.7, atStage(stretchLarnaca, 1)[2]], [3.2, 0.6, 3.2], DECK, SUN),

  // Klimroutes naast het pad. Elke ladder heeft een voetstuk dat aansluit
  // op de route, zodat je hem kunt bereiken én er veilig weer af zakt.
  staticPlatform('cy-ladder-foot-1', [5.6, atStage(stretchLarnaca, 8)[1], atStage(stretchLarnaca, 8)[2]], [3.6, 0.8, 3.6], DECK, DECK_ACCENT),
  ...ladder('cy-ladder-1', [5.6, atStage(stretchLarnaca, 8)[1] + 0.4, atStage(stretchLarnaca, 8)[2]], 6, DECK_ACCENT),
  staticPlatform('cy-ledge-1', [5.6, atStage(stretchLarnaca, 8)[1] + 6.7, atStage(stretchLarnaca, 8)[2]], [3.2, 0.6, 3.2], DECK, SUN),

  staticPlatform('cy-ladder-foot-2', [-5.6, atStage(stretchNicosia, 11)[1], atStage(stretchNicosia, 11)[2]], [3.6, 0.8, 3.6], STONE, DECK_ACCENT),
  ...ladder('cy-ladder-2', [-5.6, atStage(stretchNicosia, 11)[1] + 0.4, atStage(stretchNicosia, 11)[2]], 6, DECK_ACCENT),
  staticPlatform('cy-ledge-2', [-5.6, atStage(stretchNicosia, 11)[1] + 6.7, atStage(stretchNicosia, 11)[2]], [3.2, 0.6, 3.2], STONE, UN_BLUE),

  // Geheime muren: ze verdwijnen als je ze aanraakt, met een rode rand
  // eromheen als aanwijzing. Erachter liggen extra munten.
  secretWall('cy-secret-1', [4.6, atStage(stretchLarnaca, 12)[1] + 1.4, atStage(stretchLarnaca, 12)[2]], [2.6, 2.6, 0.5], '#c98b52'),
  secretWall('cy-secret-2', [-4.6, atStage(stretchNicosia, 6)[1] + 1.4, atStage(stretchNicosia, 6)[2]], [2.6, 2.6, 0.5], STONE),
  secretWall('cy-secret-3', [4.6, atStage(stretchPaphos, 12)[1] + 1.4, atStage(stretchPaphos, 12)[2]], [2.6, 2.6, 0.5], SUN),
];

/** De bedoelde volgorde van de obby (gebruikt door de leveltest). */
const route = [
  ...intro.map((p) => p.id),
  ...stretchLarnaca.map((p) => p.id),
  'cy-p6',
  'cy-p7',
  'cy-p8',
  'cy-p9',
  'cy-p10',
  'cy-p11',
  'cy-p12',
  'cy-p12b',
  ...stretchNicosia.map((p) => p.id),
  'cy-p13',
  'cy-p14',
  'cy-p14b',
  ...stretchPaphos.map((p) => p.id),
  'cy-p15',
];

/** Checkpointvlag op een bepaalde stage van een obby-reeks. */
function stageCheckpoint(id: string, stretch: readonly PlatformDef[], stage: number, label: string) {
  const [x, y, z] = atStage(stretch, stage);
  return { id, position: [x, y + 0.5, z] as Vec3, label };
}

/**
 * Quizpoort vlak achter een checkpoint. Zo staat er onderweg steeds een
 * vraag in plaats van alles opgestapeld bij één figuur.
 */
function stageGate(
  id: string,
  stretch: readonly PlatformDef[],
  stage: number,
  label: string,
  quizId: string,
  color: string,
) {
  const [x, y, z] = atStage(stretch, stage);
  return {
    id,
    position: [x, y + 0.5, z + 2.5] as Vec3,
    label,
    requirement: { type: 'quiz' as const, quizId },
    color,
  };
}

/** Ster boven het platform van een bepaalde stage. */
function starAt(id: string, stretch: readonly PlatformDef[], stage: number): CollectibleDef {
  // De ster volgt de rijbaan van het platform, want de obby slingert.
  const [x, y, z] = atStage(stretch, stage);
  return collectible(id, 'star', [x, y + 1.5, z]);
}

const quarter = Math.floor(STAGES / 4);
const half = Math.floor(STAGES / 2);
const threeQuarter = Math.floor((STAGES * 3) / 4);

const collectibles: CollectibleDef[] = [
  // Tien wereldsterren, verspreid over alle drie de hoofdstukken.
  collectible('cy-star-1', 'star', [0, 2.2, 26]),
  collectible('cy-star-2', 'star', [0, 4.6, 50]),
  starAt('cy-star-3', stretchLarnaca, quarter),
  starAt('cy-star-4', stretchLarnaca, half),
  starAt('cy-star-5', stretchLarnaca, threeQuarter),
  collectible('cy-star-6', 'star', [0, p8.y + 1.5, p8.z]),
  collectible('cy-star-7', 'star', [0, tileY + 1.3, tileZ(2)]),
  starAt('cy-star-8', stretchNicosia, quarter),
  starAt('cy-star-9', stretchNicosia, threeQuarter),
  starAt('cy-star-10', stretchPaphos, half),

  // Munten als broodkruimelspoor.
  ...coinLine('cy-coin-a', [-6, 1.6, -14], [6, 1.6, -14], 5),
  ...coinLine('cy-coin-b', [0, 2.4, 27], [0, 3.0, 34], 4),
  ...coinLine('cy-coin-c', [0, 4.4, 48], [0, 4.4, 55], 4),
  ...coinLine(
    'cy-coin-d',
    [0, 5.6, 65],
    [0, larnacaEndY + 1.3, larnacaEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine('cy-coin-e', [0, tileY + 1.2, tileZ(0)], [0, tileY + 1.2, tileZ(4)], 5),
  ...coinLine(
    'cy-coin-f',
    [0, tileY + 1.8, tileZ(4) + 11],
    [0, nicosiaEndY + 1.3, nicosiaEndZ - 5],
    Math.max(4, half),
  ),
  ...coinLine('cy-coin-g', [-4, finish.y + 1.5, finish.z - 2], [4, finish.y + 1.5, finish.z - 2], 4, 2),

  // Boven aan de ladders.
  collectible('cy-ladder-coin-0', 'coin', [5.6, atStage(stretchLarnaca, 1)[1] + 6.6, atStage(stretchLarnaca, 1)[2]], 8),
  collectible('cy-ladder-coin-1', 'coin', [5.6, atStage(stretchLarnaca, 8)[1] + 7.6, atStage(stretchLarnaca, 8)[2]], 8),
  collectible('cy-ladder-coin-2', 'coin', [-5.6, atStage(stretchNicosia, 11)[1] + 7.6, atStage(stretchNicosia, 11)[2]], 8),

  // Achter de geheime muren liggen extra munten. Wie ze vindt, verdient ze.
  collectible('cy-secret-coin-1', 'coin', [6.4, atStage(stretchLarnaca, 12)[1] + 1.2, atStage(stretchLarnaca, 12)[2]], 5),
  collectible('cy-secret-coin-2', 'coin', [-6.4, atStage(stretchNicosia, 6)[1] + 1.2, atStage(stretchNicosia, 6)[2]], 5),
  collectible('cy-secret-coin-3', 'coin', [6.4, atStage(stretchPaphos, 12)[1] + 1.2, atStage(stretchPaphos, 12)[2]], 5),
];

const props: PropDef[] = [
  // Larnaca: hotels en boulevard achter de startplek.
  prop('cy-hotel-1', 'housing', [-14, 0, -26], { scale: 2.2, color: '#f3e2c7', accent: '#d98f5a' }),
  prop('cy-hotel-2', 'housing', [14, 0, -26], { scale: 2.4, color: '#f7ead2', accent: '#c96f4a' }),
  prop('cy-hotel-3', 'housing', [-24, 0, -14], { scale: 1.8, color: '#efe0c4', accent: '#e0a458' }),
  prop('cy-sign-start', 'sign', [-5, 0, -14], { label: 'Larnaca', color: '#2f6f8f' }),
  prop('cy-flag', 'flag', [7, 0, -20], { color: SUN }),

  // Nicosia: de bufferzone met VN-blauwhelmen en Ledra Street.
  prop('cy-sign-nicosia', 'sign', [-5.5, p8.y + 0.5, p8.z + 3], {
    label: 'Nicosia',
    color: '#2f6f8f',
  }),
  prop('cy-sign-ledra', 'sign', [5.5, tileY + 0.3, tileZ(3)], {
    label: 'Ledra Street',
    color: '#4a7a4a',
  }),
  prop('cy-un-flag-1', 'flag', [-6.5, tileY + 0.3, tileZ(0)], { color: UN_BLUE }),
  prop('cy-un-flag-2', 'flag', [6.5, tileY + 0.3, tileZ(2)], { color: UN_BLUE }),
  prop('cy-un-flag-3', 'flag', [-6.5, tileY + 0.3, tileZ(4)], { color: UN_BLUE }),
  prop('cy-lamp-nic-1', 'lamp', [-5, p13.y + 0.5, p13.z], { color: WHITE }),
  prop('cy-lamp-nic-2', 'lamp', [5, p13.y + 0.5, p13.z], { color: WHITE }),

  // Paphos: de rots en het zeezicht.
  prop('cy-sign-paphos', 'sign', [-5.5, paphosStartY + 0.5, paphosStartZ - 3], {
    label: 'Paphos',
    color: '#8f6f2f',
  }),
  prop('cy-obelisk-aphrodite', 'obelisk', [0, finish.y + 0.5, finish.z + 7], {
    scale: 1.8,
    color: STONE,
    accent: SUN,
  }),

  // Decor blijft bewust buiten de loopcorridor (x tussen -8 en 8).
  ...scatterProps('cy-palm-l', 'palm', 7, { x: [-30, -9], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-palm-r', 'palm', 7, { x: [9, 30], z: [-26, 20], y: 0 }, { color: '#3f7d54' }),
  ...scatterProps('cy-parasol-l', 'parasol', 4, { x: [-22, -9], z: [2, 22], y: 0 }, { color: '#e4572e' }),
  ...scatterProps('cy-parasol-r', 'parasol', 4, { x: [9, 22], z: [2, 22], y: 0 }, { color: '#f2c14e' }),
  prop('cy-boat-1', 'boat', [-16, -1, 34], { scale: 1.4, color: '#f2f2f2', accent: '#2f6f8f' }),
  prop('cy-boat-2', 'boat', [18, -1, 52], { scale: 1.2, color: '#f7d08a', accent: '#c05746' }),
  prop('cy-boat-3', 'boat', [-20, -1, p14.z], { scale: 1.6, color: '#eaeaea', accent: '#c8102e' }),
  prop('cy-boat-4', 'boat', [-12, -1, finish.z - 6], { scale: 2, color: '#ffffff', accent: SEA_BLUE }),
];

export const CYPRUS_WORLD: WorldDefinition = {
  id: 'cyprus',
  name: 'Cyprus',
  subtitle: 'Larnaca, Nicosia en Paphos',
  order: 1,
  unlockedBy: null,
  description:
    'Van het strand van Larnaca, over de Groene Lijn in Nicosia met de VN-blauwhelmen, naar de Rots van Aphrodite bij Paphos.',
  flag: { direction: 'horizontal', bands: ['#ffffff', '#ffffff'], emblem: { color: '#d47600', shape: 'leaf' } },
  badgeId: 'badge-cyprus',
  stampLabel: 'LARNACA · CYPRUS',
  missionIds: [
    'cyprus-stars',
    'cyprus-checkpoint',
    'cyprus-quiz',
    'cyprus-harbour',
    'cyprus-talk-nikos',
    'cyprus-watch-vlog',
    'cyprus-talk-peter',
    'cyprus-expert-quiz',
    'cyprus-green-line',
    'cyprus-pier',
    'cyprus-cliffs',
    'cyprus-quiz-larnaca',
    'cyprus-quiz-nicosia',
    'cyprus-quiz-paphos',
    'cyprus-quiz-grieks',
    'cyprus-quiz-schildpadden',
    'cyprus-quiz-wetenschap',
    'cyprus-quiz-dieren',
    'cyprus-quiz-zoutmeer',
    'cyprus-quiz-getijden',
    'cyprus-quiz-zon',
    'cyprus-quiz-gebouwen',
    'cyprus-quiz-rekenen',
  ],
  quizIds: [
    'quiz-cyprus-larnaca',
    'quiz-cyprus-nicosia',
    'quiz-cyprus-paphos',
    'quiz-cyprus-1',
    'quiz-vlog-cyprus',
    'quiz-cyprus-2',
    'quiz-cyprus-grieks',
    'quiz-cyprus-schildpadden',
    'quiz-peter-wetenschap',
    'quiz-cyprus-dieren',
    'quiz-cyprus-zoutmeer',
    'quiz-cyprus-getijden',
    'quiz-cyprus-zon',
    'quiz-cyprus-gebouwen',
    'quiz-rekenen-cyprus',
  ],
  npcs: [
    { npcId: 'npc-nikos', position: [5, 0, -13], rotationY: Math.PI },
    // Peter staat bij het quizplein, vlak voor de zwaarste quiz.
    { npcId: 'npc-peter', position: [2.5, p13.y + 0.5, p13.z], rotationY: Math.PI },
  ],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'sea',
  sky: {
    top: '#2f8fd6',
    bottom: '#bfe9ff',
    fog: '#c8ecff',
    fogNear: 45,
    fogFar: 190,
    sunColor: '#fff3c4',
    ambient: 0.8,
    sunIntensity: 1.15,
    sunPosition: [40, 60, -20],
  },
  ground: {
    // Het strand loopt tot z = 30; daarna begint de zee en telt vallen.
    color: SAND,
    size: [76, 60],
    y: 0,
    water: { color: SEA_BLUE, y: -1.2 },
  },
  platforms,
  route,
  props,
  collectibles,
  checkpoints: [
    { id: 'cp-cyprus-1', position: [0, 3.5, 50], label: 'Strandvlag' },
    stageCheckpoint('cp-cyprus-pier-1', stretchLarnaca, 5, 'Pier, eerste post'),
    stageCheckpoint('cp-cyprus-pier-2', stretchLarnaca, 10, 'Pier, halverwege'),
    stageCheckpoint('cp-cyprus-pier-3', stretchLarnaca, 15, 'Pier, laatste post'),
    { id: 'cp-cyprus-2', position: [0, p6.y + 0.5, p6.z], label: 'Piervlag' },
    stageCheckpoint('cp-cyprus-muur-1', stretchNicosia, 5, 'Muur, eerste toren'),
    stageCheckpoint('cp-cyprus-muur-2', stretchNicosia, 10, 'Muur, halverwege'),
    stageCheckpoint('cp-cyprus-muur-3', stretchNicosia, 15, 'Muur, laatste toren'),
    { id: 'cp-cyprus-3', position: [0, p13.y + 0.5, p13.z], label: 'Muurvlag Nicosia' },
    {
      id: 'cp-cyprus-4',
      position: [0, paphosStartY + 0.5, paphosStartZ],
      label: 'Klifvlag Paphos',
    },
    stageCheckpoint('cp-cyprus-klif-1', stretchPaphos, 5, 'Klif, eerste richel'),
    stageCheckpoint('cp-cyprus-klif-2', stretchPaphos, 10, 'Klif, halverwege'),
    stageCheckpoint('cp-cyprus-klif-3', stretchPaphos, 15, 'Klif, laatste richel'),
  ],
  gates: [
    // Bij elk checkpoint onderweg staat een eigen quizpoort. Zo wordt er
    // steeds iets anders gevraagd in plaats van alles op één plek.
    stageGate('gate-cy-pier-1', stretchLarnaca, 5, 'Poort: beestjes', 'quiz-cyprus-dieren', '#6b4a2a'),
    stageGate('gate-cy-pier-2', stretchLarnaca, 10, 'Poort: het zoutmeer', 'quiz-cyprus-zoutmeer', '#f2f2f2'),
    stageGate('gate-cy-pier-3', stretchLarnaca, 15, 'Poort: rekenen', 'quiz-rekenen-cyprus', '#5c6470'),
    stageGate('gate-cy-muur-1', stretchNicosia, 5, 'Poort: Grieks', 'quiz-cyprus-grieks', '#2f6f8f'),
    stageGate('gate-cy-muur-2', stretchNicosia, 10, 'Poort: eb en vloed', 'quiz-cyprus-getijden', '#4fd1ff'),
    stageGate('gate-cy-muur-3', stretchNicosia, 15, 'Poort: bouwmeester', 'quiz-cyprus-gebouwen', '#c9b48c'),
    stageGate('gate-cy-klif-1', stretchPaphos, 5, 'Poort: schildpadden', 'quiz-cyprus-schildpadden', '#4f8f6f'),
    stageGate('gate-cy-klif-2', stretchPaphos, 10, 'Poort: de zon', 'quiz-cyprus-zon', '#ffd166'),
    stageGate('gate-cy-klif-3', stretchPaphos, 15, 'Poort: zwarte gaten', 'quiz-peter-wetenschap', '#3a3a5c'),

    // Aan het eind van elk hoofdstuk staat de grote hoofdstukpoort.
    {
      id: 'gate-cyprus-larnaca',
      position: [0, p6.y + 0.5, p6.z + 2.5],
      label: 'Poort van Larnaca',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-larnaca' },
      color: '#f4a259',
    },
    {
      id: 'gate-cyprus-nicosia',
      position: [0, tileY + 0.4, tileZ(TILE_COUNT - 1) + 3],
      label: 'Poort van de Groene Lijn',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-nicosia' },
      color: UN_BLUE,
    },
    {
      id: 'gate-cyprus-paphos',
      position: [0, paphosStartY + 0.5, paphosStartZ - 2.5],
      label: 'Poort van Paphos',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-paphos' },
      color: '#8f6f2f',
    },
    {
      id: 'gate-cyprus-quiz',
      position: [0, p13.y + 0.5, p13.z + 3],
      label: 'Quizpoort',
      requirement: { type: 'quiz', quizId: 'quiz-cyprus-1' },
      color: '#2f6f8f',
    },
    {
      id: 'gate-cyprus-finish',
      position: [0, finish.y + 0.5, finish.z + 5],
      label: 'Rotspoort',
      requirement: { type: 'collect', kind: 'star', amount: 10 },
      isFinish: true,
      color: SUN,
    },
  ],
  screens: [
    {
      id: 'screen-cyprus-boulevard',
      position: [-9, 0, -8],
      // Het scherm kijkt terug naar het strand, zodat Mats het ziet aankomen.
      rotationY: Math.PI + 0.4,
      label: 'Vlogscherm boulevard',
      mediaId: 'vlog-cyprus-intro',
      size: [6, 3.4],
    },
  ],
  completionReward: {
    xp: 150,
    coins: 50,
    badge: 'badge-cyprus',
    stamp: 'cyprus',
    unlockCountry: 'belgium',
    souvenir: 'souvenir-cyprus-shell',
  },
};
