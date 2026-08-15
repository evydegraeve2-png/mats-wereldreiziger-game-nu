import { describe, expect, it } from 'vitest';
import { WORLDS, getWorld } from '@/worlds';
import { MISSIONS } from '@/missions/missionData';
import { QUIZZES, getQuiz } from '@/quizzes/quizData';
import { NPCS, getNpc } from '@/npc/npcData';
import { MEDIA_MANIFEST, getMediaItem } from '@/media/mediaManifest';
import { BADGES, SOUVENIRS } from '@/data/badges';
import { JUMP_LIMITS } from '@/game/physics/characterController';
import { top } from '@/worlds/builders';
import type { PlatformDef } from '@/data/types';

/**
 * Deze tests bewaken de LEVELS zelf.
 *
 * De belangrijkste is de bereikbaarheidstest: elke sprong op de route
 * moet met de sprongkracht van de speler te halen zijn. Zo kan een
 * nieuw land nooit per ongeluk onspeelbaar worden.
 */

/** Kleinste horizontale afstand tussen twee blokken (0 = ze raken elkaar). */
function horizontalGap(a: PlatformDef, b: PlatformDef): number {
  const gapX = Math.max(
    0,
    Math.abs(a.position[0] - b.position[0]) - (a.size[0] + b.size[0]) / 2,
  );
  const gapZ = Math.max(
    0,
    Math.abs(a.position[2] - b.position[2]) - (a.size[2] + b.size[2]) / 2,
  );
  return Math.hypot(gapX, gapZ);
}

/** Bereik van een bewegend platform meetellen: het komt naar je toe. */
function reachablePositions(platform: PlatformDef): PlatformDef[] {
  if (!platform.moving) return [platform];
  return [platform, { ...platform, position: platform.moving.to }];
}

