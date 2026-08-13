/**
 * Controleert of WebGL beschikbaar is.
 *
 * Zonder deze controle krijg je op een toestel zonder (of met
 * uitgeschakelde) WebGL een wit scherm. Nu tonen we een nette uitleg.
 */

let cached: boolean | null = null;

export function isWebGLAvailable(): boolean {
  if (cached !== null) return cached;
  if (typeof document === 'undefined') {
    cached = false;
    return cached;
  }
  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl');
    cached = context !== null;
  } catch {
    cached = false;
  }
  return cached;
}

/** Alleen voor tests. */
export function __setWebGLAvailable(value: boolean | null): void {
  cached = value;
}
