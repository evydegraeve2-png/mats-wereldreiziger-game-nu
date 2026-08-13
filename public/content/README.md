# Contentmap

Alles in deze map wordt letterlijk meegekopieerd naar de gepubliceerde site.

```
public/content/
  photos/       jouw foto's        (.jpg / .png / .webp)
  videos/       losse video's      (.mp4)
  vlogs/        vlogs van Mats     (.mp4) + eventueel ondertiteling (.vtt)
  thumbnails/   voorbeeldafbeeldingen voor de galerij
  avatar/       mats-reference.jpg (optionele echte foto van Mats)
```

Na het toevoegen van een bestand moet je het ook aanmelden in
`src/media/mediaManifest.ts`. Zie `CONTENT-GUIDE.md` voor het
stappenplan.

> Ontbreekt een bestand? Geen probleem. De galerij toont dan een nette
> placeholder en de game blijft gewoon werken.
