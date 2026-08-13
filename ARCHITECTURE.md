# Architectuur

Dit document beschrijft hoe Mats Wereldreiziger in elkaar zit: de mappen, de
modules, hoe data door de app stroomt, waar de state leeft, hoe er gerenderd
wordt en hoe er wordt opgeslagen.

---

## 1. Uitgangspunten

Vier keuzes bepalen bijna alles in deze codebase:

1. **Content is data, geen code.** Werelden, missies, quizzen, NPC's en media
   zijn beschreven als getypeerde objecten. Een land of quiz toevoegen betekent
   data toevoegen, geen gameplay-code aanpassen.
2. **Eigen lichte physics.** Geen volledige physics-engine (Rapier, Cannon).
   Een blokkerige obby heeft alleen axis-aligned dozen nodig. Dat is snel op
   een tablet, geeft eerlijke hitboxen en is volledig te testen zonder browser.
3. **De gameloop raakt React niet aan.** Invoer en physics werken met gewone
   objecten en refs. React rendert de UI en de scene-opbouw; de 60 keer per
   seconde draaiende logica veroorzaakt geen re-renders.
4. **Alles blijft lokaal.** Geen server, geen account, geen netwerkverkeer
   behalve het laden van de app zelf.

---

## 2. Mappenstructuur

```
src/
  app/            App-shell, foutvangnet, service worker, PWA-manifest
  components/     Herbruikbare UI-bouwstenen (knop, overlay, vlag)
  data/           Typedefinities, badges, souvenirs, avataropties
  game/
    engine/       Canvas, scene, gameloop, audio, wereldgeometrie
    player/       Avatar-model en textuur-laden
    camera/       Volgcamera en invoer→wereldrichting
    controls/     Toetsenbord, aanraakbediening, gedeelde invoerstatus
    physics/      AABB-helpers, botswereld, speler-controller
    interactions/ Poortregels en 3D-objecten om mee te doen
  missions/       Missiedata en missie-engine
  quizzes/        Quizdata en quiz-overlay
  npc/            NPC-data (dialoogbomen) en dialoogvenster
  media/          Mediamanifest, IndexedDB-opslag, viewer, overlay
  state/          Zustand-stores en het voortgangsmodel
  ui/             Schermen, HUD, overlays, stijlen
  utils/          Wiskunde, opslag, platformdetectie, assets, WebGL
  worlds/         Wereldregister, builders en de drie landen
public/
  icons/          Gegenereerde app-iconen (npm run icons)
  content/        Foto's, video's, vlogs, thumbnails, avatarfoto
tests/            Vitest-testsuite
docs/             Aanvullende documentatie
scripts/          Iconengenerator
```

---

## 3. Modules

### 3.1 Data (`src/data/types.ts`)

Het hart van het project. Hier staan alle types: `WorldDefinition`,
`PlatformDef`, `MissionDef`, `QuizDef`, `NpcDef`, `MediaItem`, `AvatarConfig`,
`PlayerProgress`, en zo verder. Alles is `readonly` waar mogelijk, zodat
contentdata niet per ongeluk gemuteerd wordt.

### 3.2 Werelden (`src/worlds/`)

| Bestand | Rol |
|---------|-----|
| `builders.ts` | korte helpers (`staticPlatform`, `movingPlatform`, `bouncyPad`, …) zodat levels compact en foutloos te beschrijven zijn |
| `cyprus/`, `belgium/`, `egypt/` | één `WorldDefinition` per land |
| `index.ts` | register: `WORLDS`, `getWorld()`, `FIRST_WORLD_ID` |
| `WorldProps.tsx` | tekent decoratieve props (palmen, huisjes, piramides) |

Elke wereld beschrijft ook een `route`: de bedoelde volgorde van platformen.
Die wordt gebruikt door twee tests — een meetkundige haalbaarheidstest en een
autopilot die de wereld echt uitspeelt.

### 3.3 Physics (`src/game/physics/`)

- **`aabb.ts`** — overlaptests en rotatie rond de y-as.
- **`collisionWorld.ts`** — bouwt uit een `WorldDefinition` een lijst
  `SolidBody`'s, en werkt elke frame beweging, rotatie en verdwijnende tegels
  bij. Poorten zitten hier als onzichtbaar blokkeerblok in, dat open of dicht
  gezet wordt.
