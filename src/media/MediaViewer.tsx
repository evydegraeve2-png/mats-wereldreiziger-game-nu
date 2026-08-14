import { useEffect, useRef, useState } from 'react';
import type { LocalMediaItem, MediaItem } from '@/data/types';
import { assetUrl } from '@/utils/assets';
import { useLocalMediaStore } from '@/media/useLocalMediaStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { Button } from '@/components/Button';

/**
 * Toont één foto of video - uit de repository óf uit de lokale opslag.
 *
 * Belangrijk voor prestaties: video's krijgen `preload="none"`, zodat er
 * bij het starten van de game niets zwaars gedownload wordt. Pas als je
 * op play drukt begint het laden.
 */

interface Props {
  item: MediaItem | LocalMediaItem;
  local?: boolean;
  autoPlay?: boolean;
  onEnded?: () => void;
  maxHeight?: number;
}

function isRepositoryItem(item: MediaItem | LocalMediaItem): item is MediaItem {
  return 'file' in item;
}

export function MediaViewer({ item, local = false, autoPlay = false, onEnded, maxHeight = 420 }: Props) {
  const resolveUrl = useLocalMediaStore((s) => s.resolveUrl);
  const subtitles = useSettingsStore((s) => s.subtitles);
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    setUrl(null);

    if (local) {
      void resolveUrl(item.id).then((resolved) => {
        if (cancelled) return;
        if (resolved) setUrl(resolved);
        else setFailed(true);
      });
    } else if (isRepositoryItem(item)) {
      setUrl(assetUrl(item.file));
    } else {
      setFailed(true);
    }

    return () => {
      cancelled = true;
    };
  }, [item, local, resolveUrl]);

  const captions =
    !local && isRepositoryItem(item) && item.captions ? assetUrl(item.captions) : null;

  if (failed || (!url && !local)) {
    if (failed) return <MissingMedia item={item} />;
  }

  if (!url) {
    return (
      <div className="card center" style={{ minHeight: 160, display: 'grid', placeItems: 'center' }}>
        <p className="muted">Bezig met laden…</p>
      </div>
    );
  }

  if (item.type === 'photo') {
    return (
      <img
        src={url}
        alt={item.title}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          maxHeight,
          objectFit: 'contain',
          borderRadius: 14,
          background: '#08182a',
        }}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="stack">
      <video
        ref={videoRef}
        src={url}
        controls
        playsInline
        preload="none"
        autoPlay={autoPlay}
        onEnded={onEnded}
        onError={() => setFailed(true)}
        style={{
          width: '100%',
          maxHeight,
          borderRadius: 14,
          background: '#000',
        }}
      >
        {captions && subtitles && (
          <track kind="subtitles" srcLang="nl" label="Nederlands" src={captions} default />
        )}
      </video>
      <div className="row">
        <Button
          variant="secondary"
          icon="⛶"
          onClick={() => {
            const element = videoRef.current as
              | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
              | null;
            if (!element) return;
            if (element.requestFullscreen) void element.requestFullscreen().catch(() => undefined);
            else element.webkitEnterFullscreen?.();
          }}
        >
          Volledig scherm
        </Button>
      </div>
    </div>
  );
}

function MissingMedia({ item }: { item: MediaItem | LocalMediaItem }) {
  const path = isRepositoryItem(item) ? item.file : null;
  return (
    <div
      className="card center"
      style={{ minHeight: 180, display: 'grid', placeItems: 'center', gap: '0.4rem' }}
    >
      <div style={{ fontSize: '2.4rem' }} aria-hidden="true">
        {item.type === 'photo' ? '🖼️' : '🎬'}
      </div>
      <p style={{ margin: 0 }}>
        <strong>{item.title}</strong>
      </p>
      <p className="muted" style={{ margin: 0 }}>
        Dit bestand staat er nog niet.
      </p>
      {path && (
        <p className="muted" style={{ margin: 0, fontSize: '0.82rem' }}>
          Verwacht op: <code>public/{path}</code>
        </p>
      )}
    </div>
  );
}

/** Kleine thumbnail met terugval op een icoon. */
export function MediaThumbnail({
  item,
  local = false,
  size = 150,
}: {
  item: MediaItem | LocalMediaItem;
  local?: boolean;
  size?: number;
}) {
  const resolveUrl = useLocalMediaStore((s) => s.resolveUrl);
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFailed(false);
    if (local) {
      if (item.type === 'photo') {
        void resolveUrl(item.id).then((resolved) => {
          if (!cancelled) setUrl(resolved);
        });
      } else {
        setUrl(null);
      }
    } else if (isRepositoryItem(item)) {
      setUrl(assetUrl(item.thumbnail ?? item.file));
    }
    return () => {
      cancelled = true;
    };
  }, [item, local, resolveUrl]);

  const showImage = url && !failed && (item.type === 'photo' || !local);

  return (
    <div
      style={{
        height: size,
        borderRadius: 14,
        overflow: 'hidden',
        background: '#0a2136',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      {showImage ? (
        <img
          src={url}
          alt=""
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setFailed(true)}
        />
      ) : (
        <span style={{ fontSize: '2.4rem' }} aria-hidden="true">
          {item.type === 'photo' ? '🖼️' : '🎬'}
        </span>
      )}
    </div>
  );
}
