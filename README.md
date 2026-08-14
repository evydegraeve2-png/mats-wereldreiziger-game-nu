# 🌍 Mats Wereldreiziger

Een kindvriendelijke 3D-browsergame waarin **Mats** als wereldreiziger landen
ontdekt: springen, verzamelen, quizzen en paspoortstempels verdienen.

Gemaakt voor een kind van ongeveer tien jaar, speelbaar op desktop, op een
Samsung Android-tablet en op iPad — en installeerbaar als app (PWA).

**Spelen:** <https://evydegraeve2-png.github.io/mats-wereldreiziger-game-nu/>

---

## Wat is het?

Een originele, blokkerige obby-game (hindernisbaan) met drie werelden:

| Land | Thema | Missie |
|------|-------|--------|
| 🇨🇾 **Cyprus** | Larnaca, strand, zee, palmbomen, haven | Verzamel 5 wereldsterren, activeer de checkpointvlag, los de quiz op en bereik de havenpoort |
| 🇧🇪 **België** | Brusselse daken, trams, wafels, bollentoren | Verzamel 5 wafels, los de quiz op en bereik de bollentoren |
| 🇪🇬 **Egypte** | Woestijn, piramide, tempeldoolhof, schatkamer | Vind 5 scarabeeën, ontsnap uit de piramide en bereik de schatkamer |

Cyprus is direct beschikbaar. België komt vrij na Cyprus, Egypte na België.

Verder: een digitaal paspoort met stempels en badges, een avatar-editor, een
galerij voor eigen foto's en vlogs, XP en levels, munten, en NPC's die missies
geven en quizzen starten.

### Veilig en persoonlijk

Geen chat, geen multiplayer, geen advertenties, geen tracking, geen aankopen,
geen account. Alle voortgang en alle eigen media blijven **lokaal op het
toestel**.

---

## Lokaal starten

Je hebt Node.js 20 of nieuwer nodig.

```bash
npm install     # eenmalig
npm run dev     # start op http://localhost:5173
```

## Bouwen

```bash
npm run build     # productiebuild in dist/
npm run preview   # de gemaakte build lokaal bekijken
```

Voor een build die klopt met GitHub Pages (subpad):

```bash
BASE_PATH=/mats-wereldreiziger-game-nu/ npm run build
BASE_PATH=/mats-wereldreiziger-game-nu/ npm run preview
# → http://localhost:4173/mats-wereldreiziger-game-nu/
```

## Controleren

```bash
npm test          # alle tests (vitest)
npm run lint      # eslint
npx tsc -b        # typecheck
npm run icons     # app-iconen opnieuw genereren
```

---

## Bediening

**Desktop**

| Toets | Actie |
|-------|-------|
| `W A S D` / pijltjes | lopen |
| `spatie` | springen (langer indrukken = hoger) |
| `E` | praten, quiz starten, vlog bekijken |
| muis slepen | camera draaien |
| `Esc` | pauze |

**Tablet / iPad**

- Linkerhelft van het scherm: virtuele joystick (verschijnt waar je hem aanraakt)
- Rechterhelft: slepen om de camera te draaien
- Rechtsonder: grote **Spring**-knop en (als er iets te doen is) een actieknop
- Rechtsboven: pauzeknop
- Liggende stand (landscape) speelt het fijnst; er verschijnt een vriendelijke
  hint als je tablet rechtop staat

---

## Installeren op tablet

Kort samengevat:

- **Samsung Android (Chrome):** menu (⋮) → *App installeren*
- **Samsung Internet:** menu → *Pagina toevoegen aan* → *Startscherm*
- **iPad (Safari):** Deel-knop → *Zet op beginscherm*

Het volledige stappenplan met schermuitleg staat in
**[PWA-INSTALLATION.md](PWA-INSTALLATION.md)**, en ook in de game zelf onder
*Installeren op tablet*.

---

## Eigen foto's en vlogs toevoegen

