/**
 * Centrale typedefinities voor Mats Wereldreiziger.
 *
 * Alles wat content is (werelden, missies, quizzen, NPC's, media) wordt
 * beschreven met deze types. Nieuwe content toevoegen = data toevoegen,
 * geen game-code aanpassen.
 */

/* ------------------------------------------------------------------ *
 * Basis
 * ------------------------------------------------------------------ */

/** Positie in de 3D-wereld: [x, y, z] met y = hoogte. */
export type Vec3 = readonly [number, number, number];

/** Afmeting van een blok: [breedte, hoogte, diepte]. */
export type Size3 = readonly [number, number, number];

export type CountryId =
  | 'cyprus'
  | 'belgium'
  | 'egypt'
  | 'croatia'
  | 'turkey'
  | 'france'
  | 'germany'
  | 'england';

/* ------------------------------------------------------------------ *
 * Wereld / level geometrie
 * ------------------------------------------------------------------ */

export type PlatformKind =
  | 'static' // gewoon blok
  | 'moving' // beweegt heen en weer tussen twee punten
  | 'rotating' // draait rond de y-as (draaiend obstakel)
  | 'vanishing' // verdwijnt kort nadat de speler erop staat
  | 'bridge' // smalle brug
  | 'lift' // beweegt verticaal
  | 'bouncy' // springpad
  | 'ladder' // doorloopbaar; met de springknop klim je omhoog
  | 'hazard'; // aanraken = respawn (bv. lava/water) - kindvriendelijk: enkel terug naar checkpoint

export interface MovingConfig {
  /** Eindpunt van de beweging (startpunt = position). */
  readonly to: Vec3;
  /** Volledige heen-en-weer tijd in seconden. */
  readonly duration: number;
  /** Faseverschuiving 0..1 zodat platformen niet synchroon lopen. */
  readonly phase?: number;
}

export interface RotatingConfig {
  /** Rotatiesnelheid in radialen per seconde. */
  readonly speed: number;
}

export interface VanishingConfig {
  /** Seconden voordat het blok verdwijnt nadat de speler het raakt. */
  readonly delay: number;
  /** Seconden voordat het blok terugkomt. */
  readonly respawn: number;
}

export interface BouncyConfig {
  /** Sprongsnelheid in eenheden per seconde. */
  readonly power: number;
}

export interface PlatformDef {
  readonly id: string;
  readonly kind: PlatformKind;
  /** Middelpunt van het blok. */
  readonly position: Vec3;
  readonly size: Size3;
  readonly color: string;
  /** Optioneel: tweede kleur voor accent/rand. */
  readonly accent?: string;
  readonly moving?: MovingConfig;
  readonly rotating?: RotatingConfig;
  readonly vanishing?: VanishingConfig;
  readonly bouncy?: BouncyConfig;
  /** Puur decoratief: geen botsing. */
  readonly decorative?: boolean;
}

/** Decoratieve props zoals palmbomen, huisjes, piramides. */
export type PropKind =
  | 'palm'
  | 'parasol'
  | 'boat'
  | 'housing' // blokkerig huisje
  | 'lamp'
  | 'flag'
  | 'pyramid'
  | 'obelisk'
  | 'torch'
  | 'cactus'
  | 'waffle-stand'
  | 'atomium'
  | 'eiffel' // ijzeren toren met vier poten en een spits
  | 'clocktower' // hoge toren met een wijzerplaat, zoals Big Ben
  | 'gate' // twee zuilen met een balk erover, zoals een triomfpoort
  | 'windmill' // molen met vier wieken
  | 'sign';

export interface PropDef {
  readonly id: string;
  readonly kind: PropKind;
  readonly position: Vec3;
  readonly rotationY?: number;
  readonly scale?: number;
  readonly color?: string;
  readonly accent?: string;
  /** Tekst voor 'sign'-props. */
  readonly label?: string;
}

export type CollectibleKind = 'star' | 'coin' | 'waffle' | 'scarab' | 'souvenir';

export interface CollectibleDef {
  readonly id: string;
  readonly kind: CollectibleKind;
  readonly position: Vec3;
  /** Waarde: sterren = 1, munten kunnen meer waard zijn. */
  readonly value?: number;
}

export interface CheckpointDef {
  readonly id: string;
  readonly position: Vec3;
  readonly label: string;
}

