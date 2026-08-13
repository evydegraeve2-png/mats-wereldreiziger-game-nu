import { create } from 'zustand';
import type { LocalMediaItem } from '@/data/types';
import {
  addLocalMedia,
  clearLocalMedia,
  deleteLocalMedia,
  getLocalMediaBlob,
  listLocalMedia,
  type AddMediaInput,
} from '@/media/localMediaDb';

interface LocalMediaStore {
  items: LocalMediaItem[];
  loading: boolean;
  error: string | null;
  /** Object-URL's die we zelf aangemaakt hebben en weer moeten opruimen. */
  urls: Record<string, string>;

  refresh: () => Promise<void>;
  add: (input: AddMediaInput) => Promise<LocalMediaItem | null>;
  remove: (id: string) => Promise<void>;
  clear: () => Promise<void>;
  /** Geeft een afspeelbare URL voor een lokaal bestand. */
  resolveUrl: (id: string) => Promise<string | null>;
  releaseUrls: () => void;
}

export const useLocalMediaStore = create<LocalMediaStore>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  urls: {},

  refresh: async () => {
    set({ loading: true, error: null });
    try {
      const items = await listLocalMedia();
      set({ items, loading: false });
    } catch {
      set({ loading: false, error: 'De opgeslagen media kon niet geladen worden.' });
    }
  },

  add: async (input) => {
    set({ error: null });
    try {
      const item = await addLocalMedia(input);
      set((s) => ({ items: [item, ...s.items] }));
      return item;
    } catch {
      set({ error: 'Opslaan is niet gelukt. Is er genoeg ruimte vrij op het toestel?' });
      return null;
    }
  },

  remove: async (id) => {
    try {
      await deleteLocalMedia(id);
      const url = get().urls[id];
      if (url) URL.revokeObjectURL(url);
      set((s) => {
        const urls = { ...s.urls };
        delete urls[id];
        return { items: s.items.filter((i) => i.id !== id), urls };
      });
    } catch {
      set({ error: 'Verwijderen is niet gelukt.' });
    }
  },

  clear: async () => {
    try {
      await clearLocalMedia();
      get().releaseUrls();
      set({ items: [] });
    } catch {
      set({ error: 'Wissen is niet gelukt.' });
    }
  },

  resolveUrl: async (id) => {
    const existing = get().urls[id];
    if (existing) return existing;
    const blob = await getLocalMediaBlob(id);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    set((s) => ({ urls: { ...s.urls, [id]: url } }));
    return url;
  },

  releaseUrls: () => {
    for (const url of Object.values(get().urls)) URL.revokeObjectURL(url);
    set({ urls: {} });
  },
}));
