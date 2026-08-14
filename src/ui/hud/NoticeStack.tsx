import { useNoticeStore } from '@/state/useNoticeStore';

const ICONS: Record<string, string> = {
  mission: '🎯',
  badge: '🏅',
  stamp: '🛂',
  unlock: '🗺️',
  level: '⬆️',
  world: '🏁',
  collect: '⭐',
  info: '💬',
};

/** Korte, vrolijke meldingen bovenaan het scherm. */
export function NoticeStack() {
  const notices = useNoticeStore((s) => s.notices);
  if (notices.length === 0) return null;

  return (
    <div className="notices" role="status" aria-live="polite">
      {notices.map((notice) => (
        <div
          key={notice.id}
          className="notice"
          style={notice.color ? { borderColor: notice.color } : undefined}
        >
          <div className="notice__title">
            {ICONS[notice.kind] ?? '✨'} {notice.title}
          </div>
          <div className="notice__message">{notice.message}</div>
        </div>
      ))}
    </div>
  );
}
