import { beforeEach, describe, expect, it } from 'vitest';
import { useProgressStore } from '@/state/useProgressStore';
import {
  PROGRESS_STORAGE_KEY,
  createNewProgress,
  hasMeaningfulProgress,
  levelForXp,
  migrateProgress,
} from '@/state/progressModel';
import { evaluateAllMissions } from '@/missions/missionEngine';
import { CYPRUS_WORLD, BELGIUM_WORLD, EGYPT_WORLD } from '@/worlds';
import { getQuiz } from '@/quizzes/quizData';
import { isGateOpen } from '@/game/interactions/interactionRules';
import { readJson } from '@/utils/storage';
import { useNoticeStore } from '@/state/useNoticeStore';

const store = () => useProgressStore.getState();

/** Verzamelt alle items van een soort in een wereld. */
function collectAll(worldId: 'cyprus' | 'belgium' | 'egypt', kind: string) {
  const world = { cyprus: CYPRUS_WORLD, belgium: BELGIUM_WORLD, egypt: EGYPT_WORLD }[worldId];
  for (const item of world.collectibles.filter((c) => c.kind === kind)) {
    store().collect(worldId, item.id);
  }
}

/** Beantwoordt een quiz volledig goed. */
function passQuiz(quizId: string) {
  const quiz = getQuiz(quizId)!;
  store().recordQuizResult(quiz.id, quiz.questions.length, quiz.questions.length, 1);
}

beforeEach(() => {
  window.localStorage.clear();
  useNoticeStore.getState().clear();
  store().resetAll();
});

describe('nieuw spel', () => {
  it('start leeg met alleen Cyprus vrijgespeeld', () => {
    store().startNewGame();
    const state = store();

    expect(state.xp).toBe(0);
    expect(state.coins).toBe(0);
    expect(state.level).toBe(1);
    expect(state.unlockedCountries).toEqual(['cyprus']);
    expect(state.stamps).toEqual([]);
    expect(state.badges).toEqual([]);
    expect(state.lastWorld).toBeNull();
    expect(hasMeaningfulProgress(state)).toBe(false);
  });

  it('bewaart de start meteen in localStorage', () => {
    store().startNewGame();
    const saved = readJson<{ version: number } | null>(PROGRESS_STORAGE_KEY, null);
    expect(saved).not.toBeNull();
    expect(saved?.version).toBe(1);
  });
});

describe('verder spelen', () => {
  it('herkent bestaande voortgang', () => {
    store().startNewGame();
    expect(hasMeaningfulProgress(store())).toBe(false);

    store().visitWorld('cyprus');
    expect(hasMeaningfulProgress(store())).toBe(true);
    expect(store().lastWorld).toBe('cyprus');
  });

  it('herstelt de opgeslagen voortgang na herladen', () => {
    store().startNewGame();
    store().visitWorld('cyprus');
    collectAll('cyprus', 'star');
    const xpBefore = store().xp;

    store().flushSave();
    store().reload();

    expect(store().xp).toBe(xpBefore);
    expect(store().worlds.cyprus.collected.length).toBeGreaterThan(0);
    expect(store().lastWorld).toBe('cyprus');
  });
});

describe('verzamelen', () => {
  it('telt een ster maar één keer', () => {
    store().startNewGame();
    const star = CYPRUS_WORLD.collectibles.find((c) => c.kind === 'star')!;

    store().collect('cyprus', star.id);
    const xpAfterFirst = store().xp;
    store().collect('cyprus', star.id);

    expect(store().worlds.cyprus.collected).toEqual([star.id]);
    expect(store().xp).toBe(xpAfterFirst);
  });

  it('munten geven munten, sterren geven XP', () => {
    store().startNewGame();
    const coin = CYPRUS_WORLD.collectibles.find((c) => c.kind === 'coin')!;
    const star = CYPRUS_WORLD.collectibles.find((c) => c.kind === 'star')!;

    store().collect('cyprus', coin.id);
    expect(store().coins).toBeGreaterThan(0);

    const coinsBefore = store().coins;
    store().collect('cyprus', star.id);
    expect(store().xp).toBeGreaterThan(0);
    expect(store().coins).toBe(coinsBefore);
  });
});