/** Een poort die pas opengaat als aan een voorwaarde voldaan is. */
export type GateRequirement =
  | { readonly type: 'quiz'; readonly quizId: string }
  | { readonly type: 'collect'; readonly kind: CollectibleKind; readonly amount: number }
  | { readonly type: 'none' };

export interface GateDef {
  readonly id: string;
  readonly position: Vec3;
  readonly rotationY?: number;
  readonly label: string;
  readonly requirement: GateRequirement;
  /** true = dit is de eindpoort van de wereld. */
  readonly isFinish?: boolean;
  readonly color?: string;
}

/** Scherm in de wereld waarop een vlog/foto getoond wordt. */
export interface ScreenDef {
  readonly id: string;
  readonly position: Vec3;
  readonly rotationY?: number;
  readonly label: string;
  /** Verwijst naar een media-item id. */
  readonly mediaId: string;
  readonly size?: readonly [number, number];
}

export interface NpcPlacement {
  readonly npcId: string;
  readonly position: Vec3;
  readonly rotationY?: number;
}

export interface SkyConfig {
  readonly top: string;
  readonly bottom: string;
  readonly fog: string;
  readonly fogNear: number;
  readonly fogFar: number;
  readonly sunColor: string;
  readonly ambient: number;
  readonly sunIntensity: number;
  readonly sunPosition: Vec3;
}

export interface GroundConfig {
  readonly color: string;
  /** [breedte (x), diepte (z)] van het beloopbare grondvlak, gecentreerd op x=0,z=0. */
  readonly size: readonly [number, number];
  /** Hoogte van de bovenkant van de vloer. */
  readonly y: number;
  /** Optioneel watervlak (zee): puur decoratief, geen botsing. */
  readonly water?: { readonly color: string; readonly y: number };
}

export interface WorldDefinition {
  readonly id: CountryId;
  readonly name: string;
  readonly subtitle: string;
  /** Vlag als emoji-vrije, zelfgetekende kleurbanden. */
  readonly flag: FlagDef;
  readonly order: number;
  /** Wereld die eerst voltooid moet zijn; null = direct beschikbaar. */
  readonly unlockedBy: CountryId | null;
  readonly description: string;
  readonly badgeId: string;
  readonly stampLabel: string;
  readonly missionIds: readonly string[];
  readonly quizIds: readonly string[];
  readonly npcs: readonly NpcPlacement[];
  readonly spawn: Vec3;
  /**
   * Camerahoek bij het starten, in radialen. Bepaalt welke kant de speler
   * op kijkt. Math.PI = kijkrichting +z (alle huidige werelden lopen die
   * kant op). Weglaten = Math.PI.
   */
  readonly spawnYaw?: number;
  /** Onder deze y-waarde respawnt de speler. */
  readonly killY: number;
  readonly sky: SkyConfig;
  readonly ground: GroundConfig;
  readonly platforms: readonly PlatformDef[];
  /**
   * De bedoelde volgorde van platformen van start tot finish.
   * Wordt gebruikt door de leveltest om te controleren dat elke sprong
   * haalbaar is (zie tests/levels.test.ts).
   */
  readonly route: readonly string[];
  /**
   * Extra tussenpunten die vóór een platform uit `route` bezocht moeten
   * worden. Nodig waar de weg niet rechtdoor loopt, zoals het doolhof in
   * Egypte. De autopilot-test loopt deze punten af.
   */
  readonly routeWaypoints?: Readonly<Record<string, readonly Vec3[]>>;
  readonly props: readonly PropDef[];
  readonly collectibles: readonly CollectibleDef[];
  readonly checkpoints: readonly CheckpointDef[];
  readonly gates: readonly GateDef[];
  readonly screens: readonly ScreenDef[];
  readonly ambience: AmbienceKind;
  /** Beloning bij het voltooien van de wereld. */
  readonly completionReward: Reward;
}

export type AmbienceKind = 'sea' | 'city' | 'desert';

/** Zelfgetekende vlag: horizontale of verticale banden + optioneel embleem. */
export interface FlagDef {
  readonly direction: 'horizontal' | 'vertical';
  readonly bands: readonly string[];
  readonly emblem?: { readonly color: string; readonly shape: 'circle' | 'leaf' | 'star' };
}