Er zijn twee manieren:

1. **In de app** — knop *Foto's en vlogs* → *Toevoegen*. Het bestand wordt
   lokaal in IndexedDB bewaard en gaat nooit naar internet.
2. **In de repository** — zet bestanden in `public/content/photos/`,
   `public/content/vlogs/` of `public/content/videos/` en meld ze aan in
   `src/media/mediaManifest.ts`.

Zie **[CONTENT-GUIDE.md](CONTENT-GUIDE.md)** voor het volledige stappenplan,
inclusief het toevoegen van quizzen, missies, NPC's en nieuwe landen.

### Echte foto van Mats

De avatar is nu een **origineel blokkerig ontwerp** met een getekend gezicht.
Er wordt bewust geen realistische gelijkenis nagemaakt zolang er geen echte
foto is.

Zet een foto op `public/content/avatar/mats-reference.jpg` (vierkant, bv.
512×512). Daarna verschijnt in het Avatar-scherm de knop *Foto gebruiken*.
Ontbreekt het bestand, dan blijft het getekende gezicht staan en crasht er
niets.

---

## Documentatie

| Bestand | Inhoud |
|---------|--------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | mappen, modules, dataflow, state, rendering, opslag |
| [CONTENT-GUIDE.md](CONTENT-GUIDE.md) | foto, vlog, quiz, missie, land en NPC toevoegen |
| [DEPLOYMENT.md](DEPLOYMENT.md) | GitHub Pages, workflow, build, fouten oplossen |
| [PWA-INSTALLATION.md](PWA-INSTALLATION.md) | installeren op Android, Samsung Internet en iPad |
| [CHANGELOG.md](CHANGELOG.md) | wat er per versie is gemaakt |
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | sprongafstanden, leveldesign, moeilijkheidsgraad |
| [docs/TESTING.md](docs/TESTING.md) | wat de tests dekken en hoe je handmatig test |

---

## Techniek

Vite · TypeScript (strict) · React 18 · React Three Fiber · three.js ·
Zustand · vite-plugin-pwa · Vitest + Testing Library

De physics is een eigen, lichte AABB-controller in plaats van een volledige
physics-engine. Dat is bewust: het is snel op een tablet, geeft eerlijke
hitboxen en levert voorspelbaar, blokkerig speelgedrag op. Zie
[ARCHITECTURE.md](ARCHITECTURE.md).

---

## Projectstatus

**Werkend en speelbaar.**

- ✅ Drie volledig speelbare werelden, van start tot finish getest
- ✅ Missies, quizzen, NPC's, checkpoints, paspoort, badges, XP en munten
- ✅ Avatar-editor met plaats voor een echte foto van Mats
- ✅ Foto- en vlogsysteem (repository + eigen uploads via IndexedDB)
- ✅ PWA: installeerbaar, offline speelbaar
- ✅ Automatische publicatie naar GitHub Pages
- ✅ 143 geautomatiseerde tests

**Nog toe te voegen door jullie zelf:**

- Echte foto's en vlogs van Mats (de mappen en de code staan klaar)
- Eventueel `public/content/avatar/mats-reference.jpg`

**Bekende beperkingen:** zie het einde van [CHANGELOG.md](CHANGELOG.md).

---

## Rechten en originaliteit

Deze game is volledig nieuw gemaakt voor dit project. Er is **geen** code,
grafisch materiaal, geluid of logo van derden gebruikt:

- Alle 3D-modellen zijn opgebouwd uit eenvoudige vormen in code.
- Alle iconen en vlaggen worden in code getekend (`scripts/generate-icons.mjs`,
  `src/components/FlagIcon.tsx`).
- Alle geluiden worden live gegenereerd met de Web Audio API
  (`src/game/engine/audio.ts`) — er zijn dus geen audiobestanden.
- De game is géén kopie van bestaande spellen en gebruikt geen beschermde
  personages, logo's of maps.
