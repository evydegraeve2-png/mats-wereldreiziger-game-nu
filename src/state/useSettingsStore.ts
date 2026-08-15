import { create } from 'zustand';
import type { SettingsState } from '@/data/types';
import { readJson, writeJson } from '@/utils/storage';
import { isLowPowerDevice, prefersReducedMotion } from '@/utils/platform';

export const SETTINGS_STORAGE_KEY = 'mats-wereldreiziger:settings:v1';

export function defaultSettings(): SettingsState {
  return {
    musicVolume: 0.4,
    sfxVolume: 0.7,
    muted: false,
    quality: isLowPowerDevice() ? 'battery-saver' : 'standard',
    reducedMotion: prefersReducedMotion(),
    reducedEffects: false,
    largeText: false,
    highContrast: false,
    subtitles: true,
    showTouchControls: 'auto',
    cameraSensitivity: 1,
    invertCameraX: false,
    shiftLock: false,
  };
}

function loadSettings(): SettingsState {
  const saved = readJson<Partial<SettingsState> | null>(SETTINGS_STORAGE_KEY, null);
  const base = defaultSettings();
  if (!saved || typeof saved !== 'object') return base;
  return {
    musicVolume: clamp01(saved.musicVolume, base.musicVolume),
    sfxVolume: clamp01(saved.sfxVolume, base.sfxVolume),
    muted: typeof saved.muted === 'boolean' ? saved.muted : base.muted,
    quality: saved.quality === 'battery-saver' || saved.quality === 'standard' ? saved.quality : base.quality,
    reducedMotion: typeof saved.reducedMotion === 'boolean' ? saved.reducedMotion : base.reducedMotion,
    reducedEffects:
      typeof saved.reducedEffects === 'boolean' ? saved.reducedEffects : base.reducedEffects,
    largeText: typeof saved.largeText === 'boolean' ? saved.largeText : base.largeText,
    highContrast: typeof saved.highContrast === 'boolean' ? saved.highContrast : base.highContrast,
    subtitles: typeof saved.subtitles === 'boolean' ? saved.subtitles : base.subtitles,
    showTouchControls:
      saved.showTouchControls === 'always' ||
      saved.showTouchControls === 'never' ||
      saved.showTouchControls === 'auto'
        ? saved.showTouchControls
        : base.showTouchControls,
    cameraSensitivity:
      typeof saved.cameraSensitivity === 'number' && Number.isFinite(saved.cameraSensitivity)
        ? Math.min(2, Math.max(0.3, saved.cameraSensitivity))
        : base.cameraSensitivity,
    invertCameraX:
      typeof saved.invertCameraX === 'boolean' ? saved.invertCameraX : base.invertCameraX,
    shiftLock: typeof saved.shiftLock === 'boolean' ? saved.shiftLock : base.shiftLock,
  };
}

function clamp01(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(1, Math.max(0, value))
    : fallback;
}

interface SettingsStore extends SettingsState {
  set: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  toggle: (key: 'muted' | 'reducedMotion' | 'reducedEffects' | 'largeText' | 'highContrast' | 'subtitles' | 'invertCameraX' | 'shiftLock') => void;
  resetSettings: () => void;
}

export const useSettingsStore = create<SettingsStore>((setState, get) => ({
  ...loadSettings(),

  set: (key, value) => {
    setState({ [key]: value } as Partial<SettingsStore>);
    persist(get());
  },

  toggle: (key) => {
    setState({ [key]: !get()[key] } as Partial<SettingsStore>);
    persist(get());
  },

  resetSettings: () => {
    const base = defaultSettings();
    setState(base);
    persist(base as SettingsState);
  },
}));

function persist(state: SettingsState): void {
  writeJson(SETTINGS_STORAGE_KEY, {
    musicVolume: state.musicVolume,
    sfxVolume: state.sfxVolume,
    muted: state.muted,
    quality: state.quality,
    reducedMotion: state.reducedMotion,
    reducedEffects: state.reducedEffects,
    largeText: state.largeText,
    highContrast: state.highContrast,
    subtitles: state.subtitles,
    showTouchControls: state.showTouchControls,
    cameraSensitivity: state.cameraSensitivity,
    invertCameraX: state.invertCameraX,
  });
}
