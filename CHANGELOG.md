# Wijzigingen

Alle noemenswaardige wijzigingen aan Mats Wereldreiziger.

---

## [1.0.0] — eerste speelbare versie

De game is compleet en speelbaar: drie werelden van start tot finish,
installeerbaar als app, met automatische publicatie naar GitHub Pages.

### Basis

- Projectopzet met Vite, TypeScript (strict), React 18 en React Three Fiber
- Modulaire mappenstructuur (`app`, `game`, `worlds`, `missions`, `quizzes`,
  `npc`, `media`, `state`, `ui`, `utils`)
- ESLint, Vitest en typecheck ingericht
- Foutvangnet: één kapotte component maakt het spel niet onbruikbaar

### Game-engine

- Eigen lichte AABB-physics in plaats van een volledige physics-engine
- Speler-controller met coyote time, jump buffer, variabele sprongehoogte en
  automatisch opstapje tot 0,42
- "Swept" botsingsdetectie: je landt alleen bovenop iets als je van boven kwam,
  en je schiet nooit door een dun platform heen
- Botswereld met bewegende, draaiende, verdwijnende en springende platformen
- Poorten die de doorgang echt blokkeren tot je aan de voorwaarde voldoet
- Volgcamera die zichzelf naar voren trekt bij obstakels
- Audio volledig live gegenereerd met de Web Audio API — geen audiobestanden

### Werelden

- **Cyprus (Larnaca)** — strand, zee, palmbomen, pier, bewegend vlot, smalle
  brug, springpad, verdwijnende planken, lift en havenpoort
- **België (Brussel)** — dakenobby, trams als bewegende platformen, dakgoot,
  losse dakpannen, bollentoren als eindpunt
- **Egypte** — woestijn, tempeldoolhof met fakkels, draaiende steen,
  verdwijnende zandtegels en een schatkamer
- Ontgrendeling: Cyprus → België → Egypte

### Missies en quizzen

- Data-driven missiesysteem met zeven doeltypes (`collect`, `reach`, `quiz`,
  `talk`, `watch`, `find`, `complete-obby`)
- Missies worden afgeleid uit de voortgang, dus ze kunnen nooit uit de pas lopen
- Data-driven quizsysteem met zes vraagtypes
- Kindvriendelijk: vriendelijke hint bij een fout antwoord, onbeperkt opnieuw
  proberen, geen straf
- Eén NPC per wereld met een configureerbare dialoogboom

### Voortgang

- XP, levels, munten, sterren, badges, paspoortstempels en souvenirs
- Digitaal paspoort met avatar, stempels, badges, souvenirs en
  voltooiingspercentage per land
- Korte, vrolijke meldingen ("Nieuwe badge!", "Wereld voltooid!")
- Automatische opslag in localStorage, meteen weggeschreven bij het sluiten
- Reset met bevestiging, optioneel inclusief eigen media
- Migratie van beschadigde of oude opgeslagen data

### Avatar

- Origineel blokkerig wereldreiziger-ontwerp met getekend gezicht
- Instelbaar: shirt, broek, schoenen, huid, pet of rangerhoed, rugzak en
  accessoire (camera, verrekijker, kompas, sjaal)
- Voorbereid op een echte foto via `public/content/avatar/mats-reference.jpg` —
  ontbreekt die, dan wordt de placeholder gebruikt zonder foutmelding

### Foto's en vlogs

- Twee bronnen: bestanden in de repository én eigen uploads
- Eigen media wordt lokaal in IndexedDB bewaard (als `ArrayBuffer`, wat ook op
  oudere iPad-Safari's werkt) en gaat nooit naar internet
- Galerij met filter per land, bekijken en verwijderen
- Vlogs te bekijken via een tv-scherm in de wereld, via een NPC en via de
  galerij, met optionele quizvraag erna
- Ondertiteling, volledig scherm en lazy loading; video's worden nooit vooraf
  gedownload
- Ontbrekende bestanden tonen een nette placeholder met het verwachte pad

### Bediening

- Desktop: WASD/pijltjes, spatie, `E`, muis slepen, `Esc`
- Tablet: virtuele joystick, grote spring- en actieknop, camera via aanraking
- Geen hover-afhankelijkheid, raakvlakken van minimaal 60 px
- Scrollen en zoomen tijdens het spelen uitgeschakeld
- Landscape als voorkeur, met een vriendelijke draai-hint

### PWA

- Manifest, service worker en offline werking
- Appnaam *Mats Wereldreiziger*, korte naam *Mats Reis*, standalone, landscape
- Zelfgetekende iconen (192, 512, maskable, apple-touch) — gegenereerd door
  `scripts/generate-icons.mjs`, zonder externe afhankelijkheden
- Video's bewust buiten de precache gehouden
- Installatie-uitleg in de app voor Android Chrome, Samsung Internet en iPad

### Toegankelijkheid en veiligheid

- Grote tekst, hoog contrast, minder camerabeweging, minder effecten,
  ondertiteling, geluid uit
- Geen flitsende beelden
- Geen chat, multiplayer, advertenties, tracking of aankopen; geen account

### Prestaties

- Standaardmodus en energiebesparende modus
- Code splitting: three.js en de 3D-scene worden pas geladen bij het spelen
- Lagere pixelratio en geen schaduwen in energiebesparende modus
- Interacties 12× per seconde in plaats van elke frame
- Geen React-state in de gameloop

### Publiceren

- GitHub Actions-workflow: typecheck, lint, tests en pas daarna publiceren
- Base path automatisch afgeleid van de repositorynaam
- Aparte controle-workflow voor pull requests

### Tests

143 geautomatiseerde tests, waaronder een autopilot die elke wereld echt
uitspeelt. Die autopilot vond tijdens de bouw vier echte fouten:

1. haken achter randjes van een paar centimeter;
2. bovenop een muur "ploppen" waar je tegenaan liep;
3. een springpad dat niet lanceerde als je er precies op landde;
4. een springpad dat maar een derde van zijn hoogte gaf.

### Documentatie

README, ARCHITECTURE, CONTENT-GUIDE, DEPLOYMENT, PWA-INSTALLATION, plus
`docs/GAME-DESIGN.md` en `docs/TESTING.md`.

---

## Bekende beperkingen

- **Nog geen echte foto's en vlogs.** De mappen, het manifest en de
  placeholders staan klaar; er staan alleen nog voorbeeldvermeldingen in
  `src/media/mediaManifest.ts`. Zie CONTENT-GUIDE.md.
- **Geen echte foto van Mats.** De avatar is een origineel ontwerp met een
  getekend gezicht. Er wordt bewust geen realistische gelijkenis nagemaakt
  zolang er geen foto is.
- **Voortgang is per toestel.** Er is geen account en geen synchronisatie —
  een bewuste keuze voor veiligheid en privacy.
- **Handmatig getest op desktop Chrome.** Android-tablet, Samsung Internet en
  iPad Safari zijn nog niet op echte hardware doorlopen; de checklist staat in
  `docs/TESTING.md`.
- **Muziek is eenvoudig.** De achtergrondmuziek is een rustige gegenereerde
  melodie. Rechtenvrije audiobestanden toevoegen kan later.
- **Geen level-editor.** Levels worden in TypeScript beschreven; de tests
  controleren wel automatisch of ze speelbaar blijven.