- **`characterController.ts`** — de speler. Kinematisch, geen krachten.

De stap-volgorde per frame:

1. meebewegen met het platform waar je op staat (ook draaiend);
2. horizontale snelheid richting de gewenste snelheid bewegen;
3. zwaartekracht, coyote time en jump buffer;
4. verticaal bewegen en botsen (**swept**: je landt alleen bovenop iets als je
   er van boven doorheen ging — zo plop je nooit bovenop een muur en schiet je
   nooit door een dun platform);
5. horizontaal bewegen en botsen (minimale-overlap-correctie, met automatische
   stap omhoog tot 0,42 zodat je niet op randjes blijft haken);
6. grondvoeler onder de voeten;
7. onder `killY` gevallen → respawn.

Kindvriendelijke details: coyote time (0,14 s), jump buffer (0,16 s), een iets
smallere hitbox dan het model, en springpads die altijd hun volle hoogte geven
ook als je de knop niet ingedrukt houdt.

### 3.4 Rendering (`src/game/engine/`)

- **`GameCanvas.tsx`** — de `<Canvas>`. Hier staan alle prestatieknoppen:
  pixelratio, antialiasing, schaduwen. In energiebesparende modus wordt op
  lagere resolutie en zonder schaduwen gerenderd.
- **`GameScene.tsx`** — één `useFrame` die de hele gameloop draait: invoer
  lezen, physics stappen, avatar en camera bijwerken, en 12× per seconde de
  interacties controleren.
- **`WorldGeometry.tsx`** — tekent grond, water en platformen. De meshes volgen
  exact de blokken uit de `CollisionWorld`, zodat wat je ziet gelijk is aan
  waar je op kunt staan.

Materialen zijn `meshLambertMaterial` (goedkoper dan standard/physical) en de
lichtsterktes worden met π geschaald omdat three.js vanaf r155 die factor niet
meer zelf toepast.

### 3.5 State (`src/state/`)

| Store | Bewaard? | Inhoud |
|-------|----------|--------|
| `useProgressStore` | ✅ localStorage | XP, level, munten, verzamelde items, checkpoints, missies, quizresultaten, stempels, badges, souvenirs, bekeken vlogs, avatar |
| `useSettingsStore` | ✅ localStorage | geluid, kwaliteit, toegankelijkheid, bediening |
| `useUiStore` | ❌ | welk scherm, welke wereld, welke overlay |
| `useSessionStore` | ❌ | respawnpunt, aantal keer gevallen, pauze, actieve interactie |
| `useNoticeStore` | ❌ | korte meldingen ("Nieuwe badge!") |
| `useLocalMediaStore` | ✅ IndexedDB | eigen foto's en video's |

`useProgressStore` is de enige plek waar voortgang verandert. Elke wijziging
loopt via één functie die daarna:

1. het level herberekent uit de XP;
2. **alle missies opnieuw evalueert** uit de voortgang;
3. beloningen uitkeert van missies die net voltooid zijn;
4. meldingen toont;
5. de opslag plant.

Missies worden dus *afgeleid*, niet apart bijgehouden. Daardoor kan de
voortgang nooit uit de pas lopen met wat de speler werkelijk gedaan heeft — en
oude savebestanden krijgen automatisch de juiste missiestatus.

### 3.6 UI (`src/ui/`)

Schermen worden gekozen op basis van `useUiStore.screen`; er is bewust **geen
router**. Dat scheelt een afhankelijkheid en werkt gegarandeerd goed onder het
GitHub Pages-subpad en offline in standalone-modus.

Overlays (pauze, quiz, dialoog, media, wereld voltooid) worden bovenop het spel
gerenderd. Zodra er een overlay open staat, pauzeert de gameloop.

---

## 4. Dataflow

### Van invoer tot beeld

```
toetsenbord / joystick
        │
        ▼
 inputState  (gewoon object, geen React)
        │
        ▼
 GameScene.useFrame ─── collisionWorld.update(dt)
        │                     │
        │                     ▼
        ├──────────► stepPlayer(state, input, world, dt)
        │                     │
        │                     ▼
        │            avatar-mesh + camera bijwerken
        │
        └──► runInteractions()  (12×/s)
                  │
                  ├─ verzamelen / checkpoint  → useProgressStore
                  ├─ poort open?              → interactionRules
                  └─ NPC / scherm / quiz      → useUiStore.openOverlay
```

