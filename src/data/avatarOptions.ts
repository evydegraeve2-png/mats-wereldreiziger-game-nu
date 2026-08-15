import type { AvatarConfig } from '@/data/types';

/** Pad (relatief aan public/) waar een echte foto van Mats mag komen. */
export const MATS_REFERENCE_PHOTO = 'content/avatar/mats-reference.jpg';

/**
 * Standaardavatar: een originele blokkerige wereldreiziger.
 * Bewust GEEN poging tot realistische gelijkenis - dat kan pas
 * als er een echte foto is toegevoegd (zie CONTENT-GUIDE.md).
 */
export const DEFAULT_AVATAR: AvatarConfig = {
  shirtColor: '#2f9e6e',
  pantsColor: '#3a5a7a',
  shoesColor: '#4a3728',
  skinColor: '#f0c9a8',
  headwear: 'cap',
  headwearColor: '#f2c14e',
  backpack: true,
  backpackColor: '#c05746',
  accessory: 'camera',
  usePhotoFace: false,
};

export interface ColorOption {
  readonly id: string;
  readonly label: string;
  readonly value: string;
}

export const SHIRT_COLORS: readonly ColorOption[] = [
  { id: 'green', label: 'Groen', value: '#2f9e6e' },
  { id: 'blue', label: 'Blauw', value: '#2c7fb8' },
  { id: 'red', label: 'Rood', value: '#d94f4f' },
  { id: 'yellow', label: 'Geel', value: '#f2c14e' },
  { id: 'purple', label: 'Paars', value: '#7b6cd9' },
  { id: 'orange', label: 'Oranje', value: '#f08a3e' },
  { id: 'white', label: 'Wit', value: '#f4f4f4' },
  { id: 'teal', label: 'Turkoois', value: '#2fb3a8' },
];

export const PANTS_COLORS: readonly ColorOption[] = [
  { id: 'denim', label: 'Spijkerblauw', value: '#3a5a7a' },
  { id: 'khaki', label: 'Zandkleur', value: '#c2a878' },
  { id: 'grey', label: 'Grijs', value: '#5c6470' },
  { id: 'black', label: 'Zwart', value: '#2b2b33' },
  { id: 'green', label: 'Legergroen', value: '#4f6b3a' },
  { id: 'red', label: 'Rood', value: '#a63d40' },
];

export const SHOES_COLORS: readonly ColorOption[] = [
  { id: 'brown', label: 'Bruin', value: '#4a3728' },
  { id: 'white', label: 'Wit', value: '#e8e8e8' },
  { id: 'black', label: 'Zwart', value: '#22222a' },
  { id: 'blue', label: 'Blauw', value: '#2c5f9e' },
  { id: 'red', label: 'Rood', value: '#c0392b' },
];

export const SKIN_COLORS: readonly ColorOption[] = [
  { id: 'light', label: 'Licht', value: '#f5d3b3' },
  { id: 'medium-light', label: 'Zacht', value: '#f0c9a8' },
  { id: 'medium', label: 'Getint', value: '#d8a271' },
  { id: 'tan', label: 'Warm', value: '#b57a4d' },
  { id: 'deep', label: 'Donker', value: '#8a5a34' },
];

export const HEADWEAR_COLORS: readonly ColorOption[] = [
  { id: 'yellow', label: 'Geel', value: '#f2c14e' },
  { id: 'green', label: 'Groen', value: '#4f7942' },
  { id: 'blue', label: 'Blauw', value: '#2c7fb8' },
  { id: 'red', label: 'Rood', value: '#d94f4f' },
  { id: 'sand', label: 'Zand', value: '#c2a878' },
];

export const BACKPACK_COLORS: readonly ColorOption[] = [
  { id: 'red', label: 'Rood', value: '#c05746' },
  { id: 'blue', label: 'Blauw', value: '#3b6ea5' },
  { id: 'green', label: 'Groen', value: '#3f7d54' },
  { id: 'orange', label: 'Oranje', value: '#e07a35' },
  { id: 'purple', label: 'Paars', value: '#6f5aa8' },
];

