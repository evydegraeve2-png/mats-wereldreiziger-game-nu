import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { MediaViewer } from '@/media/MediaViewer';
import { getMediaItem } from '@/media/mediaManifest';
import { useLocalMediaStore } from '@/media/useLocalMediaStore';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';

/**
 * Vlog- of fotovenster in het spel (tv-scherm, NPC, informatiebord).
 * Na afloop kan er automatisch een quizvraag volgen.
 */
export function MediaOverlay({ mediaId, local = false }: { mediaId: string; local?: boolean }) {
  const closeOverlay = useUiStore((s) => s.closeOverlay);
  const openOverlay = useUiStore((s) => s.openOverlay);
  const watchMedia = useProgressStore((s) => s.watchMedia);
  const localItems = useLocalMediaStore((s) => s.items);
  const refreshLocal = useLocalMediaStore((s) => s.refresh);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    if (local) void refreshLocal();
  }, [local, refreshLocal]);

  const item = useMemo(
    () => (local ? localItems.find((i) => i.id === mediaId) : getMediaItem(mediaId)),
    [local, localItems, mediaId],
  );

  useEffect(() => {
    if (item && !local) watchMedia(item.id);
  }, [item, local, watchMedia]);

  if (!item) {
    return (
      <div className="overlay" role="dialog" aria-modal="true">
        <div className="overlay__panel">
          <h2 className="overlay__title">Niets te zien</h2>
          <p className="muted">Dit bestand is (nog) niet beschikbaar.</p>
          <Button variant="primary" onClick={closeOverlay}>
            Sluiten
          </Button>
        </div>
      </div>
    );
  }

  const followUpQuiz = !local && 'quizId' in item ? item.quizId : undefined;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="overlay__panel overlay__panel--wide">
        <h2 className="overlay__title">🎬 {item.title}</h2>
        <MediaViewer item={item} local={local} onEnded={() => setEnded(true)} maxHeight={420} />
        <p style={{ marginTop: '0.8rem' }}>{item.description}</p>

        <div className="row" style={{ marginTop: '1rem' }}>
          {followUpQuiz && (
            <Button
              variant={ended ? 'primary' : 'secondary'}
              icon="❓"
              onClick={() => openOverlay({ kind: 'quiz', quizId: followUpQuiz, afterMediaId: item.id })}
            >
              Vraag na de vlog
            </Button>
          )}
          <span className="spacer" />
          <Button variant="success" icon="▶" onClick={closeOverlay}>
            Verder spelen
          </Button>
        </div>
      </div>
    </div>
  );
}