### Van actie tot beloning

```
speler raakt ster aan
        │
        ▼
progress.collect(world, id)
        │
        ▼
applyChange()  ── level herberekenen
        │      ── evaluateAllMissions()
        │      ── beloningen van nieuwe voltooide missies
        │      ── pushNotice("Missie voltooid!")
        ▼
nieuwe state  →  React rendert HUD, kaart en paspoort opnieuw
        │
        ▼
scheduleSave()  →  localStorage (samengevoegd, 350 ms)
```

---

## 5. Opslag

**localStorage** (klein, synchroon):

- `mats-wereldreiziger:progress:v1` — de volledige voortgang
- `mats-wereldreiziger:settings:v1` — instellingen

Het opslaan is uitgesteld (350 ms) zodat er niet elke frame geschreven wordt.
Bij `visibilitychange`, `pagehide` en `beforeunload` wordt die wachtende
opslag meteen doorgeduwd, zodat er niets verloren gaat als de tablet
vergrendeld wordt.

**IndexedDB** (groot, asynchroon):

- database `mats-wereldreiziger`, store `media` — eigen foto's en video's

De inhoud wordt als `ArrayBuffer` bewaard en niet als `Blob`: niet elke
browserversie kan een Blob betrouwbaar in IndexedDB opslaan (oudere
iOS-Safari's zijn hier berucht om). Bij het lezen wordt er weer een Blob van
gemaakt.

Beide lagen zijn defensief: `src/utils/storage.ts` valt terug op geheugen als
localStorage geblokkeerd is (privémodus), en de media-store geeft lege lijsten
terug in plaats van te crashen.

### Migratie

`migrateProgress()` maakt van willekeurige opgeslagen data altijd een geldig
`PlayerProgress`. Onbekende landen worden weggefilterd, verkeerde types
vervangen door standaardwaarden. De game crasht nooit op een oud savebestand.

---

## 6. Prestaties

| Maatregel | Waar |
|-----------|------|
| Code splitting: three.js en de 3D-scene apart | `vite.config.ts`, `GameScreen.tsx` (lazy) |
| Lagere pixelratio + geen antialiasing in energiebesparende modus | `GameCanvas.tsx` |
| Schaduwen uit in energiebesparende modus | `GameCanvas.tsx`, `GameScene.tsx` |
| Goedkope materialen (`meshLambertMaterial`) | overal |
| Interacties 12×/s in plaats van elke frame | `GameScene.tsx` |
| Geen React-state in de gameloop | `inputState.ts`, refs |
| Video's nooit geprecached, `preload="none"` | `vite.config.ts`, `MediaViewer.tsx` |
| Mist beperkt de zichtafstand | per wereld in `sky` |
| `dt` begrensd op 1/30 s | `clampDelta()` |

---

## 7. Toegankelijkheid

Instellingen zetten `data-*`-attributen op `<html>`, waar de CSS op reageert:
grote tekst, hoog contrast, minder beweging. Verder: ondertiteling bij video,
geluid volledig uit te zetten, minder effecten, geen flitsende beelden, grote
raakvlakken (minimaal 60 px) en geen enkele interactie die hover vereist.

---

## 8. Uitbreiden

De architectuur is opgezet om te groeien. Zie **CONTENT-GUIDE.md** voor de
stappenplannen. In het kort:

- **Nieuw land** → nieuw bestand in `src/worlds/`, id toevoegen aan
  `CountryId`, registreren in `WORLDS`.
- **Nieuwe missie/quiz/NPC** → object toevoegen aan de betreffende datalijst.
- **Nieuw obstakeltype** → `PlatformKind` uitbreiden, gedrag toevoegen in
  `collisionWorld.ts` en een vorm in `WorldGeometry.tsx`.
- **Nieuw mediatype** → `MediaType` uitbreiden en `MediaViewer.tsx` aanvullen.

De tests in `tests/levels.test.ts` controleren automatisch dat alle
verwijzingen tussen data kloppen, dus een typefout in een id valt meteen op.
