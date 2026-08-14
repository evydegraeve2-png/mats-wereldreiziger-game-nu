import { useEffect } from 'react';
import { queueAction, queueJump, releaseJump, setMoveAxis } from '@/game/controls/inputState';

/**
 * Toetsenbordbediening voor desktop:
 *   WASD / pijltjes = lopen
 *   spatie          = springen
 *   E               = interactie
 *   Escape          = pauze (via onPause)
 */
export function useKeyboardControls(options: { enabled: boolean; onPause?: () => void }): void {
  const { enabled, onPause } = options;

  useEffect(() => {
    if (!enabled) return;

    const held = new Set<string>();

    const updateAxes = () => {
      const left = held.has('KeyA') || held.has('ArrowLeft') ? 1 : 0;
      const right = held.has('KeyD') || held.has('ArrowRight') ? 1 : 0;
      const forward = held.has('KeyW') || held.has('ArrowUp') ? 1 : 0;
      const back = held.has('KeyS') || held.has('ArrowDown') ? 1 : 0;
      setMoveAxis(right - left, forward - back);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) {
        // Herhaalde toetsaanslagen niet als nieuwe sprong tellen.
        if (event.code === 'Space') event.preventDefault();
        return;
      }
      switch (event.code) {
        case 'Space':
          event.preventDefault();
          queueJump();
          break;
        case 'KeyE':
          queueAction();
          break;
        case 'Escape':
          onPause?.();
          break;
        default:
          break;
      }
      if (
        event.code.startsWith('Arrow') ||
        ['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)
      ) {
        event.preventDefault();
        held.add(event.code);
        updateAxes();
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.code === 'Space') releaseJump();
      if (held.delete(event.code)) updateAxes();
    };

    const onBlur = () => {
      held.clear();
      releaseJump();
      updateAxes();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      onBlur();
    };
  }, [enabled, onPause]);
}
