import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { renderHook } from '@testing-library/react';
import {
  consumeAction,
  consumeJump,
  consumeLook,
  input,
  resetInput,
} from '@/game/controls/inputState';
import { useKeyboardControls } from '@/game/controls/useKeyboardControls';
import { TouchControls } from '@/game/controls/TouchControls';
import { inputToWorld, applyLook, createCameraRig } from '@/game/camera/followCamera';

beforeEach(() => {
  resetInput();
});

describe('desktopbediening (toetsenbord)', () => {
  it('WASD en pijltjes bewegen de speler', () => {
    renderHook(() => useKeyboardControls({ enabled: true }));

    fireEvent.keyDown(window, { code: 'KeyW' });
    expect(input.moveY).toBe(1);

    fireEvent.keyDown(window, { code: 'KeyD' });
    expect(input.moveX).toBe(1);

    fireEvent.keyUp(window, { code: 'KeyW' });
    fireEvent.keyUp(window, { code: 'KeyD' });
    expect(input.moveX).toBe(0);
    expect(input.moveY).toBe(0);

    fireEvent.keyDown(window, { code: 'ArrowDown' });
    expect(input.moveY).toBe(-1);
    fireEvent.keyDown(window, { code: 'ArrowLeft' });
    expect(input.moveX).toBe(-1);
  });

  it('spatie zet één sprong klaar en houdt de knop bij', () => {
    renderHook(() => useKeyboardControls({ enabled: true }));

    fireEvent.keyDown(window, { code: 'Space' });
    expect(input.jumpHeld).toBe(true);
    expect(consumeJump()).toBe(true);
    // Tweede keer lezen zonder nieuwe druk = geen sprong.
    expect(consumeJump()).toBe(false);

    fireEvent.keyUp(window, { code: 'Space' });
    expect(input.jumpHeld).toBe(false);
  });

  it('herhaalde toetsaanslagen tellen niet als nieuwe sprong', () => {
    renderHook(() => useKeyboardControls({ enabled: true }));

    fireEvent.keyDown(window, { code: 'Space' });
    consumeJump();
    fireEvent.keyDown(window, { code: 'Space', repeat: true });
    expect(consumeJump()).toBe(false);
  });

  it('E start een interactie', () => {
    renderHook(() => useKeyboardControls({ enabled: true }));
    fireEvent.keyDown(window, { code: 'KeyE' });
    expect(consumeAction()).toBe(true);
    expect(consumeAction()).toBe(false);
  });

  it('Escape roept de pauze aan', () => {
    const onPause = vi.fn();
    renderHook(() => useKeyboardControls({ enabled: true, onPause }));
    fireEvent.keyDown(window, { code: 'Escape' });
    expect(onPause).toHaveBeenCalledTimes(1);
  });

  it('doet niets als de bediening uit staat', () => {
    renderHook(() => useKeyboardControls({ enabled: false }));
    fireEvent.keyDown(window, { code: 'KeyW' });
    expect(input.moveY).toBe(0);
  });

  it('laat alle toetsen los als het venster de focus verliest', () => {
    renderHook(() => useKeyboardControls({ enabled: true }));
    fireEvent.keyDown(window, { code: 'KeyW' });
    fireEvent.keyDown(window, { code: 'Space' });
    fireEvent.blur(window);
    expect(input.moveY).toBe(0);
    expect(input.jumpHeld).toBe(false);
  });
});

describe('aanraakbediening (tablet)', () => {
  const noop = () => {};

  it('toont een grote springknop op touch-toestellen', () => {
    render(
      <TouchControls
        showTouchUi
        actionLabel={null}
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={noop}
      />,
    );
    expect(screen.getByLabelText('Springen')).toBeInTheDocument();
    expect(screen.getByLabelText('Pauze')).toBeInTheDocument();
  });

  it('verbergt de springknop wanneer aanraakbediening uit staat', () => {
    render(
      <TouchControls
        showTouchUi={false}
        actionLabel={null}
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={noop}
      />,
    );
    expect(screen.queryByLabelText('Springen')).not.toBeInTheDocument();
  });

  it('de springknop zet een sprong klaar', () => {
    render(
      <TouchControls
        showTouchUi
        actionLabel={null}
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={noop}
      />,
    );
    fireEvent.pointerDown(screen.getByLabelText('Springen'));
    expect(consumeJump()).toBe(true);
    fireEvent.pointerUp(screen.getByLabelText('Springen'));
    expect(input.jumpHeld).toBe(false);
  });

  it('toont de actieknop alleen als er iets te doen is', () => {
    const { rerender } = render(
      <TouchControls
        showTouchUi
        actionLabel={null}
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={noop}
      />,
    );
    expect(screen.queryByText('Praten')).not.toBeInTheDocument();

    rerender(
      <TouchControls
        showTouchUi
        actionLabel="Praten"
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={noop}
      />,
    );
    expect(screen.getByText('Praten')).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByText('Praten'));
    expect(consumeAction()).toBe(true);
  });

  it('de pauzeknop werkt', () => {
    const onPause = vi.fn();
    render(
      <TouchControls
        showTouchUi
        actionLabel={null}
        cameraSensitivity={1}
        invertCameraX={false}
        onPause={onPause}
      />,
    );
    fireEvent.pointerDown(screen.getByLabelText('Pauze'));
    expect(onPause).toHaveBeenCalled();
  });
});

describe('camera', () => {
  it('zet invoerassen om naar wereldrichtingen', () => {
    // Startstand: yaw = PI betekent vooruit = +z.
    const forward = inputToWorld(Math.PI, 0, 1);
    expect(forward.x).toBeCloseTo(0, 5);
    expect(forward.z).toBeCloseTo(1, 5);

    const right = inputToWorld(Math.PI, 1, 0);
    expect(right.x).toBeCloseTo(-1, 5);
    expect(right.z).toBeCloseTo(0, 5);
  });

  it('normaliseert diagonaal lopen (niet sneller schuin)', () => {
    const diagonal = inputToWorld(0, 1, 1);
    expect(Math.hypot(diagonal.x, diagonal.z)).toBeCloseTo(1, 5);
  });

  it('begrenst de kantelhoek van de camera', () => {
    const rig = createCameraRig([0, 0, 0]);
    applyLook(rig, 0, 100000);
    expect(rig.pitch).toBeLessThanOrEqual(1.05);
    applyLook(rig, 0, -100000);
    expect(rig.pitch).toBeGreaterThanOrEqual(-0.25);
  });

  it('leest de camerabeweging en wist die daarna', () => {
    input.lookDeltaX = 12;
    input.lookDeltaY = -4;
    expect(consumeLook()).toEqual({ x: 12, y: -4 });
    expect(consumeLook()).toEqual({ x: 0, y: 0 });
  });
});
