/**
 * Gedeelde invoerstatus.
 *
 * Bewust GEEN React-state: de gameloop leest dit 60 keer per seconde.
 * React-updates per frame zouden de tablet onnodig belasten.
 * Toetsenbord, virtuele joystick en aanraakcamera schrijven allemaal hierin.
 */
export interface InputState {
  /** Bewegingsas links/rechts (-1..1), in cameraruimte. */
  moveX: number;
  /** Bewegingsas voor/achter (-1..1), in cameraruimte. */
  moveY: number;
  /** Springknop ingedrukt gehouden. */
  jumpHeld: boolean;
  /** Sprong die nog niet verwerkt is (edge trigger). */
  jumpQueued: boolean;
  /** Actie (E / actieknop) die nog niet verwerkt is. */
  actionQueued: boolean;
  /** Camerabeweging sinds de vorige frame, in pixels. */
  lookDeltaX: number;
  lookDeltaY: number;
}

export const input: InputState = {
  moveX: 0,
  moveY: 0,
  jumpHeld: false,
  jumpQueued: false,
  actionQueued: false,
  lookDeltaX: 0,
  lookDeltaY: 0,
};

export function resetInput(): void {
  input.moveX = 0;
  input.moveY = 0;
  input.jumpHeld = false;
  input.jumpQueued = false;
  input.actionQueued = false;
  input.lookDeltaX = 0;
  input.lookDeltaY = 0;
}

/** Leest de wachtende sprong en wist hem. */
export function consumeJump(): boolean {
  const value = input.jumpQueued;
  input.jumpQueued = false;
  return value;
}

/** Leest de wachtende actie en wist hem. */
export function consumeAction(): boolean {
  const value = input.actionQueued;
  input.actionQueued = false;
  return value;
}

/** Leest de camerabeweging en wist hem. */
export function consumeLook(): { x: number; y: number } {
  const x = input.lookDeltaX;
  const y = input.lookDeltaY;
  input.lookDeltaX = 0;
  input.lookDeltaY = 0;
  return { x, y };
}

export function queueJump(): void {
  input.jumpQueued = true;
  input.jumpHeld = true;
}

export function releaseJump(): void {
  input.jumpHeld = false;
}

export function queueAction(): void {
  input.actionQueued = true;
}

export function setMoveAxis(x: number, y: number): void {
  input.moveX = x;
  input.moveY = y;
}

export function addLook(dx: number, dy: number): void {
  input.lookDeltaX += dx;
  input.lookDeltaY += dy;
}