/* ------------------------------------------------------------------ *
 * Missies
 * ------------------------------------------------------------------ */

export type MissionObjectiveType =
  | 'collect'
  | 'reach'
  | 'quiz'
  | 'talk'
  | 'watch'
  | 'find'
  | 'complete-obby';

export interface MissionObjective {
  readonly type: MissionObjectiveType;
  /** Welke collectible / checkpoint / quiz / npc / media het betreft. */
  readonly target: string;
  /** Vereiste hoeveelheid (default 1). */
  readonly amount: number;
}

export interface MissionDef {
  readonly id: string;
  readonly world: CountryId;
  readonly title: string;
  readonly description: string;
  readonly objective: MissionObjective;
  readonly reward: Reward;
  /** Volgorde in de missielijst. */
  readonly order: number;
  /** Optioneel: pas zichtbaar na deze missie. */
  readonly requiresMission?: string;
}

export type MissionStatus = 'locked' | 'active' | 'completed';

export interface MissionState {
  readonly id: string;
  readonly progress: number;
  readonly status: MissionStatus;
}

/* ------------------------------------------------------------------ *
 * Quizzen
 * ------------------------------------------------------------------ */

export type QuizQuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'answer-door'
  | 'correct-tile'
  | 'image'
  | 'after-vlog';

export interface QuizAnswer {
  readonly id: string;
  readonly label: string;
  readonly correct: boolean;
}

export interface QuizQuestion {
  readonly id: string;
  readonly type: QuizQuestionType;
  readonly prompt: string;
  readonly answers: readonly QuizAnswer[];
  /** Vriendelijke hint bij een fout antwoord. */
  readonly hint: string;
  /** Uitleg na een juist antwoord. */
  readonly explanation?: string;
  /** Voor 'image'-vragen: pad of media-id. */
  readonly image?: string;
  /** Voor 'after-vlog'-vragen: welke vlog hoort erbij. */
  readonly mediaId?: string;
}

export interface QuizDef {
  readonly id: string;
  readonly world: CountryId;
  readonly title: string;
  readonly intro: string;
  readonly questions: readonly QuizQuestion[];
  readonly reward: Reward;
}

export interface QuizResult {
  readonly quizId: string;
  readonly correct: number;
  readonly total: number;
  readonly attempts: number;
  readonly completedAt: number;
}

/* ------------------------------------------------------------------ *
 * NPC's en dialoog
 * ------------------------------------------------------------------ */

export type DialogAction =
  | { readonly type: 'close' }
  | { readonly type: 'goto'; readonly node: string }
  | { readonly type: 'start-quiz'; readonly quizId: string }
  | { readonly type: 'show-media'; readonly mediaId: string }
  | { readonly type: 'give-mission'; readonly missionId: string }
  | { readonly type: 'reward'; readonly reward: Reward };

export interface DialogChoice {
  readonly label: string;
  readonly action: DialogAction;
}

export interface DialogNode {
  readonly id: string;
  readonly text: string;
  readonly choices: readonly DialogChoice[];
}

export interface NpcDef {
  readonly id: string;
  readonly world: CountryId;
  readonly name: string;
  readonly role: string;
  /** Kleuren voor de blokkerige NPC. */
  readonly colors: {
    readonly skin: string;
    readonly shirt: string;
    readonly pants: string;
    readonly hat?: string;
  };
  readonly startNode: string;
  readonly nodes: readonly DialogNode[];
}

/* ------------------------------------------------------------------ *
 * Beloningen en voortgang
 * ------------------------------------------------------------------ */

export interface Reward {
  readonly xp?: number;
  readonly coins?: number;
  readonly stars?: number;
  readonly badge?: string;
  readonly stamp?: CountryId;
  readonly unlockCountry?: CountryId;
  readonly outfit?: string;
  readonly accessory?: string;
  readonly souvenir?: string;
}

export interface BadgeDef {
  readonly id: string;
  readonly world: CountryId | 'global';
  readonly title: string;
  readonly description: string;
  readonly color: string;
  readonly icon: 'star' | 'sun' | 'waffle' | 'pyramid' | 'globe' | 'camera';
}

export interface SouvenirDef {
  readonly id: string;
  readonly world: CountryId;
  readonly title: string;
  readonly description: string;
  readonly color: string;
}

