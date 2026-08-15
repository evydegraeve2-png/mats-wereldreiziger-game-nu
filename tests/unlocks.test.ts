import { describe, expect, it } from 'vitest';
import {
  accessoryUnlocked,
  ACCESSORY_OPTIONS,
  DEFAULT_AVATAR,
  headwearUnlocked,
  HEADWEAR_OPTIONS,
  LOCKED_ACCESSORIES,
  LOCKED_HEADWEAR,
} from '@/data/avatarOptions';
import { MISSIONS } from '@/missions/missionData';

describe('kleding op slot', () => {
  it('alles wat op slot staat, wordt ook echt door een missie gegeven', () => {
    // Zonder deze controle kun je kleding op slot zetten die niemand ooit
    // kan verdienen. Dat is voor een kind bijzonder frustrerend.
    const gegevenOutfits = new Set(
      MISSIONS.map((m) => m.reward.outfit).filter((o): o is string => Boolean(o)),
    );
    const gegevenAccessoires = new Set(
      MISSIONS.map((m) => m.reward.accessory).filter((a): a is string => Boolean(a)),
    );

    for (const id of Object.keys(LOCKED_HEADWEAR)) {
      expect(gegevenOutfits.has(id), `${id} wordt nergens uitgedeeld`).toBe(true);
    }
    for (const id of Object.keys(LOCKED_ACCESSORIES)) {
      expect(gegevenAccessoires.has(id), `${id} wordt nergens uitgedeeld`).toBe(true);
    }
  });

  it('de startavatar draagt alleen dingen die van het begin af beschikbaar zijn', () => {
    expect(headwearUnlocked(DEFAULT_AVATAR.headwear, [])).toBe(true);
    expect(accessoryUnlocked(DEFAULT_AVATAR.accessory, [])).toBe(true);
  });

  it('er blijft altijd genoeg te kiezen zonder iets te verdienen', () => {
    const vrijeHoeden = HEADWEAR_OPTIONS.filter((o) => headwearUnlocked(o.id, []));
    const vrijeAccessoires = ACCESSORY_OPTIONS.filter((o) => accessoryUnlocked(o.id, []));
    expect(vrijeHoeden.length).toBeGreaterThanOrEqual(2);
    expect(vrijeAccessoires.length).toBeGreaterThanOrEqual(2);
  });

  it('een verdiend stuk is daarna wel te kiezen', () => {
    expect(headwearUnlocked('ranger-hat', [])).toBe(false);
    expect(headwearUnlocked('ranger-hat', ['ranger-hat'])).toBe(true);
    expect(accessoryUnlocked('scarf', [])).toBe(false);
    expect(accessoryUnlocked('scarf', ['scarf'])).toBe(true);
  });

  it('elk slot heeft een uitleg die vertelt hoe je het verdient', () => {
    for (const tekst of [...Object.values(LOCKED_HEADWEAR), ...Object.values(LOCKED_ACCESSORIES)]) {
      expect(tekst.length).toBeGreaterThan(8);
    }
  });
});
