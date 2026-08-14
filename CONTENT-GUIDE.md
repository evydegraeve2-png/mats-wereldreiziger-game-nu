# Content toevoegen

Alle content in Mats Wereldreiziger is **data**. Je hoeft dus geen
gameplay-code te schrijven om een foto, vlog, quiz, missie, NPC of zelfs een
heel nieuw land toe te voegen.

Na elke wijziging:

```bash
npm test          # controleert dat alle verwijzingen kloppen
npm run dev       # zelf bekijken
```

---

## 1. Een foto toevoegen

### Manier A — in de app (makkelijkst, geen code)

1. Open de game → **Foto's en vlogs** → **Toevoegen**.
2. Kies een bestand, geef het een titel en kies bij welk land het hoort.
3. **Opslaan op dit toestel.**

De foto blijft lokaal op dat toestel (IndexedDB) en gaat nooit naar internet.
Op een ander toestel of na het wissen van browsergegevens is hij weg.

### Manier B — in de repository (voor iedereen zichtbaar)

1. Zet het bestand in `public/content/photos/`, bijvoorbeeld
   `larnaca-strand.jpg`.
2. Zet eventueel een kleinere versie in `public/content/thumbnails/` met
   dezelfde naam.
3. Voeg onderaan de lijst in `src/media/mediaManifest.ts` toe:

```ts
{
  id: 'photo-larnaca-strand',          // uniek
  title: 'Op het strand van Larnaca',
  type: 'photo',
  country: 'cyprus',                    // of 'belgium' | 'egypt' | 'global'
  file: 'content/photos/larnaca-strand.jpg',
  thumbnail: 'content/thumbnails/larnaca-strand.jpg',
  description: 'Mats bouwt een zandkasteel.',
  visible: true,
},
```

> **Let op:** paden zijn relatief aan `public/` en beginnen **niet** met een
> `/`. Anders werken ze niet op GitHub Pages.

**Aanbevolen:** JPG of WebP, maximaal ~1600 px breed, onder 400 kB.

---

## 2. Een vlog toevoegen

1. Zet de video in `public/content/vlogs/`, bijvoorbeeld `cyprus-dag1.mp4`.
2. Zet een voorbeeldafbeelding in `public/content/thumbnails/`.
3. Voeg toe aan `src/media/mediaManifest.ts`:

```ts
{
  id: 'vlog-cyprus-dag1',
  title: 'Vlog: dag 1 op Cyprus',
  type: 'vlog',
  country: 'cyprus',
  file: 'content/vlogs/cyprus-dag1.mp4',
  thumbnail: 'content/thumbnails/cyprus-dag1.jpg',
  captions: 'content/vlogs/cyprus-dag1.nl.vtt',   // optioneel
  description: 'Mats laat het hotel en het strand zien.',
  missionId: 'cyprus-watch-vlog',                  // optioneel
  quizId: 'quiz-vlog-cyprus',                      // optioneel: vraag na de vlog
  visible: true,
},
```

**Aanbevolen:** MP4 (H.264 + AAC), 720p, onder 50 MB. Video's worden nooit
vooraf gedownload — pas als de speler op play drukt.

### Vlog op een scherm in de wereld

Wil je de vlog op een tv-scherm in het spel? Voeg in het wereldbestand
(`src/worlds/cyprus/index.ts`) toe aan `screens`:

```ts
{
  id: 'screen-cyprus-hotel',
  position: [6, 0, -4],
  rotationY: Math.PI,          // welke kant het scherm op kijkt
  label: 'Vlogscherm hotel',
  mediaId: 'vlog-cyprus-dag1', // moet in het mediamanifest staan
  size: [5.5, 3.2],
},
```

De speler loopt ernaartoe en drukt op `E` (of de actieknop).

### Ondertiteling

Maak een `.vtt`-bestand naast de video:

```
WEBVTT

00:00:00.000 --> 00:00:03.500
Hoi! Ik ben Mats en ik ben op Cyprus.
```

---

## 3. Een quiz toevoegen

Open `src/quizzes/quizData.ts` en voeg een object toe aan `QUIZZES`:

```ts
{
  id: 'quiz-cyprus-2',
  world: 'cyprus',
  title: 'Nog een Cyprus-quiz',
  intro: 'Nikos heeft nog een paar vragen!',
  reward: { xp: 50, coins: 20 },
  questions: [
    {
      id: 'cy2-q1',
      type: 'multiple-choice',
      prompt: 'Welke taal wordt er veel gesproken op Cyprus?',
      answers: [
        { id: 'a', label: 'Grieks', correct: true },
        { id: 'b', label: 'Zweeds', correct: false },
        { id: 'c', label: 'Japans', correct: false },
      ],
      hint: 'Cyprus ligt dicht bij Griekenland.',
      explanation: 'Op Cyprus wordt vooral Grieks gesproken.',
    },
  ],
},
```