describe('checkpoints', () => {
  it('slaat het actieve checkpoint op en telt het als bereikt', () => {
    store().startNewGame();
    const checkpoint = CYPRUS_WORLD.checkpoints[0]!;

    store().setCheckpoint('cyprus', checkpoint.id);

    expect(store().worlds.cyprus.checkpointId).toBe(checkpoint.id);
    expect(store().worlds.cyprus.reached).toContain(checkpoint.id);
    expect(store().missions['cyprus-checkpoint']?.status).toBe('completed');
  });
});

describe('quizzen', () => {
  it('een juist afgeronde quiz voltooit de quizmissie', () => {
    store().startNewGame();
    expect(store().missions['cyprus-quiz']?.status).toBe('active');

    passQuiz('quiz-cyprus-1');

    expect(store().missions['cyprus-quiz']?.status).toBe('completed');
    expect(store().quizResults['quiz-cyprus-1'].correct).toBe(3);
  });

  it('een fout beantwoorde quiz voltooit de missie niet', () => {
    store().startNewGame();
    store().recordQuizResult('quiz-cyprus-1', 1, 3, 2);

    expect(store().missions['cyprus-quiz']?.status).toBe('active');
    expect(store().quizResults['quiz-cyprus-1'].attempts).toBe(2);
  });

  it('bewaart het beste resultaat en telt pogingen op', () => {
    store().startNewGame();
    store().recordQuizResult('quiz-cyprus-1', 2, 3, 3);
    store().recordQuizResult('quiz-cyprus-1', 1, 3, 1);

    expect(store().quizResults['quiz-cyprus-1'].correct).toBe(2);
    expect(store().quizResults['quiz-cyprus-1'].attempts).toBe(4);
  });
});

describe('poorten', () => {
  it('elke quizpoort gaat pas open na de bijbehorende quiz', () => {
    const quizGates = CYPRUS_WORLD.gates.filter((g) => g.requirement.type === 'quiz');
    expect(quizGates.length).toBeGreaterThan(0);

    for (const gate of quizGates) {
      if (gate.requirement.type !== 'quiz') continue;
      store().startNewGame();

      expect(isGateOpen(gate, store(), 'cyprus'), `${gate.id} staat dicht`).toBe(false);
      passQuiz(gate.requirement.quizId);
      expect(isGateOpen(gate, store(), 'cyprus'), `${gate.id} gaat open`).toBe(true);
    }
  });

  it('de havenpoort gaat pas open met vijf sterren', () => {
    store().startNewGame();
    const finish = CYPRUS_WORLD.gates.find((g) => g.isFinish)!;

    expect(isGateOpen(finish, store(), 'cyprus')).toBe(false);
    collectAll('cyprus', 'star');
    expect(isGateOpen(finish, store(), 'cyprus')).toBe(true);
  });
});

