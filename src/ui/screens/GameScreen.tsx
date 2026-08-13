import { Suspense, lazy, useCallback, useEffect } from 'react';
import { Button } from '@/components/Button';
import { Hud } from '@/ui/hud/Hud';
import { TouchControls } from '@/game/controls/TouchControls';
import { useKeyboardControls } from '@/game/controls/useKeyboardControls';
import { PauseOverlay } from '@/ui/overlays/PauseOverlay';
import { QuizOverlay } from '@/quizzes/QuizOverlay';
import { DialogOverlay } from '@/npc/DialogOverlay';
import { MediaOverlay } from '@/media/MediaOverlay';
import { WorldCompleteOverlay } from '@/ui/overlays/WorldCompleteOverlay';
import { useUiStore } from '@/state/useUiStore';
import { useSessionStore } from '@/state/useSessionStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { getWorld } from '@/worlds';
import { isTouchPrimary } from '@/utils/platform';
import { isWebGLAvailable } from '@/utils/webgl';
import { audio } from '@/game/engine/audio';

/** De 3D-canvas wordt apart geladen: het startscherm blijft zo licht. */
const GameCanvas = lazy(() =>
  import('@/game/engine/GameCanvas').then((m) => ({ default: m.GameCanvas })),
);

export function GameScreen() {
  const activeWorld = useUiStore((s) => s.activeWorld);
  const overlay = useUiStore((s) => s.overlay);
  const openOverlay = useUiStore((s) => s.openOverlay);
  const goTo = useUiStore((s) => s.goTo);
  const prompt = useSessionStore((s) => s.prompt);
  const showTouchControls = useSettingsStore((s) => s.showTouchControls);
  const cameraSensitivity = useSettingsStore((s) => s.cameraSensitivity);
  const invertCameraX = useSettingsStore((s) => s.invertCameraX);

  const world = activeWorld ? getWorld(activeWorld) : undefined;
  const overlayOpen = overlay.kind !== 'none';

  const pause = useCallback(() => {
    if (useUiStore.getState().overlay.kind === 'none') {
      useUiStore.getState().openOverlay({ kind: 'pause' });
    }
  }, []);

  useKeyboardControls({ enabled: !overlayOpen, onPause: pause });

  // Pauzeren wanneer de app naar de achtergrond gaat (tabblad wisselen,
  // tablet vergrendelen). Voorkomt dat Mats "doorloopt".
  useEffect(() => {
    const onHidden = () => {
      if (document.hidden) {
        audio.suspend();
        pause();
      }
    };
    document.addEventListener('visibilitychange', onHidden);
    return () => document.removeEventListener('visibilitychange', onHidden);
  }, [pause]);

  useEffect(() => {
    audio.unlock();
  }, []);

  if (!isWebGLAvailable()) {
    return (
      <div className="screen">
        <div className="screen__body stack center" style={{ maxWidth: 540, margin: 'auto' }}>
          <div style={{ fontSize: '3rem' }} aria-hidden="true">
            🧩
          </div>
          <h1>3D werkt niet op dit toestel</h1>
          <p>
            Deze browser kan geen 3D tonen (WebGL staat uit of wordt niet ondersteund). Probeer een
            andere browser, of zet hardwareversnelling aan in de instellingen van je browser.
          </p>
          <p className="muted">
            De wereldkaart, het paspoort en je foto’s en vlogs werken wél gewoon.
          </p>
          <Button variant="primary" big block icon="🗺️" onClick={() => goTo('map')}>
            Naar de wereldkaart
          </Button>
        </div>
      </div>
    );
  }

  if (!world) {
    return (
      <div className="screen">
        <div className="screen__body stack center">
          <h1>Geen wereld gekozen</h1>
          <Button variant="primary" onClick={() => goTo('map')}>
            Naar de wereldkaart
          </Button>
        </div>
      </div>
    );
  }

  const showTouchUi =
    showTouchControls === 'always' || (showTouchControls === 'auto' && isTouchPrimary());

  return (
    <div className="screen screen--game">
      <Suspense
        fallback={
          <div className="boot-splash">
            <div className="boot-splash__globe" />
            <p>{world.name} wordt geladen…</p>
          </div>
        }
      >
        <GameCanvas world={world} />
      </Suspense>

      <Hud world={world} />

      {!overlayOpen && (
        <TouchControls
          showTouchUi={showTouchUi}
          actionLabel={prompt && !prompt.id.startsWith('locked:') ? prompt.label : null}
          cameraSensitivity={cameraSensitivity}
          invertCameraX={invertCameraX}
          onPause={pause}
        />
      )}

      {overlay.kind === 'pause' && <PauseOverlay world={world} />}
      {overlay.kind === 'quiz' && (
        <QuizOverlay quizId={overlay.quizId} afterMediaId={overlay.afterMediaId} />
      )}
      {overlay.kind === 'dialog' && <DialogOverlay npcId={overlay.npcId} />}
      {overlay.kind === 'media' && (
        <MediaOverlay mediaId={overlay.mediaId} local={overlay.local} />
      )}
      {overlay.kind === 'world-complete' && <WorldCompleteOverlay world={overlay.world} />}
      {overlay.kind === 'gate-locked' && (
        <div className="overlay">
          <div className="overlay__panel center">
            <h2 className="overlay__title">Deze poort is nog dicht</h2>
            <p>{overlay.message}</p>
            <Button variant="primary" onClick={() => openOverlay({ kind: 'none' })}>
              Oké
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
