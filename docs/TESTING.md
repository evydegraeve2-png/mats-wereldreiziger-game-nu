# Testen

```bash
npm test              # alles één keer
npm run test:watch    # blijft draaien tijdens het werken
npx tsc -b            # typecheck
npm run lint          # eslint
```

Alles draait op **Vitest** met **jsdom** en **@testing-library/react**.
IndexedDB wordt nagebootst met `fake-indexeddb`.

---

## Wat er gedekt wordt

| Bestand | Tests | Waakt over |
|---------|-------|-----------|
| `levels.test.ts` | 32 | leveldata: unieke id's, kloppende verwijzingen, haalbare sprongen, quizvragen, dialoogbomen, mediamanifest |
| `progress.test.ts` | 26 | nieuw spel, verder spelen, verzamelen, checkpoints, quizzen, poorten, missies, ontgrendelen, levels, opslag, reset, migratie |
| `ui.test.tsx` | 24 | startscherm, wereldkaart en vergrendeling, paspoort, quiz goed/fout, NPC-dialoog, instellingen, reset met bevestiging, meldingen |
| `pwa.test.ts` | 20 | manifest, iconbestanden, meta-tags, offline-fallback, contentmappen |
| `controls.test.tsx` | 16 | toetsenbord (WASD, spatie, E, Esc), aanraakbediening (joystick, knoppen), camera-omrekening |
| `physics.test.ts` | 12 | zwaartekracht, landen, springen, dubbelsprong voorkomen, springpad, muren, bewegende platformen, verdwijnende tegels, poorten, respawn |
| `media.test.ts` | 10 | media opslaan/lezen/verwijderen in IndexedDB, sortering, mediamanifest, `assetUrl` |
| `autopilot.test.ts` | 3 | **elke wereld wordt echt uitgespeeld** |

Totaal: **143 tests**.

---

## De autopilot-test

Dit is de belangrijkste test van het project.

Hij speelt elke wereld daadwerkelijk uit met dezelfde physics als het echte
spel. Een eenvoudige "robotspeler" loopt de route af: hij loopt naar het
volgende platform, wacht netjes aan de rand als er een gat is (bijvoorbeeld tot
een tram in de buurt is), springt als het doel hoger ligt, en begint opnieuw
bij het startpunt als hij toch valt.

Slaagt de test, dan is de wereld **echt** uitspeelbaar — niet alleen op papier.

Faalt hij, dan zegt de melding precies waar het misgaat:

```
Cyprus: de autopilot kwam tot doel 7/16 (vast bij "cy-p8")
na 400s en 3 poging(en).
```

Deze test heeft tijdens de bouw vier echte fouten gevonden die met gewone
unittests onzichtbaar bleven:

1. je bleef haken achter randjes van een paar centimeter (geen automatisch
   opstapje);
2. je kon bovenop een muur "ploppen" waar je tegenaan liep (de landingscontrole
   keek niet of je van bóven kwam);
3. een springpad lanceerde je niet als je er precies op landde (de
   grondvoeler negeerde het effect van het blok);
4. een springpad gaf maar een derde van zijn hoogte als je de springknop niet
   toevallig ingedrukt hield.

Voor het doolhof in Egypte staan er tussenpunten in de wereldbeschrijving
(`routeWaypoints`), zodat de autopilot weet welke doorgangen open zijn.

---

## De haalbaarheidstest

`levels.test.ts` rekent los van de physics na of elke sprong op de route
haalbaar is:

- horizontaal gat ≤ 70% van de maximale sprongafstand;
- hoogteverschil ≤ 85% van de maximale sprongehoogte (of van de kracht van het
  springpad waar je vandaan komt);
- bij bewegende platformen wordt de gunstigste stand meegerekend.

Dat is een snelle eerste zeef; de autopilot is het echte bewijs.

---

## Handmatig testen

Sommige dingen kun je alleen op een echt toestel goed beoordelen.

### Desktop (Chrome)

- [ ] Startscherm laadt; "Verder spelen" staat uit bij een leeg spel
- [ ] WASD en pijltjes lopen, spatie springt, muis draait de camera
- [ ] `E` opent NPC, quizpoort en vlogscherm
- [ ] `Esc` opent de pauze; "Terug naar checkpoint" werkt
- [ ] Vallen respawnt bij het checkpoint
- [ ] Wereld uitspelen geeft stempel, badge en het volgende land
- [ ] Verversen behoudt de voortgang

### Samsung Android-tablet (Chrome)

- [ ] Joystick verschijnt waar je de linkerhelft aanraakt
- [ ] Springknop en actieknop reageren direct (geen dubbeltik nodig)
- [ ] Camera draaien met de rechterhelft
- [ ] De pagina scrollt of zoomt niet tijdens het spelen
- [ ] Rechtop houden toont de draai-hint
- [ ] Installeren via menu → *App installeren*
- [ ] Na installatie: volledig scherm, en offline speelbaar
- [ ] Energiebesparende modus voelt vloeiender

### Samsung Internet

- [ ] Zelfde als hierboven
- [ ] Installeren via *Pagina toevoegen aan* → *Startscherm*

### iPad (Safari)

- [ ] Aanraakbediening werkt
- [ ] Geluid start pas na de eerste tik (dat hoort zo op iOS)
- [ ] Video's spelen inline af, niet automatisch op volledig scherm
- [ ] Installeren via Deel → *Zet op beginscherm*
- [ ] Na installatie: geen adresbalk, veilige marges (notch) kloppen
- [ ] Voortgang blijft bewaard na afsluiten

### Media

- [ ] Foto toevoegen via *Foto's en vlogs* → *Toevoegen*
- [ ] De foto verschijnt in de galerij en is te openen
- [ ] Verwijderen vraagt om bevestiging
- [ ] Een ontbrekend bestand uit `mediaManifest.ts` toont een nette placeholder
      (en geen foutmelding)

### Toegankelijkheid

- [ ] Grote tekst maakt alles leesbaar zonder dat de layout breekt
- [ ] Hoog contrast werkt op alle schermen
- [ ] Minder camerabeweging voelt rustiger
- [ ] Geluid uit maakt het echt stil

---

## Een test toevoegen

Zet nieuwe tests in `tests/` met de naam `*.test.ts` of `*.test.tsx`. Het pad
`@/` wijst naar `src/`. `tests/setup.ts` regelt jsdom, IndexedDB, een schone
localStorage per test en een canvas-stub (jsdom kan geen WebGL — de app valt
daardoor automatisch terug op de 2D-weergave).