Vraagtypes: `multiple-choice`, `true-false`, `answer-door`, `correct-tile`,
`image` (met `image:`), `after-vlog` (met `mediaId:`).

**Regels die de tests bewaken:** precies één juist antwoord, minstens twee
antwoorden, en altijd een `hint`.

Koppel de quiz daarna aan iets:

- aan de wereld: `quizIds: ['quiz-cyprus-1', 'quiz-cyprus-2']`
- aan een poort: `requirement: { type: 'quiz', quizId: 'quiz-cyprus-2' }`
- aan een NPC: `action: { type: 'start-quiz', quizId: 'quiz-cyprus-2' }`
- aan een vlog: `quizId` in het mediamanifest

**Bij een fout antwoord** krijgt de speler altijd de hint en mag hij opnieuw.
Er is geen tijdslimiet en geen straf — zo blijft het leuk.

---

## 4. Een missie toevoegen

Open `src/missions/missionData.ts`:

```ts
{
  id: 'cyprus-alle-munten',
  world: 'cyprus',
  order: 7,
  title: 'Alle munten',
  description: 'Verzamel alle 21 munten op Cyprus.',
  objective: { type: 'collect', target: 'coin', amount: 21 },
  reward: { xp: 120, coins: 40 },
},
```

Voeg het id daarna toe aan `missionIds` van de wereld in
`src/worlds/cyprus/index.ts`.

### Doeltypes

| `type` | `target` is | Voltooid wanneer |
|--------|-------------|------------------|
| `collect` | soort (`star`, `coin`, `waffle`, `scarab`) | genoeg opgeraapt in dat land |
| `find` | id van één collectible | dat ene object is opgeraapt |
| `reach` | id van een checkpoint of poort | daar geweest |
| `quiz` | quiz-id | quiz helemaal goed |
| `talk` | npc-id | met die NPC gepraat |
| `watch` | media-id | die vlog bekeken |
| `complete-obby` | land-id | dat land uitgespeeld |

### Beloningen

```ts
reward: {
  xp: 100,
  coins: 30,
  badge: 'badge-cyprus',          // uit src/data/badges.ts
  stamp: 'cyprus',                // paspoortstempel
  unlockCountry: 'belgium',       // volgend land vrijspelen
  souvenir: 'souvenir-cyprus-shell',
}
```

Missies worden automatisch geëvalueerd; je hoeft nergens "voltooid" te zetten.

---

## 5. Een NPC toevoegen

Open `src/npc/npcData.ts`:

```ts
{
  id: 'npc-elena',
  world: 'cyprus',
  name: 'Duikster Elena',
  role: 'Duikinstructeur',
  colors: { skin: '#e8b48c', shirt: '#1b7fa8', pants: '#25455e', hat: '#ffd166' },
  startNode: 'start',
  nodes: [
    {
      id: 'start',
      text: 'Hoi Mats! Wist je dat er onder water een scheepswrak ligt?',
      choices: [
        { label: 'Vertel meer!', action: { type: 'goto', node: 'wrak' } },
        { label: 'Doei!', action: { type: 'close' } },
      ],
    },
    {
      id: 'wrak',
      text: 'Het ligt vlak bij de kust. Duizenden vissen wonen erin!',
      choices: [
        { label: 'Wauw, bedankt!', action: { type: 'reward', reward: { xp: 20, coins: 5 } } },
        { label: 'Terug', action: { type: 'goto', node: 'start' } },
      ],
    },
  ],
},
```

Zet de NPC daarna in de wereld (`src/worlds/cyprus/index.ts`):

```ts
npcs: [
  { npcId: 'npc-nikos', position: [5, 0, -13], rotationY: Math.PI },
  { npcId: 'npc-elena', position: [-6, 0, -16], rotationY: Math.PI * 0.8 },
],
```

De `y` is de hoogte van de **grond** waarop de NPC staat.

### Dialoogacties

| Actie | Doet |
|-------|------|
| `close` | venster sluiten |
| `goto` | naar een andere dialoognode |
| `start-quiz` | quiz openen |
| `show-media` | foto of vlog tonen |
| `give-mission` | missiemelding tonen |
| `reward` | XP/munten geven (maar één keer per gesprek) |

---

## 6. Een nieuw land toevoegen

Stel je wilt **Italië** toevoegen na Egypte.

### Stap 1 — id registreren

In `src/data/types.ts`:

```ts
export type CountryId = 'cyprus' | 'belgium' | 'egypt' | 'italy';
```

### Stap 2 — het wereldbestand maken

Maak `src/worlds/italy/index.ts`. Neem `src/worlds/cyprus/index.ts` als
voorbeeld. De belangrijkste velden:

