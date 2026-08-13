import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { Overlay } from '@/components/Overlay';
import { MediaThumbnail, MediaViewer } from '@/media/MediaViewer';
import { MEDIA_MANIFEST } from '@/media/mediaManifest';
import { useLocalMediaStore } from '@/media/useLocalMediaStore';
import { formatSize } from '@/media/localMediaDb';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { WORLDS } from '@/worlds';
import type { CountryId, LocalMediaItem, MediaItem, MediaType } from '@/data/types';

type Filter = 'all' | CountryId | 'global';

/**
 * Galerij met twee bronnen:
 *  1. bestanden uit de repository (public/content/...)
 *  2. eigen foto's en video's die lokaal in IndexedDB staan
 */
export function GalleryScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const watchMedia = useProgressStore((s) => s.watchMedia);
  const grantReward = useProgressStore((s) => s.grantReward);
  const badges = useProgressStore((s) => s.badges);

  const { items: localItems, refresh, add, remove, error } = useLocalMediaStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [viewing, setViewing] = useState<{ item: MediaItem | LocalMediaItem; local: boolean } | null>(
    null,
  );
  const [showUpload, setShowUpload] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const repoItems = useMemo(
    () =>
      MEDIA_MANIFEST.filter((m) => m.visible).filter(
        (m) => filter === 'all' || m.country === filter,
      ),
    [filter],
  );

  const ownItems = useMemo(
    () => localItems.filter((m) => filter === 'all' || m.country === filter),
    [localItems, filter],
  );

  const openItem = (item: MediaItem | LocalMediaItem, local: boolean) => {
    setViewing({ item, local });
    if (!local) watchMedia(item.id);
  };

  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Foto’s en vlogs</h1>
        <Button variant="primary" icon="＋" onClick={() => setShowUpload(true)}>
          Toevoegen
        </Button>
      </div>

      <div className="screen__body stack">
        <div className="choice-row">
          <button
            type="button"
            className="choice"
            data-selected={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            Alles
          </button>
          {WORLDS.map((world) => (
            <button
              key={world.id}
              type="button"
              className="choice"
              data-selected={filter === world.id}
              onClick={() => setFilter(world.id)}
            >
              {world.name}
            </button>
          ))}
          <button
            type="button"
            className="choice"
            data-selected={filter === 'global'}
            onClick={() => setFilter('global')}
          >
            Algemeen
          </button>
        </div>

        {error && (
          <div className="card" style={{ borderColor: 'var(--c-danger)' }}>
            <p style={{ margin: 0 }}>⚠️ {error}</p>
          </div>
        )}

        {/* Eigen media */}
        <section className="stack">
          <h2>Mijn eigen foto’s en vlogs ({ownItems.length})</h2>
          {ownItems.length === 0 ? (
            <p className="muted">
              Nog niets toegevoegd. Tik op <strong>Toevoegen</strong> om een foto of filmpje van dit
              toestel toe te voegen. Alles blijft lokaal en wordt nergens geüpload.
            </p>
          ) : (
            <div className="grid">
              {ownItems.map((item) => (
                <article key={item.id} className="card">
                  <MediaThumbnail item={item} local />
                  <h3 className="card__title" style={{ fontSize: '1.05rem', marginTop: '0.7rem' }}>
                    {item.title}
                  </h3>
                  <p className="card__meta">
                    {item.type === 'photo' ? '🖼️ Foto' : '🎬 Video'} · {formatSize(item.size)} ·{' '}
                    {labelForCountry(item.country)}
                  </p>
                  {item.description && <p>{item.description}</p>}
                  <div className="row">
                    <Button variant="primary" icon="▶" onClick={() => openItem(item, true)}>
                      Bekijken
                    </Button>
                    <Button variant="danger" icon="🗑" onClick={() => setConfirmDelete(item.id)}>
                      Verwijderen
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Media uit de repository */}
        <section className="stack">
          <h2>Reisverslagen in de game ({repoItems.length})</h2>
          <p className="muted">
            Deze bestanden staan in de map <code>public/content/</code>. Zie CONTENT-GUIDE.md om er
            zelf bij te zetten.
          </p>
          <div className="grid">
            {repoItems.map((item) => (
              <article key={item.id} className="card">
                <MediaThumbnail item={item} />
                <h3 className="card__title" style={{ fontSize: '1.05rem', marginTop: '0.7rem' }}>
                  {item.title}
                </h3>
                <p className="card__meta">
                  {item.type === 'photo' ? '🖼️ Foto' : '🎬 Vlog'} · {labelForCountry(item.country)}
                </p>
                <p>{item.description}</p>
                <Button variant="primary" icon="▶" onClick={() => openItem(item, false)}>
                  Bekijken
                </Button>
              </article>
            ))}
          </div>
        </section>
      </div>

      {viewing && (
        <Overlay title={viewing.item.title} wide onClose={() => setViewing(null)}>
          <MediaViewer item={viewing.item} local={viewing.local} />
          <p style={{ marginTop: '0.8rem' }}>{viewing.item.description}</p>
        </Overlay>
      )}

      {showUpload && (
        <UploadDialog
          onClose={() => setShowUpload(false)}
          onSave={async (input) => {
            const saved = await add(input);
            if (saved) {
              setShowUpload(false);
              if (!badges.includes('badge-reporter')) {
                grantReward({ badge: 'badge-reporter', xp: 40, coins: 15 });
              }
            }
          }}
        />
      )}

      {confirmDelete && (
        <Overlay title="Verwijderen?">
          <p>Weet je zeker dat je dit bestand van dit toestel wilt verwijderen?</p>
          <div className="row">
            <Button
              variant="danger"
              onClick={async () => {
                await remove(confirmDelete);
                setConfirmDelete(null);
              }}
            >
              Ja, verwijderen
            </Button>
            <Button variant="secondary" onClick={() => setConfirmDelete(null)}>
              Nee, bewaren
            </Button>
          </div>
        </Overlay>
      )}
    </div>
  );
}

function labelForCountry(country: string): string {
  if (country === 'global') return 'Algemeen';
  return WORLDS.find((w) => w.id === country)?.name ?? country;
}

interface UploadInput {
  title: string;
  type: MediaType;
  country: CountryId | 'global';
  description: string;
  file: File;
}

function UploadDialog({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (input: UploadInput) => Promise<void>;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [country, setCountry] = useState<CountryId | 'global'>('global');
  const [busy, setBusy] = useState(false);

  const type: MediaType = file?.type.startsWith('video') ? 'video' : 'photo';

  return (
    <Overlay title="Foto of vlog toevoegen" onClose={onClose} closeLabel="Annuleren">
      <p className="muted">
        Kies een bestand van dit toestel. Het wordt alleen lokaal opgeslagen (IndexedDB) en gaat
        nooit naar internet.
      </p>

      <div className="field">
        <label htmlFor="media-file">Bestand</label>
        <input
          id="media-file"
          type="file"
          accept="image/*,video/*"
          style={{
            width: '100%',
            minHeight: 56,
            padding: '0.7rem',
            borderRadius: 18,
            border: '2px solid var(--c-border)',
            background: 'rgba(255,255,255,0.08)',
            color: 'var(--c-text)',
          }}
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            if (selected && !title) setTitle(selected.name.replace(/\.[^.]+$/, ''));
          }}
        />
        {file && (
          <p className="muted" style={{ marginTop: '0.4rem' }}>
            {type === 'photo' ? '🖼️ Foto' : '🎬 Video'} · {formatSize(file.size)}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="media-title">Titel</label>
        <input
          id="media-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Bijvoorbeeld: Zwemmen in Larnaca"
        />
      </div>

      <div className="field">
        <label htmlFor="media-desc">Beschrijving</label>
        <input
          id="media-desc"
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Korte uitleg (mag leeg blijven)"
        />
      </div>

      <div className="field">
        <label>Bij welk land hoort dit?</label>
        <div className="choice-row">
          {WORLDS.map((world) => (
            <button
              key={world.id}
              type="button"
              className="choice"
              data-selected={country === world.id}
              onClick={() => setCountry(world.id)}
            >
              {world.name}
            </button>
          ))}
          <button
            type="button"
            className="choice"
            data-selected={country === 'global'}
            onClick={() => setCountry('global')}
          >
            Algemeen
          </button>
        </div>
      </div>

      <Button
        variant="primary"
        big
        block
        icon="💾"
        disabled={!file || busy}
        aria-disabled={!file || busy}
        onClick={async () => {
          if (!file) return;
          setBusy(true);
          await onSave({ title, type, country, description, file });
          setBusy(false);
        }}
      >
        {busy ? 'Bezig met opslaan…' : 'Opslaan op dit toestel'}
      </Button>
    </Overlay>
  );
}
