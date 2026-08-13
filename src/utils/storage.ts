/**
 * Veilige localStorage-wrapper.
 *
 * In private-modus (iPad Safari) of met uitgeschakelde opslag gooit
 * localStorage een uitzondering. De game mag daar nooit door crashen.
 */

let memoryFallback: Record<string, string> = {};
let available: boolean | null = null;

function isAvailable(): boolean {
  if (available !== null) return available;
  try {
    const probe = '__mats_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    available = true;
  } catch {
    available = false;
  }
  return available;
}

export function readString(key: string): string | null {
  if (!isAvailable()) return memoryFallback[key] ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return memoryFallback[key] ?? null;
  }
}

export function writeString(key: string, value: string): void {
  if (!isAvailable()) {
    memoryFallback[key] = value;
    return;
  }
  try {
    window.localStorage.setItem(key, value);
  } catch {
    memoryFallback[key] = value;
  }
}

export function removeKey(key: string): void {
  delete memoryFallback[key];
  if (!isAvailable()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* niets te doen */
  }
}

export function readJson<T>(key: string, fallback: T): T {
  const raw = readString(key);
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson(key: string, value: unknown): void {
  try {
    writeString(key, JSON.stringify(value));
  } catch {
    /* niet-serialiseerbaar: negeren */
  }
}

/** Alleen voor tests. */
export function __resetStorageCache(): void {
  available = null;
  memoryFallback = {};
}