/* ------------------------------------------------------------------ *
 * Media
 * ------------------------------------------------------------------ */

export type MediaType = 'photo' | 'video' | 'vlog';

/** Media die als bestand in de repository staat (public/content/...). */
export interface MediaItem {
  readonly id: string;
  readonly title: string;
  readonly type: MediaType;
  readonly country: CountryId | 'global';
  /** Pad relatief aan public/, bv. "content/photos/larnaca.jpg". */
  readonly file: string;
  readonly thumbnail?: string;
  readonly description: string;
  readonly missionId?: string;
  readonly quizId?: string;
  readonly visible: boolean;
  /** Ondertitelbestand (WebVTT), relatief aan public/. */
  readonly captions?: string;
  readonly durationSeconds?: number;
}

/** Media die de speler zelf toevoegde; blob leeft in IndexedDB. */
export interface LocalMediaItem {
  readonly id: string;
  readonly title: string;
  readonly type: MediaType;
  readonly country: CountryId | 'global';
  readonly description: string;
  readonly mimeType: string;
  readonly size: number;
  readonly createdAt: number;
}

/**
 * Volledige record zoals opgeslagen in IndexedDB.
 * De inhoud staat als ArrayBuffer opgeslagen; zie src/media/localMediaDb.ts.
 */
export interface LocalMediaRecord extends LocalMediaItem {
  readonly data: ArrayBuffer;
}

/* ------------------------------------------------------------------ *
 * Avatar
 * ------------------------------------------------------------------ */

export interface AvatarConfig {
  readonly shirtColor: string;
  readonly pantsColor: string;
  readonly shoesColor: string;
  readonly skinColor: string;
  readonly headwear: 'none' | 'cap' | 'ranger-hat';
  readonly headwearColor: string;
  readonly backpack: boolean;
  readonly backpackColor: string;
  readonly accessory: 'none' | 'camera' | 'binoculars' | 'compass' | 'scarf';
  /** Toon de echte foto van Mats op het gezichtsvlak (indien aanwezig). */
  readonly usePhotoFace: boolean;
}

/* ------------------------------------------------------------------ *
 * Instellingen
 * ------------------------------------------------------------------ */

export type QualityMode = 'standard' | 'battery-saver';

export interface SettingsState {
  readonly musicVolume: number;
  readonly sfxVolume: number;
  readonly muted: boolean;
  readonly quality: QualityMode;
  readonly reducedMotion: boolean;
  readonly reducedEffects: boolean;
  readonly largeText: boolean;
  readonly highContrast: boolean;
  readonly subtitles: boolean;
  readonly showTouchControls: 'auto' | 'always' | 'never';
  readonly cameraSensitivity: number;
  readonly invertCameraX: boolean;
  /**
   * Shift lock: Mats kijkt altijd dezelfde kant op als de camera in plaats
   * van de kant waar hij heen loopt. Maakt zijwaarts mikken veel precieser
   * op smalle balken.
   */
  readonly shiftLock: boolean;
}

/* ------------------------------------------------------------------ *
 * Opgeslagen spelvoortgang
 * ------------------------------------------------------------------ */

export interface WorldProgress {
  readonly visited: boolean;
  readonly completed: boolean;
  /** Id's van opgeraapte collectibles (sterren, munten, wafels, scarabeeën). */
  readonly collected: string[];
  /** Id's van bereikte checkpoints en poorten. */
  readonly reached: string[];
  /** Id's van NPC's waarmee gepraat is. */
  readonly talked: string[];
  readonly checkpointId: string | null;
  readonly bestTimeSeconds: number | null;
}

export interface PlayerProgress {
  readonly version: number;
  readonly playerName: string;
  readonly xp: number;
  readonly level: number;
  readonly coins: number;
  readonly lastWorld: CountryId | null;
  readonly unlockedCountries: CountryId[];
  readonly worlds: Record<CountryId, WorldProgress>;
  readonly missions: Record<string, MissionState>;
  readonly quizResults: Record<string, QuizResult>;
  readonly stamps: CountryId[];
  readonly badges: string[];
  readonly souvenirs: string[];
  readonly watchedMedia: string[];
  readonly outfits: string[];
  readonly accessories: string[];
  readonly avatar: AvatarConfig;
  readonly createdAt: number;
  readonly updatedAt: number;
}
