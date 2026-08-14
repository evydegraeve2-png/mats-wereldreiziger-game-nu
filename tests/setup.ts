import '@testing-library/jest-dom/vitest';
import 'fake-indexeddb/auto';
import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

/**
 * Testomgeving.
 *
 * - jsdom kent geen WebGL, dus 3D-componenten worden in de UI-tests
 *   niet gemount (we testen daar de schermen, niet de renderer).
 * - fake-indexeddb geeft ons een echte IndexedDB in Node.
 * - localStorage wordt tussen tests geleegd zodat opslagtests elkaar
 *   niet beïnvloeden.
 */

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.clearAllTimers();
});

// matchMedia bestaat niet in jsdom.
if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

// AudioContext bestaat niet in jsdom; de audio-engine vangt dit zelf af,
// maar we voorkomen ruis in de testuitvoer.
if (!('AudioContext' in window)) {
  Object.defineProperty(window, 'AudioContext', { value: undefined, writable: true });
}

// jsdom kent geen ResizeObserver; react-three-fiber gebruikt die wel.
if (!('ResizeObserver' in window)) {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(window, 'ResizeObserver', { value: ResizeObserverStub, writable: true });
  Object.defineProperty(globalThis, 'ResizeObserver', {
    value: ResizeObserverStub,
    writable: true,
  });
}

// jsdom heeft geen canvas-implementatie. We geven netjes `null` terug in
// plaats van een "not implemented"-foutmelding; de app valt daardoor
// automatisch terug op de 2D-weergave (zie src/utils/webgl.ts).
HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;

// URL.createObjectURL ontbreekt in jsdom.
if (!URL.createObjectURL) {
  URL.createObjectURL = () => 'blob:mock';
  URL.revokeObjectURL = () => {};
}
