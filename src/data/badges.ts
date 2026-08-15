import type { BadgeDef, SouvenirDef } from '@/data/types';

export const BADGES: readonly BadgeDef[] = [
  {
    id: 'badge-cyprus',
    world: 'cyprus',
    title: 'Zonnereiziger',
    description: 'Je hebt Larnaca op Cyprus volledig verkend.',
    color: '#f4a259',
    icon: 'sun',
  },
  {
    id: 'badge-belgium',
    world: 'belgium',
    title: 'Dakenklimmer',
    description: 'Je hebt de daken van Brussel bedwongen.',
    color: '#c8102e',
    icon: 'waffle',
  },
  {
    id: 'badge-egypt',
    world: 'egypt',
    title: 'Schatzoeker',
    description: 'Je vond de schatkamer in de piramide.',
    color: '#e0b83c',
    icon: 'pyramid',
  },
  {
    id: 'badge-croatia',
    world: 'croatia',
    title: 'Muurwandelaar',
    description: 'Je liep met mama Evy over de muren van Dubrovnik tot aan het paleis van Split.',
    color: '#c8102e',
    icon: 'star',
  },
  {
    id: 'badge-turkey',
    world: 'turkey',
    title: 'Ballonvaarder',
    description: 'Je klom met papa Bruno naar de luchtballonnen van Cappadocië.',
    color: '#e30a17',
    icon: 'sun',
  },
  {
    id: 'badge-france',
    world: 'france',
    title: 'Dakenspringer',
    description: 'Van de daken van Parijs tot de lavendel van de Provence.',
    color: '#0055a4',
    icon: 'star',
  },
  {
    id: 'badge-germany',
    world: 'germany',
    title: 'Woudloper',
    description: 'Berlijn, de burchten van de Rijn en het Zwarte Woud bedwongen.',
    color: '#ffce00',
    icon: 'star',
  },
  {
    id: 'badge-england',
    world: 'england',
    title: 'Klifklimmer',
    description: 'Van Londen via Stonehenge naar de witte kliffen van Dover.',
    color: '#cf142b',
    icon: 'globe',
  },
  {
    id: 'badge-world-traveller',
    world: 'global',
    title: 'Wereldreiziger',
    description: 'Je hebt alle landen voltooid. Petje af, Mats!',
    color: '#4fb286',
    icon: 'globe',
  },
  {
    id: 'badge-reporter',
    world: 'global',
    title: 'Reisreporter',
    description: 'Je hebt je eerste eigen foto of vlog toegevoegd.',
    color: '#7b6cd9',
    icon: 'camera',
  },
];

const BADGE_BY_ID = new Map(BADGES.map((b) => [b.id, b]));

export function getBadge(id: string): BadgeDef | undefined {
  return BADGE_BY_ID.get(id);
}

