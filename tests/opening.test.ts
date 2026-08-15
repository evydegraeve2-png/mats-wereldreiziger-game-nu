import { describe, expect, it } from 'vitest';
import { WORLDS } from '@/worlds';

/**
 * Het begin van een level bepaalt wat een speler denkt dat het spel is.
 *
 * Staat al het nieuwe pas tientallen meters verderop, dan speelt Mats de
 * opening en concludeert terecht "ik zie geen lasers en geen ladders" -
 * ook al staan ze verderop wel degelijk in het level.
 */
const OPENING = 80;

describe('de opening van elk level', () => {
  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: laat binnen de eerste %i eenheden al zien wat voor spel dit is',
    (_id, world) => {
      const startZ = world.spawn[2];
      const inOpening = world.platforms.filter(
        (p) => p.position[2] - startZ <= OPENING && p.position[2] >= startZ,
      );

      const soorten = new Set(inOpening.map((p) => p.kind));
      const aantalKleuren = new Set(inOpening.map((p) => p.color)).size;

      // Niet alles hoeft er te staan, maar wel meer dan alleen saaie
      // vaste blokken in één kleur.
      expect(
        soorten.size,
        `${world.id}: opening heeft maar ${soorten.size} soort(en) blok: ${[...soorten].join(', ')}`,
      ).toBeGreaterThanOrEqual(3);

      expect(
        aantalKleuren,
        `${world.id}: opening heeft maar ${aantalKleuren} kleur(en)`,
      ).toBeGreaterThanOrEqual(3);
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: heeft een laser binnen de eerste 60 eenheden',
    (_id, world) => {
      const startZ = world.spawn[2];
      const eerste = world.platforms
        .filter((p) => p.kind === 'hazard')
        .map((p) => p.position[2] - startZ)
        .sort((a, b) => a - b)[0];

      expect(eerste, `${world.id}: eerste laser staat op ${eerste?.toFixed(0)} van de start`).
        toBeLessThan(60);
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: heeft een ladder binnen de eerste 90 eenheden',
    (_id, world) => {
      const startZ = world.spawn[2];
      const eerste = world.platforms
        .filter((p) => p.kind === 'ladder')
        .map((p) => p.position[2] - startZ)
        .sort((a, b) => a - b)[0];

      expect(eerste, `${world.id}: geen ladder gevonden of pas op ${eerste?.toFixed(0)}`).
        toBeLessThan(90);
    },
  );
});