describe('werelddefinities', () => {
  it('heeft acht landen in de juiste volgorde', () => {
    expect(WORLDS.map((w) => w.id)).toEqual([
      'cyprus',
      'belgium',
      'egypt',
      'croatia',
      'turkey',
      'france',
      'germany',
      'england',
    ]);
    expect(WORLDS[0].unlockedBy).toBeNull();
    // Elk volgend land wordt vrijgespeeld door het vorige.
    for (let i = 1; i < WORLDS.length; i += 1) {
      expect(WORLDS[i].unlockedBy, `${WORLDS[i].id}`).toBe(WORLDS[i - 1].id);
    }
  });

  it('elk land wordt vrijgespeeld door het vorige land', () => {
    // Voorkomt een doodlopende keten: land N moet land N+1 vrijspelen.
    for (let i = 0; i < WORLDS.length - 1; i += 1) {
      expect(WORLDS[i].completionReward.unlockCountry).toBe(WORLDS[i + 1].id);
    }
    expect(WORLDS[WORLDS.length - 1].completionReward.unlockCountry).toBeUndefined();
  });

  it.each(WORLDS.map((w) => [w.id, w] as const))('%s: id\'s zijn uniek', (_id, world) => {
    const ids = [
      ...world.platforms.map((p) => p.id),
      ...world.collectibles.map((c) => c.id),
      ...world.props.map((p) => p.id),
      ...world.checkpoints.map((c) => c.id),
      ...world.gates.map((g) => g.id),
      ...world.screens.map((s) => s.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: de route verwijst naar bestaande platformen',
    (_id, world) => {
      for (const platformId of world.route) {
        expect(
          world.platforms.some((p) => p.id === platformId),
          `route bevat onbekend platform ${platformId}`,
        ).toBe(true);
      }
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: elke sprong op de route is haalbaar',
    (_id, world) => {
      const byId = new Map(world.platforms.map((p) => [p.id, p]));

      for (let i = 0; i < world.route.length - 1; i += 1) {
        const from = byId.get(world.route[i]!)!;
        const to = byId.get(world.route[i + 1]!)!;

        /*
         * Een ladder klim je, je springt er niet op. De sprongregels gelden
         * dus niet voor de stap naar een ladder toe, en ook niet voor de
         * stap eraf: daar bepaalt de klimhoogte wat haalbaar is, en de
         * autopilot bewijst dat door hem echt te beklimmen.
         */
        if (from.kind === 'ladder' || to.kind === 'ladder') continue;

        // Beste combinatie van start- en eindpositie (bewegende platformen).
        let bestGap = Infinity;
        let bestRise = Infinity;
        for (const a of reachablePositions(from)) {
          for (const b of reachablePositions(to)) {
            const gap = horizontalGap(a, b);
            const rise = top(b) - top(a);
            if (gap < bestGap || (gap === bestGap && rise < bestRise)) {
              bestGap = gap;
              bestRise = rise;
            }
          }
        }

        // Springpads geven extra hoogte; die stap mag hoger zijn.
        const boost = from.kind === 'bouncy' && from.bouncy ? from.bouncy.power : 0;
        const maxRise = boost > 0 ? (boost * boost) / (2 * 26) : JUMP_LIMITS.maxHeight;

        expect(
          bestGap,
          `${world.id}: gat tussen ${from.id} en ${to.id} is ${bestGap.toFixed(2)}`,
        ).toBeLessThanOrEqual(JUMP_LIMITS.maxDistance * 0.7);

        expect(
          bestRise,
          `${world.id}: hoogteverschil ${from.id} → ${to.id} is ${bestRise.toFixed(2)}`,
        ).toBeLessThanOrEqual(maxRise * 0.85);
      }
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: er liggen geen lasers op de bedoelde looplijn',
    (_id, world) => {
      // Lasers hangen in de gaten ónder de route. Belandt er ooit een in de
      // route zelf, dan stuur je de speler regelrecht zijn dood in.
      const hazardIds = new Set(
        world.platforms.filter((p) => p.kind === 'hazard').map((p) => p.id),
      );
      const opDeRoute = world.route.filter((id) => hazardIds.has(id));
      expect(opDeRoute).toEqual([]);
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: je kunt geen laser raken terwijl je gewoon op de route staat',
    (_id, world) => {
      // Dit is de eigenschap die telt. Lasers mogen overal hangen - onder
      // het pad, ernaast, als paal omhoog - zolang ze maar niet in de ruimte
      // zitten waar de speler staat als hij netjes over de route loopt.
      const PLAYER_HEIGHT = 2;
      const byId = new Map(world.platforms.map((p) => [p.id, p]));
      const routePlatforms = world.route
        .map((id) => byId.get(id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p));

      for (const laser of world.platforms.filter((p) => p.kind === 'hazard')) {
        const lx = [laser.position[0] - laser.size[0] / 2, laser.position[0] + laser.size[0] / 2];
        const lz = [laser.position[2] - laser.size[2] / 2, laser.position[2] + laser.size[2] / 2];
        const ly = [laser.position[1] - laser.size[1] / 2, laser.position[1] + laser.size[1] / 2];

        for (const p of routePlatforms) {
          const px = [p.position[0] - p.size[0] / 2, p.position[0] + p.size[0] / 2];
          const pz = [p.position[2] - p.size[2] / 2, p.position[2] + p.size[2] / 2];
          const top = p.position[1] + p.size[1] / 2;

          const overlapt =
            lx[0] < px[1] &&
            lx[1] > px[0] &&
            lz[0] < pz[1] &&
            lz[1] > pz[0] &&
            ly[0] < top + PLAYER_HEIGHT &&
            ly[1] > top;

          expect(overlapt, `${laser.id} staat bovenop routeplatform ${p.id}`).toBe(false);
        }
      }
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: er liggen precies genoeg verzamelobjecten voor de eindpoort',
    (_id, world) => {
      const finish = world.gates.find((g) => g.isFinish);
      expect(finish, 'elke wereld heeft een eindpoort').toBeDefined();
      const requirement = finish!.requirement;
      expect(requirement.type, 'de eindpoort vraagt om verzamelobjecten').toBe('collect');
      if (requirement.type !== 'collect') return;

      // Precies genoeg: eentje minder en de wereld is onuitspeelbaar,
      // eentje meer en de speler kan de moeilijkste er gewoon overslaan.
      const found = world.collectibles.filter((c) => c.kind === requirement.kind);
      expect(found).toHaveLength(requirement.amount);
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: heeft een checkpoint, een quizpoort en een eindpoort',
    (_id, world) => {
      expect(world.checkpoints.length).toBeGreaterThanOrEqual(1);
      expect(world.gates.some((g) => g.requirement.type === 'quiz')).toBe(true);
      expect(world.gates.filter((g) => g.isFinish)).toHaveLength(1);
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: verzamelobjecten zweven boven de dodelijke grens',
    (_id, world) => {
      for (const item of world.collectibles) {
        expect(item.position[1], `${item.id} ligt te laag`).toBeGreaterThan(world.killY);
      }
    },
  );

  it.each(WORLDS.map((w) => [w.id, w] as const))(
    '%s: het startpunt ligt boven de dodelijke grens',
    (_id, world) => {
      expect(world.spawn[1]).toBeGreaterThan(world.killY + 1);
    },
  );
});

describe('verwijzingen tussen data', () => {
  it('elke wereld verwijst naar bestaande missies, quizzen en NPC\'s', () => {
    for (const world of WORLDS) {
      for (const missionId of world.missionIds) {
        expect(MISSIONS.some((m) => m.id === missionId), `missie ${missionId}`).toBe(true);
      }
      for (const quizId of world.quizIds) {
        expect(getQuiz(quizId), `quiz ${quizId}`).toBeDefined();
      }
      for (const npc of world.npcs) {
        expect(getNpc(npc.npcId), `npc ${npc.npcId}`).toBeDefined();
      }
      for (const screen of world.screens) {
        expect(getMediaItem(screen.mediaId), `media ${screen.mediaId}`).toBeDefined();
      }
    }
  });

  it('poorten verwijzen naar bestaande quizzen', () => {
    for (const world of WORLDS) {
      for (const gate of world.gates) {
        if (gate.requirement.type === 'quiz') {
          expect(getQuiz(gate.requirement.quizId), gate.id).toBeDefined();
        }
      }
    }
  });

  it('missiedoelen verwijzen naar bestaande objecten', () => {
    for (const mission of MISSIONS) {
      const world = getWorld(mission.world);
      expect(world, `wereld van ${mission.id}`).toBeDefined();
      if (!world) continue;

      const { objective } = mission;
      if (objective.type === 'reach') {
        const exists =
          world.checkpoints.some((c) => c.id === objective.target) ||
          world.gates.some((g) => g.id === objective.target);
        expect(exists, `reach-doel ${objective.target}`).toBe(true);
      }
      if (objective.type === 'quiz') expect(getQuiz(objective.target)).toBeDefined();
      if (objective.type === 'talk') expect(getNpc(objective.target)).toBeDefined();
      if (objective.type === 'watch') expect(getMediaItem(objective.target)).toBeDefined();
      if (objective.type === 'collect') {
        const count = world.collectibles.filter((c) => c.kind === objective.target).length;
        expect(count, `${objective.target} in ${world.id}`).toBeGreaterThanOrEqual(objective.amount);
      }
      if (objective.type === 'find') {
        expect(world.collectibles.some((c) => c.id === objective.target)).toBe(true);
      }
    }
  });

  it('beloningen verwijzen naar bestaande badges, souvenirs en landen', () => {
    const badgeIds = new Set(BADGES.map((b) => b.id));
    const souvenirIds = new Set(SOUVENIRS.map((s) => s.id));
    const worldIds = new Set(WORLDS.map((w) => w.id));

    const rewards = [...MISSIONS.map((m) => m.reward), ...WORLDS.map((w) => w.completionReward)];
    for (const reward of rewards) {
      if (reward.badge) expect(badgeIds.has(reward.badge), reward.badge).toBe(true);
      if (reward.souvenir) expect(souvenirIds.has(reward.souvenir), reward.souvenir).toBe(true);
      if (reward.unlockCountry) expect(worldIds.has(reward.unlockCountry)).toBe(true);
      if (reward.stamp) expect(worldIds.has(reward.stamp)).toBe(true);
    }
  });
});

describe('quizzen', () => {
  it('elke vraag heeft precies één juist antwoord en een hint', () => {
    for (const quiz of QUIZZES) {
      expect(quiz.questions.length, quiz.id).toBeGreaterThan(0);
      for (const question of quiz.questions) {
        const correct = question.answers.filter((a) => a.correct);
        expect(correct, `${quiz.id}/${question.id}`).toHaveLength(1);
        expect(question.answers.length).toBeGreaterThanOrEqual(2);
        expect(question.hint.length, `${question.id} mist een hint`).toBeGreaterThan(0);
      }
    }
  });

  it('de voorbeeldvragen uit het ontwerp kloppen', () => {
    const cyprus = getQuiz('quiz-cyprus-1');
    const larnaca = cyprus?.questions.find((q) => q.prompt.includes('Larnaca'));
    expect(larnaca?.answers.find((a) => a.correct)?.label).toBe('Oostkust');

    const belgium = getQuiz('quiz-belgium-1');
    const capital = belgium?.questions.find((q) => q.prompt.includes('hoofdstad'));
    expect(capital?.answers.find((a) => a.correct)?.label).toBe('Brussel');

    const egypt = getQuiz('quiz-egypt-1');
    const river = egypt?.questions.find((q) => q.prompt.includes('rivier'));
    expect(river?.answers.find((a) => a.correct)?.label).toBe('Nijl');
  });
});

describe('NPC-dialogen', () => {
  it('elke NPC heeft een geldige startnode en geldige verwijzingen', () => {
    for (const npc of NPCS) {
      const nodeIds = new Set(npc.nodes.map((n) => n.id));
      expect(nodeIds.has(npc.startNode), `${npc.id} startnode`).toBe(true);

      for (const node of npc.nodes) {
        expect(node.choices.length, `${npc.id}/${node.id}`).toBeGreaterThan(0);
        for (const choice of node.choices) {
          if (choice.action.type === 'goto') {
            expect(nodeIds.has(choice.action.node), `${npc.id} → ${choice.action.node}`).toBe(true);
          }
          if (choice.action.type === 'start-quiz') {
            expect(getQuiz(choice.action.quizId)).toBeDefined();
          }
          if (choice.action.type === 'show-media') {
            expect(getMediaItem(choice.action.mediaId)).toBeDefined();
          }
          if (choice.action.type === 'give-mission') {
            const missionId = choice.action.missionId;
            expect(
              MISSIONS.some((m) => m.id === missionId),
              `${npc.id} → missie ${missionId}`,
            ).toBe(true);
          }
        }
      }
    }
  });

  it('elke wereld heeft minstens één NPC', () => {
    for (const world of WORLDS) {
      expect(world.npcs.length, world.id).toBeGreaterThanOrEqual(1);
    }
  });
});

describe('mediamanifest', () => {
  it('heeft unieke id\'s en logische bestandspaden', () => {
    const ids = MEDIA_MANIFEST.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const item of MEDIA_MANIFEST) {
      expect(item.file.startsWith('content/'), item.id).toBe(true);
      expect(item.file.startsWith('/'), `${item.id} mag geen absoluut pad hebben`).toBe(false);
      if (item.thumbnail) expect(item.thumbnail.startsWith('content/')).toBe(true);
    }
  });

  it('verwijst alleen naar bestaande quizzen en missies', () => {
    for (const item of MEDIA_MANIFEST) {
      if (item.quizId) expect(getQuiz(item.quizId), item.id).toBeDefined();
      if (item.missionId) {
        expect(MISSIONS.some((m) => m.id === item.missionId), item.id).toBe(true);
      }
    }
  });
});