```ts
export const ITALY_WORLD: WorldDefinition = {
  id: 'italy',
  name: 'Italië',
  subtitle: 'Rome en de fontein',
  order: 4,
  unlockedBy: 'egypt',            // komt vrij na Egypte
  description: '…',
  flag: { direction: 'vertical', bands: ['#008C45', '#F4F5F0', '#CD212A'] },
  badgeId: 'badge-italy',
  stampLabel: 'ROME · ITALIË',
  missionIds: ['italy-…'],
  quizIds: ['quiz-italy-1'],
  npcs: [{ npcId: 'npc-…', position: [4, 0, -12] }],
  spawn: [0, 1.2, -18],
  killY: -8,
  ambience: 'city',
  sky: { /* kleuren, mist, zon */ },
  ground: { color: '#c9b48c', size: [70, 60], y: 0 },
  platforms,                       // met de builders uit worlds/builders.ts
  route,                           // volgorde van start naar finish
  props,
  collectibles,
  checkpoints: [{ id: 'cp-italy-1', position: [0, 3, 20], label: 'Fonteinvlag' }],
  gates: [ /* quizpoort + eindpoort */ ],
  screens: [],
  completionReward: { xp: 180, coins: 60, badge: 'badge-italy', stamp: 'italy' },
};
```

### Stap 3 — registreren

In `src/worlds/index.ts`:

```ts
import { ITALY_WORLD } from '@/worlds/italy';

export const WORLDS = [CYPRUS_WORLD, BELGIUM_WORLD, EGYPT_WORLD, ITALY_WORLD]
  .sort((a, b) => a.order - b.order);
```

### Stap 4 — Egypte laat Italië vrijspelen

In `src/worlds/egypt/index.ts` en in de bijbehorende eindmissie:

```ts
completionReward: { …, unlockCountry: 'italy' },
```

### Stap 5 — badge en souvenir

Voeg in `src/data/badges.ts` een `badge-italy` (en eventueel een souvenir) toe.

### Stap 6 — controleren

```bash
npm test
```

De tests controleren automatisch:

- of alle id's uniek zijn;
- of alle verwijzingen (missie → quiz → NPC → media) bestaan;
- of **elke sprong op de route haalbaar is** met de sprongkracht van de speler;
- of een autopilot de wereld daadwerkelijk van start tot finish kan spelen.

Falen die tests, dan is het level nog niet speelbaar. De foutmelding vertelt
precies bij welk platform het misgaat.

### Vuistregels voor leveldesign

| Wat | Waarde |
|-----|--------|
| Maximale sprongehoogte | 2,3 (houd ≤ 1,5 aan) |
| Maximale sprongafstand | 5,5 (houd ≤ 3,5 aan) |
| Automatisch opstapje | 0,42 |
| Prettige platformbreedte | 4–8 |
| Smalle brug | 1,6–2 breed |
| Springpad-kracht | 15 → ongeveer 4,3 hoog |

Meer hierover in [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md).

---

## 7. De echte foto van Mats

De avatar is nu een **origineel blokkerig ontwerp** met een getekend gezicht.
Er wordt bewust geen realistische gelijkenis gemaakt zolang er geen echte foto
beschikbaar is.

1. Zet een foto op:

   ```
   public/content/avatar/mats-reference.jpg
   ```

   Vierkant formaat (bv. 512×512), gezicht groot in beeld, onder 300 kB.

2. Start de game, ga naar **Avatar**. Onderaan verschijnt nu het blok
   *Echte foto van Mats*.

3. Kies **Foto gebruiken**. De foto komt op het gezichtsvlak van de avatar.

**Ontbreekt het bestand?** Dan gebruikt de game automatisch het getekende
gezicht. Er verschijnt geen foutmelding, er crasht niets, en in het
Avatar-scherm staat uitgelegd hoe je de foto alsnog toevoegt.

Zie ook `public/content/avatar/README.md`.

---

## 8. Het app-icoon vervangen

Het icoon wordt in code getekend door `scripts/generate-icons.mjs` (blauwe
lucht, wereldbol, gele rangerpet, vriendelijk gezicht — geen logo's van
derden).

- **Aanpassen:** wijzig de tekencode in `scripts/generate-icons.mjs` en draai
  `npm run icons`.
- **Vervangen door een foto-icoon:** zet je eigen PNG's met exact deze namen in
  `public/icons/`:
  `icon-192.png`, `icon-512.png`, `maskable-192.png`, `maskable-512.png`,
  `apple-touch-icon.png`. Draai daarna `npm run icons` **niet** meer, anders
  worden ze overschreven.

Houd bij maskable-iconen ongeveer 12% marge rond de randen aan, anders snijdt
Android het icoon af.
