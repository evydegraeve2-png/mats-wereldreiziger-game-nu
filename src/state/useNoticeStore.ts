import { create } from 'zustand';

export type NoticeKind =
  | 'mission'
  | 'badge'
  | 'stamp'
  | 'unlock'
  | 'level'
  | 'world'
  | 'collect'
  | 'info';

export interface Notice {
  readonly id: number;
  readonly kind: NoticeKind;
  readonly title: string;
  readonly message: string;
  readonly color?: string;
  readonly createdAt: number;
}

interface NoticeStore {
  notices: Notice[];
  dismiss: (id: number) => void;
  clear: () => void;
}

let nextId = 1;

export const useNoticeStore = create<NoticeStore>((set) => ({
  notices: [],
  dismiss: (id) => set((s) => ({ notices: s.notices.filter((n) => n.id !== id) })),
  clear: () => set({ notices: [] }),
}));

/** Korte melding tonen, bv. "Goed gedaan, Mats!". Max 4 tegelijk. */
export function pushNotice(input: Omit<Notice, 'id' | 'createdAt'>): void {
  const notice: Notice = { ...input, id: nextId++, createdAt: Date.now() };
  useNoticeStore.setState((s) => ({ notices: [...s.notices, notice].slice(-4) }));
  // Meldingen verdwijnen vanzelf; de UI mag ze ook eerder wegklikken.
  setTimeout(() => {
    useNoticeStore.getState().dismiss(notice.id);
  }, 3600);
}