export const SOUVENIRS: readonly SouvenirDef[] = [
  {
    id: 'souvenir-cyprus-shell',
    world: 'cyprus',
    title: 'Schelp van Larnaca',
    description: 'Gevonden op het strand, ruikt nog naar zee.',
    color: '#f7e3c6',
  },
  {
    id: 'souvenir-cyprus-rekenmachine',
    world: 'cyprus',
    title: 'Rekenmachine van Nikos',
    description: 'Hij zei erbij: "Gebruik hem pas als je het zelf geprobeerd hebt."',
    color: '#5c6470',
  },
  {
    id: 'souvenir-cyprus-sleutelsteen',
    world: 'cyprus',
    title: 'Sleutelsteen',
    description:
      'Het steentje bovenin een boog. Haal je hem weg, dan valt alles om — nu weet je waarom.',
    color: '#c9b48c',
  },
  {
    id: 'souvenir-cyprus-kakkerlak',
    world: 'cyprus',
    title: 'Kakkerlakkenbadge',
    description: 'Voor wie durfde te kijken in plaats van te gillen. 300 miljoen jaar respect.',
    color: '#6b4a2a',
  },
  {
    id: 'souvenir-cyprus-zoutkristal',
    world: 'cyprus',
    title: 'Zoutkristal',
    description: 'Van de witte korst op het drooggevallen zoutmeer van Larnaca.',
    color: '#f2f2f2',
  },
  {
    id: 'souvenir-cyprus-alfabet',
    world: 'cyprus',
    title: 'Grieks naamkaartje',
    description: 'Je eigen naam in Griekse letters: Μάτς. Geschreven door Nikos.',
    color: '#2f6f8f',
  },
  {
    id: 'souvenir-cyprus-schildpad',
    world: 'cyprus',
    title: 'Schildpadspoor',
    description: 'Een afdruk uit het zand van Lara Bay, van een schildpad op weg naar zee.',
    color: '#4f8f6f',
  },
  {
    id: 'souvenir-cyprus-sterrenkaart',
    world: 'cyprus',
    title: 'Sterrenkaart van Peter',
    description: 'Met een zwart gat erop getekend, en de opmerking: "hier komt zelfs licht niet uit".',
    color: '#3a3a5c',
  },
  {
    id: 'souvenir-cyprus-aphrodite',
    world: 'cyprus',
    title: 'Kiezel van Aphrodite',
    description: 'Opgeraapt bij Petra tou Romiou, waar volgens de mythe de godin uit zee kwam.',
    color: '#f4a259',
  },
  {
    id: 'souvenir-cyprus-blue-helmet',
    world: 'cyprus',
    title: 'Blauwe VN-helm',
    description: 'Je stak de Groene Lijn over zonder te vallen. De blauwhelmen waren onder de indruk.',
    color: '#5b92e5',
  },
  {
    id: 'souvenir-cyprus-ai-chip',
    world: 'cyprus',
    title: 'Peters chip',
    description: 'Een echte computerchip, cadeau van Snottertje omdat je zijn expertquiz aankon.',
    color: '#8c8c96',
  },
  {
    id: 'souvenir-belgium-waffle',
    world: 'belgium',
    title: 'Warme wafel',
    description: 'Rechtstreeks van het plein. Voorzichtig, hij is nog warm.',
    color: '#e6b062',
  },
  {
    id: 'souvenir-egypt-scarab',
    world: 'egypt',
    title: 'Gouden scarabee',
    description: 'Een glanzende kever uit de schatkamer.',
    color: '#e0b83c',
  },
  {
    id: 'souvenir-croatia-stone',
    world: 'croatia',
    title: 'Steentje van Plitvice',
    description: 'Glad geslepen door het watervalwater. Mama Evy vond hem het mooist.',
    color: '#8fd6c9',
  },
  {
    id: 'souvenir-croatia-waterfall',
    world: 'croatia',
    title: 'Foto bij de waterval',
    description: 'Genomen op de vlonder in Plitvice, vlak voordat de planken wegvielen.',
    color: '#3fbfae',
  },
  {
    id: 'souvenir-turkey-balloon',
    world: 'turkey',
    title: 'Klein ballonnetje',
    description: 'Een aandenken aan de kalkterrassen van Pamukkale.',
    color: '#e30a17',
  },
  {
    id: 'souvenir-france-lavendel',
    world: 'france',
    title: 'Takje lavendel',
    description: 'Uit de Provence. Het ruikt nog steeds, zelfs na de reis.',
    color: '#8f7fc4',
  },
  {
    id: 'souvenir-france-pen',
    world: 'france',
    title: 'Vulpen',
    description: 'Voor wie de d en de t niet meer door elkaar haalt.',
    color: '#0055a4',
  },
  {
    id: 'souvenir-germany-koekoeksklok',
    world: 'germany',
    title: 'Kleine koekoeksklok',
    description: 'Uit het Zwarte Woud. Elk uur springt het deurtje open.',
    color: '#6b4a2a',
  },
  {
    id: 'souvenir-germany-lat',
    world: 'germany',
    title: 'Rekenlat',
    description: 'Verdiend met maaltafels uit het hoofd. Meet ook nog eens tot 30 cm.',
    color: '#ffce00',
  },
  {
    id: 'souvenir-england-kiezel',
    world: 'england',
    title: 'Krijtsteentje',
    description: 'Van de witte kliffen van Dover. Het geeft af op je vingers.',
    color: '#f2efe6',
  },
  {
    id: 'souvenir-england-schrift',
    world: 'england',
    title: 'Werkwoordenschrift',
    description: "Met 't kofschip op de kaft. Nooit meer twijfelen.",
    color: '#00247d',
  },
  {
    id: 'souvenir-turkey-lamp',
    world: 'turkey',
    title: 'Gekleurd lampje',
    description: 'Uit de bazaar, samen met papa Bruno uitgekozen.',
    color: '#e6b455',
  },
];

const SOUVENIR_BY_ID = new Map(SOUVENIRS.map((s) => [s.id, s]));

export function getSouvenir(id: string): SouvenirDef | undefined {
  return SOUVENIR_BY_ID.get(id);
}
