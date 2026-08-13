import type { CountryId, GateDef, PlayerProgress, WorldDefinition } from '@/data/types';
import { countCollected } from '@/missions/missionEngine';

/** Is deze poort open op basis van de huidige voortgang? */
export function isGateOpen(
  gate: GateDef,
  progress: PlayerProgress,
  world: CountryId,
): boolean {
  switch (gate.requirement.type) {
    case 'none':
      return true;
    case 'quiz': {
      const result = progress.quizResults[gate.requirement.quizId];
      return Boolean(result && result.correct >= result.total);
    }
    case 'collect':
      return countCollected(progress, world, gate.requirement.kind) >= gate.requirement.amount;
    default:
      return false;
  }
}

const KIND_LABEL_SINGULAR: Record<string, string> = {
  star: 'ster',
  coin: 'munt',
  waffle: 'wafel',
  scarab: 'scarabee',
  souvenir: 'souvenir',
};

const KIND_LABEL_PLURAL: Record<string, string> = {
  star: 'sterren',
  coin: 'munten',
  waffle: 'wafels',
  scarab: 'scarabeeën',
  souvenir: 'souvenirs',
};

export function collectibleLabel(kind: string, amount: number): string {
  return amount === 1
    ? (KIND_LABEL_SINGULAR[kind] ?? kind)
    : (KIND_LABEL_PLURAL[kind] ?? kind);
}

/** Vriendelijke uitleg waarom een poort nog dicht is. */
export function gateHint(gate: GateDef, progress: PlayerProgress, world: CountryId): string {
  switch (gate.requirement.type) {
    case 'quiz':
      return 'Beantwoord eerst de quiz om verder te mogen.';
    case 'collect': {
      const have = countCollected(progress, world, gate.requirement.kind);
      const missing = Math.max(0, gate.requirement.amount - have);
      return `Je hebt nog ${missing} ${collectibleLabel(gate.requirement.kind, missing)} nodig.`;
    }
    default:
      return 'Deze poort is nog gesloten.';
  }
}

/** Alle open poorten van een wereld. */
export function openGateIds(world: WorldDefinition, progress: PlayerProgress): Set<string> {
  const open = new Set<string>();
  for (const gate of world.gates) {
    if (isGateOpen(gate, progress, world.id)) open.add(gate.id);
  }
  return open;
}
