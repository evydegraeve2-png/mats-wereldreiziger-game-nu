import { create } from 'zustand';
import type { CountryId } from '@/data/types';

/** Alle schermen van de app. Bewust géén router: werkt zo ook offline op elk subpad. */
export type ScreenId =
  | 'start'
  | 'map'
  | 'game'
  | 'passport'
  | 'avatar'
  | 'gallery'
  | 'settings'
  | 'install';

/** Overlay die bovenop het spel getoond wordt. */
export type OverlayState =
  | { readonly kind: 'none' }
  | { readonly kind: 'pause' }
  | { readonly kind: 'dialog'; readonly npcId: string }
  | { readonly kind: 'quiz'; readonly quizId: string; readonly afterMediaId?: string }
  | { readonly kind: 'media'; readonly mediaId: string; readonly local?: boolean }
  | { readonly kind: 'world-complete'; readonly world: CountryId }
  | { readonly kind: 'gate-locked'; readonly gateId: string; readonly message: string };

interface UiStore {
  screen: ScreenId;
  activeWorld: CountryId | null;
  overlay: OverlayState;
  /** Toont het scherm "draai je tablet" wanneer nodig. */
  showRotateHint: boolean;

  goTo: (screen: ScreenId) => void;
  playWorld: (world: CountryId) => void;
  leaveGame: () => void;
  openOverlay: (overlay: OverlayState) => void;
  closeOverlay: () => void;
  setRotateHint: (show: boolean) => void;
}

export const useUiStore = create<UiStore>((set) => ({
  screen: 'start',
  activeWorld: null,
  overlay: { kind: 'none' },
  showRotateHint: false,

  goTo: (screen) => set({ screen, overlay: { kind: 'none' } }),
  playWorld: (world) => set({ screen: 'game', activeWorld: world, overlay: { kind: 'none' } }),
  leaveGame: () => set({ screen: 'map', overlay: { kind: 'none' } }),
  openOverlay: (overlay) => set({ overlay }),
  closeOverlay: () => set({ overlay: { kind: 'none' } }),
  setRotateHint: (showRotateHint) => set({ showRotateHint }),
}));

export function isOverlayOpen(overlay: OverlayState): boolean {
  return overlay.kind !== 'none';
}
