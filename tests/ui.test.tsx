import { beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { StartScreen } from '@/ui/screens/StartScreen';
import { WorldMapScreen } from '@/ui/screens/WorldMapScreen';
import { PassportScreen } from '@/ui/screens/PassportScreen';
import { SettingsScreen } from '@/ui/screens/SettingsScreen';
import { QuizOverlay } from '@/quizzes/QuizOverlay';
import { DialogOverlay } from '@/npc/DialogOverlay';
import { NoticeStack } from '@/ui/hud/NoticeStack';
import { useProgressStore } from '@/state/useProgressStore';
import { useUiStore } from '@/state/useUiStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useNoticeStore, pushNotice } from '@/state/useNoticeStore';
import { CYPRUS_WORLD, WORLDS } from '@/worlds';

const progress = () => useProgressStore.getState();
const ui = () => useUiStore.getState();

beforeEach(() => {
  window.localStorage.clear();
  useNoticeStore.getState().clear();
  act(() => {
    progress().resetAll();
    useUiStore.setState({ screen: 'start', activeWorld: null, overlay: { kind: 'none' } });
    useSettingsStore.getState().resetSettings();
  });
});

describe('startscherm', () => {
  it('toont de titel en alle hoofdknoppen', () => {
    render(<StartScreen />);

    expect(screen.getByRole('heading', { name: 'Mats Wereldreiziger' })).toBeInTheDocument();
    for (const label of [
      /Start avontuur/,
      /Verder spelen/,
      /Wereldkaart/,
      /Paspoort/,
      /Avatar/,
      /Foto’s en vlogs/,
      /Instellingen/,
      /Installeren op tablet/,
    ]) {
      expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
    }
  });

  it('"Verder spelen" staat uit bij een leeg spel', () => {
    render(<StartScreen />);
    expect(screen.getByRole('button', { name: /Verder spelen/ })).toBeDisabled();
  });

  it('"Start avontuur" begint meteen in Cyprus als er nog niets is', async () => {
    const user = userEvent.setup();
    render(<StartScreen />);

    await user.click(screen.getByRole('button', { name: /Start avontuur/ }));

    expect(ui().screen).toBe('game');
    expect(ui().activeWorld).toBe('cyprus');
  });

  it('vraagt om bevestiging als er al voortgang is', async () => {
    act(() => progress().visitWorld('cyprus'));
    const user = userEvent.setup();
    render(<StartScreen />);

    await user.click(screen.getByRole('button', { name: /Start avontuur/ }));

    expect(screen.getByText(/Nieuw avontuur starten\?/)).toBeInTheDocument();
    expect(ui().screen).toBe('start');

    await user.click(screen.getByRole('button', { name: /Nee, terug/ }));
    expect(screen.queryByText(/Nieuw avontuur starten\?/)).not.toBeInTheDocument();
  });

  it('"Verder spelen" gaat terug naar het laatst gespeelde land', async () => {
    act(() => progress().visitWorld('cyprus'));
    const user = userEvent.setup();
    render(<StartScreen />);

    await user.click(screen.getByRole('button', { name: /Verder spelen/ }));

    expect(ui().screen).toBe('game');
    expect(ui().activeWorld).toBe('cyprus');
  });

  it('navigeert naar de andere schermen', async () => {
    const user = userEvent.setup();
    render(<StartScreen />);

    await user.click(screen.getByRole('button', { name: /Wereldkaart/ }));
    expect(ui().screen).toBe('map');
  });
});

describe('wereldkaart', () => {
  it('toont drie landen met vlag, titel en voortgang', () => {
    render(<WorldMapScreen />);

    expect(screen.getByRole('heading', { name: /Cyprus/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /België/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Egypte/ })).toBeInTheDocument();
    expect(screen.getAllByRole('progressbar').length).toBeGreaterThanOrEqual(3);
  });

  it('vergrendelt België en Egypte aan het begin', () => {
    render(<WorldMapScreen />);

    expect(screen.getByRole('button', { name: /Speel eerst Cyprus uit/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Speel eerst België uit/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Reis naar Cyprus/ })).toBeEnabled();
  });

  it('ontgrendelt België nadat Cyprus is uitgespeeld', () => {
    act(() => {
      for (const item of CYPRUS_WORLD.collectibles.filter((c) => c.kind === 'star')) {
        progress().collect('cyprus', item.id);
      }
      progress().reachMarker('cyprus', 'gate-cyprus-finish');
    });

    render(<WorldMapScreen />);
    expect(screen.getByRole('button', { name: /Reis naar België/ })).toBeEnabled();
  });

  it('start een wereld bij het klikken op reizen', async () => {
    const user = userEvent.setup();
    render(<WorldMapScreen />);

    await user.click(screen.getByRole('button', { name: /Reis naar Cyprus/ }));
    expect(ui().screen).toBe('game');
    expect(ui().activeWorld).toBe('cyprus');
  });
});

describe('paspoort', () => {
  it('toont de naam en nog geen stempels', () => {
    render(<PassportScreen />);
    expect(screen.getByRole('heading', { name: 'Mats' })).toBeInTheDocument();
    // Eén leeg stempelvak per land, dus dit groeit mee als er een land bijkomt.
    expect(screen.getAllByText('NOG GEEN STEMPEL').length).toBe(WORLDS.length);
  });

  it('toont de stempel na het uitspelen van Cyprus', () => {
    act(() => {
      progress().completeWorld('cyprus', 100);
    });
    render(<PassportScreen />);
    expect(screen.getByText(CYPRUS_WORLD.stampLabel)).toBeInTheDocument();
  });
});

describe('quiz', () => {
  it('geeft een vriendelijke hint bij een fout antwoord en laat opnieuw proberen', async () => {
    const user = userEvent.setup();
    render(<QuizOverlay quizId="quiz-cyprus-1" />);

    expect(screen.getByText(/Aan welke kust van Cyprus ligt Larnaca\?/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Westkust' }));

    expect(screen.getByText(/Bijna!/)).toBeInTheDocument();
    expect(screen.getByText(/Denk aan de kant waar de zon opkomt/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Opnieuw proberen/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Opnieuw proberen/ }));
    expect(screen.queryByText(/Bijna!/)).not.toBeInTheDocument();
  });

  it('beloont een juist antwoord en gaat door naar de volgende vraag', async () => {
    const user = userEvent.setup();
    render(<QuizOverlay quizId="quiz-cyprus-1" />);

    await user.click(screen.getByRole('button', { name: 'Oostkust' }));
    expect(screen.getByText(/Goed!/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Volgende vraag/ }));
    expect(screen.getByText(/Cyprus is een eiland\./)).toBeInTheDocument();
  });

  it('een volledig afgeronde quiz geeft XP en voltooit de quizmissie', async () => {
    const user = userEvent.setup();
    render(<QuizOverlay quizId="quiz-cyprus-1" />);

    await user.click(screen.getByRole('button', { name: 'Oostkust' }));
    await user.click(screen.getByRole('button', { name: /Volgende vraag/ }));
    await user.click(screen.getByRole('button', { name: 'Waar' }));
    await user.click(screen.getByRole('button', { name: /Volgende vraag/ }));
    await user.click(screen.getByRole('button', { name: 'Middellandse Zee' }));
    await user.click(screen.getByRole('button', { name: /Klaar!/ }));

    expect(screen.getByText(/Goed gedaan, Mats!/)).toBeInTheDocument();
    expect(progress().xp).toBeGreaterThan(0);
    expect(progress().missions['cyprus-quiz']?.status).toBe('completed');
  });
});

describe('NPC-dialoog', () => {
  it('toont de NPC en volgt de dialoogboom', async () => {
    const user = userEvent.setup();
    render(<DialogOverlay npcId="npc-nikos" />);

    expect(screen.getByRole('heading', { name: 'Havenmeester Nikos' })).toBeInTheDocument();
    expect(screen.getByText(/Kalimera, Mats!/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Heb je een tip\?/ }));
    expect(screen.getByText(/De blauwe platformen bewegen/)).toBeInTheDocument();
  });

  it('registreert dat er met de NPC gepraat is', () => {
    render(<DialogOverlay npcId="npc-nikos" />);
    expect(progress().worlds.cyprus.talked).toContain('npc-nikos');
  });

  it('een tip geeft eenmalig een beloning', async () => {
    const user = userEvent.setup();
    render(<DialogOverlay npcId="npc-nikos" />);

    await user.click(screen.getByRole('button', { name: /Heb je een tip\?/ }));
    await user.click(screen.getByRole('button', { name: /Bedankt!/ }));
    const xpAfterFirst = progress().xp;
    expect(xpAfterFirst).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: /Heb je een tip\?/ }));
    await user.click(screen.getByRole('button', { name: /Bedankt!/ }));
    expect(progress().xp).toBe(xpAfterFirst);
  });
});

