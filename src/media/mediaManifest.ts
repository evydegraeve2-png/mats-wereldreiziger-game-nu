import type { MediaItem } from '@/data/types';

/**
 * CONFIGURATIEBESTAND VOOR REPOSITORY-CONTENT
 * ===========================================
 *
 * Hier staan de foto's, video's en vlogs die als BESTAND in de repository
 * staan (map `public/content/...`). Media die de speler zelf toevoegt via de
 * app wordt niet hier, maar in IndexedDB bewaard (zie `src/media/localMedia.ts`).
 *
 * Een item toevoegen:
 *  1. Zet het bestand in public/content/photos|videos|vlogs/
 *  2. Zet (optioneel) een thumbnail in public/content/thumbnails/
 *  3. Voeg hieronder een object toe
 *  4. Zet `visible: true`
 *
 * Ontbrekende bestanden zijn NIET erg: de galerij toont dan een nette
 * placeholder en de game blijft gewoon werken.
 *
 * Zie CONTENT-GUIDE.md voor de volledige uitleg.
 */
export const MEDIA_MANIFEST: readonly MediaItem[] = [
  {
    id: 'photo-cyprus-beach',
    title: 'Strand van Larnaca',
    type: 'photo',
    country: 'cyprus',
    file: 'content/photos/cyprus-beach.jpg',
    thumbnail: 'content/thumbnails/cyprus-beach.jpg',
    description: 'Het strand met palmbomen langs de boulevard. (Voorbeeld: vervang door je eigen foto.)',
    visible: true,
  },
  {
    id: 'photo-cyprus-harbour',
    title: 'De haven',
    type: 'photo',
    country: 'cyprus',
    file: 'content/photos/cyprus-harbour.jpg',
    thumbnail: 'content/thumbnails/cyprus-harbour.jpg',
    description: 'Bootjes in de haven van Larnaca.',
    visible: true,
  },
  {
    id: 'vlog-cyprus-intro',
    title: 'Vlog: aankomst op Cyprus',
    type: 'vlog',
    country: 'cyprus',
    file: 'content/vlogs/cyprus-intro.mp4',
    thumbnail: 'content/thumbnails/cyprus-intro.jpg',
    captions: 'content/vlogs/cyprus-intro.nl.vtt',
    description: 'Mats vertelt over zijn aankomst in Larnaca.',
    missionId: 'cyprus-watch-vlog',
    quizId: 'quiz-vlog-cyprus',
    visible: true,
  },
  {
    id: 'photo-belgium-square',
    title: 'Het plein in Brussel',
    type: 'photo',
    country: 'belgium',
    file: 'content/photos/belgium-square.jpg',
    thumbnail: 'content/thumbnails/belgium-square.jpg',
    description: 'Oude huizen rond een groot plein.',
    visible: true,
  },
  {
    id: 'vlog-belgium-waffles',
    title: 'Vlog: wafels proeven',
    type: 'vlog',
    country: 'belgium',
    file: 'content/vlogs/belgium-waffles.mp4',
    thumbnail: 'content/thumbnails/belgium-waffles.jpg',
    description: 'Mats proeft een echte Belgische wafel.',
    visible: true,
  },
  {
    id: 'photo-egypt-pyramid',
    title: 'Bij de piramide',
    type: 'photo',
    country: 'egypt',
    file: 'content/photos/egypt-pyramid.jpg',
    thumbnail: 'content/thumbnails/egypt-pyramid.jpg',
    description: 'Een grote piramide in de woestijn.',
    visible: true,
  },
  {
    id: 'vlog-egypt-temple',
    title: 'Vlog: in de tempel',
    type: 'vlog',
    country: 'egypt',
    file: 'content/vlogs/egypt-temple.mp4',
    thumbnail: 'content/thumbnails/egypt-temple.jpg',
    description: 'Mats verkent een oude tempel.',
    visible: true,
  },
];

const MEDIA_BY_ID = new Map(MEDIA_MANIFEST.map((m) => [m.id, m]));

export function getMediaItem(id: string): MediaItem | undefined {
  return MEDIA_BY_ID.get(id);
}

export function getVisibleMedia(): MediaItem[] {
  return MEDIA_MANIFEST.filter((m) => m.visible);
}

export function getMediaForCountry(country: string): MediaItem[] {
  return MEDIA_MANIFEST.filter((m) => m.visible && (m.country === country || m.country === 'global'));
}
