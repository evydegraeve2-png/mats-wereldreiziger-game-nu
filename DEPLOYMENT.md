# Publiceren

De game wordt automatisch gepubliceerd naar GitHub Pages:

**<https://evydegraeve2-png.github.io/mats-wereldreiziger-game-nu/>**

---

## 1. Eenmalige instelling in GitHub

Dit hoeft maar één keer:

1. Ga naar de repository op GitHub.
2. **Settings** → **Pages**.
3. Zet bij **Source**: **GitHub Actions**.
   (Dus *niet* "Deploy from a branch".)
4. Klaar. Vanaf nu publiceert elke push naar `main` automatisch.

> Zonder deze instelling faalt de workflow met een foutmelding over
> ontbrekende Pages-rechten.

---

## 2. Hoe het werkt

`.github/workflows/deploy.yml` draait bij elke push naar `main`:

| Stap | Wat |
|------|-----|
| 1 | Code ophalen |
| 2 | Node.js 20 installeren (met npm-cache) |
| 3 | `npm ci` |
| 4 | `npx tsc -b` — typecheck |
| 5 | `npm run lint` |
| 6 | `npm test` |
| 7 | `npm run build` met `BASE_PATH=/mats-wereldreiziger-game-nu/` |
| 8 | `dist/` uploaden als Pages-artefact |
| 9 | Publiceren |

Faalt stap 4, 5 of 6, dan wordt er **niets** gepubliceerd. Zo komt een kapotte
versie nooit online.

Daarnaast draait `.github/workflows/ci.yml` bij pull requests en op andere
branches dezelfde controles, zonder te publiceren.

### Het base path

Dit is het belangrijkste detail bij GitHub Pages. De site staat niet op
`https://…github.io/` maar op `https://…github.io/mats-wereldreiziger-game-nu/`.

`vite.config.ts` leest daarvoor de omgevingsvariabele `BASE_PATH`:

```ts
const base = process.env.BASE_PATH ?? '/';
```

De workflow zet die automatisch op basis van de repositorynaam:

```yaml
env:
  BASE_PATH: /${{ github.event.repository.name }}/
```

Hernoem je de repository, dan klopt het pad dus vanzelf nog steeds.

Lokaal blijft `base` gewoon `/`, zodat `npm run dev` normaal werkt.

Alle verwijzingen naar bestanden in `public/` lopen via
`assetUrl()` (`src/utils/assets.ts`), die `import.meta.env.BASE_URL`
ervoor plakt. Gebruik die functie altijd — een hardgecodeerd `/content/...`
werkt lokaal wel, maar geeft op GitHub Pages een 404.

### `.nojekyll`

`public/.nojekyll` zorgt dat GitHub Pages de bestanden onaangeroerd serveert.
Zonder dat bestand negeert Jekyll mappen die met een underscore beginnen.

---

## 3. Zelf publiceren (handmatig)

Via **Actions** → *Build en publiceer naar GitHub Pages* → **Run workflow**.

Of lokaal controleren of de Pages-build klopt:

```bash
BASE_PATH=/mats-wereldreiziger-game-nu/ npm run build
BASE_PATH=/mats-wereldreiziger-game-nu/ npm run preview
# open http://localhost:4173/mats-wereldreiziger-game-nu/
```

---

## 4. Fouten oplossen

### Witte pagina, console vol 404's

De scripts worden op het verkeerde pad gezocht.

- Controleer dat de workflow `BASE_PATH` zet.
- Controleer dat de repositorynaam klopt met het pad in de URL.
- Draai lokaal de preview met `BASE_PATH` (zie hierboven) — reproduceert het
  probleem meestal meteen.

### "Get Pages site failed" / "Resource not accessible by integration"

GitHub Pages staat nog niet op **GitHub Actions** als bron. Zie stap 1.

### Foto's of vlogs geven 404

- Staat het bestand echt in `public/content/…`?
- Klopt de naam exact (hoofdlettergevoelig op de servers van GitHub)?
- Begint het pad in `mediaManifest.ts` **zonder** `/`?
  Goed: `content/photos/x.jpg` — fout: `/content/photos/x.jpg`.

### De oude versie blijft verschijnen

De service worker cachet de app. Oplossingen:

1. Sluit alle tabbladen van de game en open opnieuw.
2. Of: DevTools → **Application** → **Service Workers** → *Unregister*, daarna
   verversen.
3. Op tablet: de geïnstalleerde app sluiten en opnieuw openen.

De service worker staat op `autoUpdate`, dus normaal gesproken heb je binnen
één herstart de nieuwe versie.

### De workflow faalt op de tests

Draai ze lokaal:

```bash
npm ci
npx tsc -b && npm run lint && npm test
```

Falen er leveltests, dan is er een sprong onhaalbaar geworden. De melding
vertelt bij welk platform. Zie [CONTENT-GUIDE.md](CONTENT-GUIDE.md), §6.

### `npm ci` faalt

`package-lock.json` loopt uit de pas met `package.json`. Draai lokaal
`npm install` en commit de bijgewerkte `package-lock.json`.

---

## 5. Ergens anders publiceren

De build is volledig statisch — elke webserver volstaat.

- **Submap op een eigen server:** bouw met
  `BASE_PATH=/mijn-map/ npm run build` en kopieer `dist/` naar die map.
- **Eigen domein in de root:** bouw met `npm run build` (base `/`).
- **Belangrijk:** serveer over **HTTPS**. Zonder HTTPS werkt de service worker
  niet en is de app niet installeerbaar. (`localhost` is een uitzondering.)
- Stel de server zo in dat onbekende paden `index.html` teruggeven, zodat een
  ververste pagina niet op een 404 uitkomt.