export interface ChoiceOption<T extends string> {
  readonly id: T;
  readonly label: string;
  readonly description: string;
}

export const HEADWEAR_OPTIONS: readonly ChoiceOption<AvatarConfig['headwear']>[] = [
  { id: 'none', label: 'Geen', description: 'Gewoon Mats’ haar.' },
  { id: 'cap', label: 'Pet', description: 'Een vrolijke pet met klep.' },
  { id: 'ranger-hat', label: 'Rangerhoed', description: 'Brede hoed voor echte ontdekkers.' },
];

export const ACCESSORY_OPTIONS: readonly ChoiceOption<AvatarConfig['accessory']>[] = [
  { id: 'none', label: 'Geen', description: 'Handen vrij.' },
  { id: 'camera', label: 'Camera', description: 'Voor vakantiefoto’s.' },
  { id: 'binoculars', label: 'Verrekijker', description: 'Kijk ver vooruit.' },
  { id: 'compass', label: 'Kompas', description: 'Altijd de juiste richting.' },
  { id: 'scarf', label: 'Sjaal', description: 'Wappert in de wind.' },
];

/**
 * Kleding die je eerst moet verdienen.
 *
 * Wat er niet in deze lijsten staat, kun je vanaf het begin kiezen: er moet
 * altijd íets zijn om mee te spelen. De rest verdien je met een missie, en
 * blijft tot die tijd op slot staan in het avatarscherm.
 */
export const LOCKED_HEADWEAR: Readonly<Record<string, string>> = {
  'ranger-hat': 'Speel Cyprus uit',
};

export const LOCKED_ACCESSORIES: Readonly<Record<string, string>> = {
  binoculars: 'Verzamel alle tien de sterren in Cyprus',
  compass: 'Speel België uit',
  scarf: 'Speel Kroatië uit',
};

/** Mag Mats dit hoofddeksel al kiezen? */
export function headwearUnlocked(id: string, unlocked: readonly string[]): boolean {
  return !(id in LOCKED_HEADWEAR) || unlocked.includes(id);
}

/** Mag Mats dit accessoire al kiezen? */
export function accessoryUnlocked(id: string, unlocked: readonly string[]): boolean {
  return !(id in LOCKED_ACCESSORIES) || unlocked.includes(id);
}

/** Valideert en herstelt een (mogelijk oude) opgeslagen avatarconfiguratie. */
export function normalizeAvatar(input: Partial<AvatarConfig> | null | undefined): AvatarConfig {
  if (!input) return DEFAULT_AVATAR;
  const headwearIds = HEADWEAR_OPTIONS.map((o) => o.id);
  const accessoryIds = ACCESSORY_OPTIONS.map((o) => o.id);
  return {
    shirtColor: typeof input.shirtColor === 'string' ? input.shirtColor : DEFAULT_AVATAR.shirtColor,
    pantsColor: typeof input.pantsColor === 'string' ? input.pantsColor : DEFAULT_AVATAR.pantsColor,
    shoesColor: typeof input.shoesColor === 'string' ? input.shoesColor : DEFAULT_AVATAR.shoesColor,
    skinColor: typeof input.skinColor === 'string' ? input.skinColor : DEFAULT_AVATAR.skinColor,
    headwear: headwearIds.includes(input.headwear as AvatarConfig['headwear'])
      ? (input.headwear as AvatarConfig['headwear'])
      : DEFAULT_AVATAR.headwear,
    headwearColor:
      typeof input.headwearColor === 'string' ? input.headwearColor : DEFAULT_AVATAR.headwearColor,
    backpack: typeof input.backpack === 'boolean' ? input.backpack : DEFAULT_AVATAR.backpack,
    backpackColor:
      typeof input.backpackColor === 'string' ? input.backpackColor : DEFAULT_AVATAR.backpackColor,
    accessory: accessoryIds.includes(input.accessory as AvatarConfig['accessory'])
      ? (input.accessory as AvatarConfig['accessory'])
      : DEFAULT_AVATAR.accessory,
    usePhotoFace: typeof input.usePhotoFace === 'boolean' ? input.usePhotoFace : false,
  };
}
