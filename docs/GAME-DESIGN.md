# Gameplay-ontwerp

Achtergrond bij de keuzes in de gameplay: de getallen, de moeilijkheidsgraad en
hoe de levels zijn opgebouwd. Handig als je zelf een land wilt maken of de
besturing wilt bijstellen.

---

## 1. Bewegingswaarden

Alle waarden staan in `src/game/physics/characterController.ts`.

| Constante | Waarde | Betekenis |
|-----------|--------|-----------|
| `MOVE_SPEED` | 6,5 | loopsnelheid (eenheden per seconde) |
| `JUMP_SPEED` | 11 | startsnelheid van een sprong |
| `GRAVITY` | −26 | zwaartekracht |
| `TERMINAL_VELOCITY` | −34 | maximale valsnelheid |
| `GROUND_ACCEL` | 55 | versnelling op de grond |
| `AIR_ACCEL` | 26 | versnelling in de lucht |
| `COYOTE_TIME` | 0,14 s | nog kunnen springen net ná de rand |
| `JUMP_BUFFER_TIME` | 0,16 s | sprong onthouden die net vóór de landing werd ingedrukt |
| `STEP_HEIGHT` | 0,42 | randjes tot deze hoogte stap je automatisch op |
| `PLAYER_HALF_WIDTH` | 0,34 | halve breedte van de hitbox |
| `PLAYER_HALF_HEIGHT` | 0,8 | halve hoogte (speler is 1,6 hoog) |

Daaruit volgt:

- **Sprongehoogte** = 11² / (2 × 26) ≈ **2,33**
- **Zweeftijd** ≈ 0,85 s
- **Sprongafstand** ≈ 5,5

Het model van Mats is 1,75 hoog; de hitbox is 1,6 hoog en 0,68 breed. Bewust
iets kleiner dan wat je ziet: dat voelt eerlijker en voorkomt haken aan randen.

### Waarom dit prettig speelt voor een kind

- **Coyote time** — springen mag nog kort nadat je van een rand af bent gelopen.
- **Jump buffer** — te vroeg drukken telt gewoon mee.
- **Variabele sprong** — knop kort indrukken = lager, ingedrukt houden = hoger.
  Bij een springpad geldt dit níet: die geeft altijd zijn volle hoogte.
- **Automatisch opstapje** — je blijft nooit haken achter een drempeltje.
- **Vallen is goedkoop** — je verliest niets, je gaat gewoon terug naar het
  laatste checkpoint.

---

## 2. Vuistregels voor levels

| Wat | Veilige waarde | Absolute grens |
|-----|----------------|----------------|
| Hoogteverschil per sprong | ≤ 1,5 | 2,33 |
| Gat tussen platformen | ≤ 3,0 | 5,5 |
| Breedte van een gewoon platform | 4 – 8 | — |
| Breedte van een smalle brug | 1,6 – 2 | — |
| Kracht van een springpad | 15 (≈ 4,3 hoog) | — |
| Snelheid bewegend platform | 6 – 8 s per volledige heen-en-weer | — |
| Verdwijnende tegel | 0,9 s vertraging, 2,5 s terug | — |

De test `tests/levels.test.ts` bewaakt automatisch dat elke sprong op de route
binnen **70% van de maximale afstand** en **85% van de maximale hoogte** blijft.
Dat marge-percentage is er expres: het moet ook lukken als je niet perfect
timet.

---

## 3. Obstakels

| Type | Gedrag |
|------|--------|
| `static` | gewoon blok |
| `bridge` | smal blok; dunner, dus je moet rechtdoor lopen |
| `moving` | beweegt heen en weer, draagt de speler mee |
| `lift` | beweegt verticaal, draagt de speler mee |
| `rotating` | draait rond de y-as; duwt je opzij, je kunt er ook op staan |
| `vanishing` | verdwijnt kort nadat je erop staat, komt daarna terug |
| `bouncy` | lanceert je omhoog |
| `hazard` | aanraken = terug naar het checkpoint (nergens gebruikt, wel beschikbaar) |

Bewegende platformen gebruiken `smoothStep`-versoepeling: ze vertragen aan de
uiteinden, waardoor overstappen makkelijker is dan bij een constante snelheid.

Verdwijnende tegels worden bij een respawn allemaal teruggezet, zodat je nooit
vastloopt op een tegel die net weg was.

