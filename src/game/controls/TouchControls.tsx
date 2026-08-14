import { useCallback, useEffect, useRef, useState } from 'react';
import { addLook, queueAction, queueJump, releaseJump, setMoveAxis } from '@/game/controls/inputState';
import styles from './TouchControls.module.css';

const JOYSTICK_RADIUS = 62;
const DEAD_ZONE = 0.14;

interface Props {
  /** Toon de virtuele joystick en knoppen (tablet/telefoon). */
  showTouchUi: boolean;
  /** Label van de actie die nu mogelijk is; null = actieknop uit. */
  actionLabel: string | null;
  cameraSensitivity: number;
  invertCameraX: boolean;
  onPause: () => void;
}

interface StickState {
  pointerId: number;
  originX: number;
  originY: number;
  x: number;
  y: number;
}

/**
 * Aanraakbediening: virtuele joystick links, camera slepen rechts,
 * grote spring- en actieknop. Werkt ook met een muis (desktop) voor
 * het draaien van de camera.
 *
 * Alle knoppen zijn minstens 64px groot en reageren op pointerdown,
 * dus er is geen hover nodig.
 */
export function TouchControls({
  showTouchUi,
  actionLabel,
  cameraSensitivity,
  invertCameraX,
  onPause,
}: Props) {
  const layerRef = useRef<HTMLDivElement>(null);
  const stickRef = useRef<StickState | null>(null);
  const lookRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const [stick, setStick] = useState<{ x: number; y: number; baseX: number; baseY: number } | null>(
    null,
  );

  const applyStick = useCallback((dx: number, dy: number) => {
    const length = Math.hypot(dx, dy);
    const clamped = Math.min(length, JOYSTICK_RADIUS);
    const nx = length > 0 ? (dx / length) * (clamped / JOYSTICK_RADIUS) : 0;
    const ny = length > 0 ? (dy / length) * (clamped / JOYSTICK_RADIUS) : 0;
    const magnitude = Math.hypot(nx, ny);
    if (magnitude < DEAD_ZONE) {
      setMoveAxis(0, 0);
    } else {
      // Naar boven duwen = vooruit lopen.
      setMoveAxis(nx, -ny);
    }
  }, []);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (target.closest('button')) return; // knoppen regelen zichzelf

      const rect = layerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const localX = event.clientX - rect.left;
      const isLeftHalf = localX < rect.width * 0.5;

      if (showTouchUi && isLeftHalf && stickRef.current === null) {
        stickRef.current = {
          pointerId: event.pointerId,
          originX: event.clientX,
          originY: event.clientY,
          x: 0,
          y: 0,
        };
        setStick({ x: 0, y: 0, baseX: localX, baseY: event.clientY - rect.top });
        applyStick(0, 0);
        layerRef.current?.setPointerCapture(event.pointerId);
        return;
      }

      if (lookRef.current === null) {
        lookRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
        layerRef.current?.setPointerCapture(event.pointerId);
      }
    },
    [applyStick, showTouchUi],
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const current = stickRef.current;
      if (current && current.pointerId === event.pointerId) {
        const dx = event.clientX - current.originX;
        const dy = event.clientY - current.originY;
        current.x = dx;
        current.y = dy;
        applyStick(dx, dy);
        const length = Math.hypot(dx, dy);
        const scale = length > JOYSTICK_RADIUS ? JOYSTICK_RADIUS / length : 1;
        setStick((prev) =>
          prev ? { ...prev, x: dx * scale, y: dy * scale } : prev,
        );
        return;
      }

      const look = lookRef.current;
      if (look && look.pointerId === event.pointerId) {
        const dx = event.clientX - look.x;
        const dy = event.clientY - look.y;
        look.x = event.clientX;
        look.y = event.clientY;
        addLook(dx * cameraSensitivity * (invertCameraX ? -1 : 1), dy * cameraSensitivity);
      }
    },
    [applyStick, cameraSensitivity, invertCameraX],
  );

  const endPointer = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (stickRef.current?.pointerId === event.pointerId) {
      stickRef.current = null;
      setStick(null);
      setMoveAxis(0, 0);
    }
    if (lookRef.current?.pointerId === event.pointerId) {
      lookRef.current = null;
    }
  }, []);

  // Veiligheidsnet: bij verlaten van het scherm alles loslaten.
  useEffect(() => {
    const stop = () => {
      stickRef.current = null;
      lookRef.current = null;
      setStick(null);
      setMoveAxis(0, 0);
      releaseJump();
    };
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', stop);
      stop();
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className={styles.layer}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPointer}
      onPointerCancel={endPointer}
      onContextMenu={(e) => e.preventDefault()}
    >
      {showTouchUi && stick && (
        <div
          className={styles.joystick}
          style={{ left: stick.baseX, top: stick.baseY }}
          aria-hidden="true"
        >
          <div className={styles.joystickThumb} style={{ transform: `translate(${stick.x}px, ${stick.y}px)` }} />
        </div>
      )}

      <div className={styles.buttons}>
        {actionLabel && (
          <button
            type="button"
            className={`${styles.button} ${styles.actionButton}`}
            onPointerDown={(e) => {
              e.stopPropagation();
              queueAction();
            }}
          >
            <span className={styles.buttonIcon}>✋</span>
            <span className={styles.buttonLabel}>{actionLabel}</span>
          </button>
        )}
        {showTouchUi && (
          <button
            type="button"
            className={`${styles.button} ${styles.jumpButton}`}
            aria-label="Springen"
            onPointerDown={(e) => {
              e.stopPropagation();
              queueJump();
            }}
            onPointerUp={(e) => {
              e.stopPropagation();
              releaseJump();
            }}
            onPointerCancel={() => releaseJump()}
            onPointerLeave={() => releaseJump()}
          >
            <span className={styles.buttonIcon}>⤒</span>
            <span className={styles.buttonLabel}>Spring</span>
          </button>
        )}
      </div>

      <button
        type="button"
        className={styles.pauseButton}
        aria-label="Pauze"
        onPointerDown={(e) => {
          e.stopPropagation();
          onPause();
        }}
      >
        ❚❚
      </button>
    </div>
  );
}