describe('instellingen', () => {
  it('schakelt geluid uit en weer aan', async () => {
    const user = userEvent.setup();
    render(<SettingsScreen />);

    const toggle = screen.getByRole('switch', { name: 'Geluid uit' });
    await user.click(toggle);
    expect(useSettingsStore.getState().muted).toBe(true);
    await user.click(toggle);
    expect(useSettingsStore.getState().muted).toBe(false);
  });

  it('schakelt naar energiebesparende modus', async () => {
    const user = userEvent.setup();
    render(<SettingsScreen />);

    await user.click(screen.getByRole('button', { name: 'Energiebesparend' }));
    expect(useSettingsStore.getState().quality).toBe('battery-saver');
  });

  it('zet toegankelijkheidsopties aan', async () => {
    const user = userEvent.setup();
    render(<SettingsScreen />);

    await user.click(screen.getByRole('switch', { name: 'Grote tekst' }));
    await user.click(screen.getByRole('switch', { name: 'Hoog contrast' }));
    await user.click(screen.getByRole('switch', { name: 'Minder camerabeweging' }));

    const settings = useSettingsStore.getState();
    expect(settings.largeText).toBe(true);
    expect(settings.highContrast).toBe(true);
    expect(settings.reducedMotion).toBe(true);
  });

  it('reset vraagt eerst om bevestiging en wist daarna alles', async () => {
    act(() => {
      progress().grantReward({ coins: 99, xp: 400 });
    });
    const user = userEvent.setup();
    render(<SettingsScreen />);

    await user.click(screen.getByRole('button', { name: /Alles resetten/ }));
    expect(screen.getByText(/Hiermee wis je alle voortgang/)).toBeInTheDocument();
    expect(progress().coins).toBe(99);

    await user.click(screen.getByRole('button', { name: /Annuleren/ }));
    expect(progress().coins).toBe(99);

    await user.click(screen.getByRole('button', { name: /Alles resetten/ }));
    await user.click(screen.getByRole('button', { name: /Ja, alles resetten/ }));

    expect(progress().coins).toBe(0);
    expect(progress().xp).toBe(0);
    expect(ui().screen).toBe('start');
  });

  it('bewaart de naam van de speler', async () => {
    const user = userEvent.setup();
    render(<SettingsScreen />);

    const field = screen.getByLabelText('Naam');
    await user.clear(field);
    await user.type(field, 'Mats de Ontdekker');
    // De naam wordt pas bij het verlaten van het veld opgeslagen.
    await user.tab();

    expect(progress().playerName).toBe('Mats de Ontdekker');
  });
});

describe('meldingen', () => {
  it('toont korte, vrolijke meldingen', () => {
    render(<NoticeStack />);
    act(() => {
      pushNotice({ kind: 'badge', title: 'Nieuwe badge!', message: 'Zonnereiziger' });
    });

    const status = screen.getByRole('status');
    expect(within(status).getByText(/Nieuwe badge!/)).toBeInTheDocument();
    expect(within(status).getByText('Zonnereiziger')).toBeInTheDocument();
  });
});