describe('missies en beloningen', () => {
  it('vijf sterren voltooit de sterrenmissie en geeft XP', () => {
    store().startNewGame();
    expect(store().missions['cyprus-stars']?.status).toBe('active');

    collectAll('cyprus', 'star');

    expect(store().missions['cyprus-stars']?.status).toBe('completed');
    expect(store().xp).toBeGreaterThanOrEqual(100);
  });

  it('de havenpoort bereiken geeft stempel, badge en ontgrendelt België', () => {
    store().startNewGame();
    collectAll('cyprus', 'star');

    store().reachMarker('cyprus', 'gate-cyprus-finish');

    expect(store().stamps).toContain('cyprus');
    expect(store().badges).toContain('badge-cyprus');
    expect(store().unlockedCountries).toContain('belgium');
    expect(store().souvenirs).toContain('souvenir-cyprus-shell');
  });

  it('België blijft vergrendeld zolang Cyprus niet af is', () => {
    store().startNewGame();
    expect(store().unlockedCountries).not.toContain('belgium');
    expect(store().unlockedCountries).not.toContain('egypt');
  });

  it('de hele keten Cyprus → België → Egypte werkt', () => {
    store().startNewGame();

    collectAll('cyprus', 'star');
    store().reachMarker('cyprus', 'gate-cyprus-finish');
    expect(store().unlockedCountries).toContain('belgium');

    collectAll('belgium', 'waffle');
    store().reachMarker('belgium', 'gate-belgium-finish');
    expect(store().unlockedCountries).toContain('egypt');

    collectAll('egypt', 'scarab');
    store().reachMarker('egypt', 'gate-egypt-finish');
    expect(store().stamps).toEqual(
      expect.arrayContaining(['cyprus', 'belgium', 'egypt']),
    );
  });

  it('een wereld voltooien geeft de wereldbeloning maar één keer', () => {
    store().startNewGame();
    store().completeWorld('cyprus', 120);
    const xpAfterFirst = store().xp;
    store().completeWorld('cyprus', 90);

    expect(store().worlds.cyprus.completed).toBe(true);
    expect(store().xp).toBe(xpAfterFirst);
    expect(store().worlds.cyprus.bestTimeSeconds).toBe(90);
  });

  it('praten met een NPC voltooit de praatmissie', () => {
    store().startNewGame();
    store().talkTo('cyprus', 'npc-nikos');
    expect(store().missions['cyprus-talk-nikos']?.status).toBe('completed');
  });

  it('een vlog bekijken voltooit de kijkmissie', () => {
    store().startNewGame();
    store().watchMedia('vlog-cyprus-intro');
    expect(store().missions['cyprus-watch-vlog']?.status).toBe('completed');
    expect(store().watchedMedia).toContain('vlog-cyprus-intro');
  });
});

describe('levels', () => {
  it('XP levert levels op', () => {
    expect(levelForXp(0)).toBe(1);
    expect(levelForXp(199)).toBe(1);
    expect(levelForXp(200)).toBe(2);
    expect(levelForXp(500)).toBe(3);
  });

  it('de store werkt het level bij bij het toekennen van XP', () => {
    store().startNewGame();
    store().grantReward({ xp: 450 });
    expect(store().level).toBe(2);
  });
});

describe('opslag en reset', () => {
  it('reset wist alles en de opgeslagen data', () => {
    store().startNewGame();
    collectAll('cyprus', 'star');
    store().grantReward({ coins: 100 });

    store().resetAll();

    expect(store().xp).toBe(0);
    expect(store().coins).toBe(0);
    expect(store().worlds.cyprus.collected).toEqual([]);
    expect(store().unlockedCountries).toEqual(['cyprus']);
  });

  it('bewaart avatarinstellingen', () => {
    store().startNewGame();
    store().setAvatar({ ...store().avatar, shirtColor: '#123456', headwear: 'ranger-hat' });
    store().flushSave();
    store().reload();

    expect(store().avatar.shirtColor).toBe('#123456');
    expect(store().avatar.headwear).toBe('ranger-hat');
  });

  it('overleeft beschadigde of onvolledige opgeslagen data', () => {
    expect(migrateProgress(null).version).toBe(1);
    expect(migrateProgress('kapot').unlockedCountries).toEqual(['cyprus']);
    expect(migrateProgress({ xp: 'veel', worlds: 42 }).xp).toBe(0);

    const partial = migrateProgress({ xp: 300, unlockedCountries: ['belgium', 'atlantis'] });
    expect(partial.level).toBe(2);
    expect(partial.unlockedCountries).toEqual(['cyprus', 'belgium']);
  });
});

describe('missie-evaluatie', () => {
  it('is puur: dezelfde voortgang geeft hetzelfde resultaat', () => {
    const progress = createNewProgress(1000);
    const a = evaluateAllMissions(progress);
    const b = evaluateAllMissions(progress);
    expect(a).toEqual(b);
  });

  it('geeft elke missie een status', () => {
    const progress = createNewProgress(1000);
    const missions = evaluateAllMissions(progress);
    expect(Object.keys(missions).length).toBeGreaterThan(0);
    for (const state of Object.values(missions)) {
      expect(['locked', 'active', 'completed']).toContain(state.status);
    }
  });
});