---

## 4. Opbouw van de drie werelden

Alle drie de routes lopen in de +z-richting, zodat de camera bij het starten
altijd de goede kant op kijkt (`spawnYaw` = π).

### Cyprus — de instapwereld

```
strand → lage opstap → pier → dek → bewegend vlot → CHECKPOINT
      → smalle brug → dek → SPRINGPAD → hoog dek (draaiende mast)
      → 4 verdwijnende planken → quizplein → QUIZPOORT
      → lift → havendek → HAVENPOORT (finish)
```

Introduceert in deze volgorde: lopen, opstapje, springen, bewegend platform,
smalle brug, springpad, draaiend obstakel, verdwijnende tegels, lift.

Het strand loopt door tot z = 30, dus de eerste paar meter kun je niet vallen.

### België — hoger en smaller

```
plein → trap (3 treden) → daken → TRAM (beweegt zijwaarts) → CHECKPOINT
      → dakgoot (smal) → dak met draaiende reclamezuil → SPRINGPAD
      → hoge toren → 3 losse dakpannen → quizdak → QUIZPOORT
      → tweede tram → lift → BOLLENTOREN (finish)
```

Het plein loopt door tot z = 29: val je van de eerste daken, dan land je zacht
op het plein en kun je gewoon opnieuw naar boven. Verderop is het echt leeg.

### Egypte — oriëntatie en geheugen

```
zandtreden → zwevende steen → tempelplateau → CHECKPOINT
      → DOOLHOF (4 muren, om beurten links/rechts open, draaiende steen)
      → 4 verdwijnende zandtegels → quizzaal → TEMPELPOORT
      → springpad → bovenverdieping → lift → SCHATKAMER (finish)
```

Het zand loopt door tot z = 37, dus onder het doolhof. Val je daar, dan sta je
gewoon weer in het zand.

Het doolhof heeft altijd een open weg: de muren laten om beurten links
(x ≈ −9) en rechts (x ≈ +9) een doorgang vrij. Fakkels staan bij de doorgangen
als aanwijzing. Drie van de vijf scarabeeën liggen in de doodlopende hoeken, om
te belonen dat je durft rond te kijken.

---

## 5. Moeilijkheidsopbouw

1. **Cyprus** leert alles, met veel vaste grond eronder.
2. **België** doet hetzelfde hoger, met smallere paden en echte leegte.
3. **Egypte** voegt oriëntatie toe: je moet nadenken over de weg, niet alleen
   over de sprong.

Binnen elke wereld staat het checkpoint kort vóór het eerste echt lastige stuk.

---

## 6. Beloningen

| Actie | Beloning |
|-------|----------|
| Munt | 1–2 munten |
| Ster / wafel / scarabee | 10 XP |
| Missie voltooien | 30–170 XP + 10–60 munten |
| Quiz helemaal goed | 60–70 XP + 25–30 munten |
| Land uitspelen | XP + munten + badge + paspoortstempel + souvenir + volgend land |

**Levels:** level *n* → *n+1* kost `200 + (n−1) × 100` XP. Level 2 komt dus
snel (200 XP), daarna wordt het rustig aan zwaarder.

---

## 7. Quizzen

Ontworpen om te leren, niet om te straffen:

- fout antwoord → vriendelijke hint, meteen opnieuw proberen;
- juist antwoord → korte uitleg waaróm het klopt;
- geen tijdslimiet, geen puntenaftrek, geen "game over";
- de quizpoort blokkeert de weg echt, maar je mag zo vaak proberen als je wilt.

---

## 8. Camera

| Instelling | Waarde |
|------------|--------|
| Afstand | 8,5 |
| Beeldhoek | 62° |
| Kantelbereik | −0,25 tot 1,05 rad |
| Draaisnelheid | 0,0055 rad per pixel (instelbaar) |

De camera trekt zichzelf naar voren als er een gebouw tussen zit (ray/AABB-test
tegen alle blokken), zodat je nooit "in" een muur kijkt.

Bij **Minder camerabeweging** volgt de camera strak in plaats van vloeiend, en
kantelt hij niet mee — prettig als je snel wagenziek wordt.

Decoratieve props (palmen, huizen) staan bewust buiten de loopcorridor, anders
kijk je van dichtbij door bladeren heen.
