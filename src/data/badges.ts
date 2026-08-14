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
];

const SOUVENIR_BY_ID = new Map(SOUVENIRS.map((s) => [s.id, s]));

export function getSouvenir(id: string): SouvenirDef | undefined {
  return SOUVENIR_BY_ID.get(id);
}
