import { beforeEach, describe, expect, it } from 'vitest';
import {
  addLocalMedia,
  clearLocalMedia,
  deleteLocalMedia,
  formatSize,
  getLocalMediaBlob,
  listLocalMedia,
} from '@/media/localMediaDb';
import { useLocalMediaStore } from '@/media/useLocalMediaStore';
import { getMediaForCountry, getVisibleMedia } from '@/media/mediaManifest';
import { assetUrl } from '@/utils/assets';

function fakeFile(name: string, type: string, size = 1024): File {
  return new File([new Uint8Array(size)], name, { type });
}

beforeEach(async () => {
  await clearLocalMedia();
  useLocalMediaStore.setState({ items: [], urls: {}, error: null, loading: false });
});

describe('lokale media-opslag (IndexedDB)', () => {
  it('slaat een foto op en leest hem terug', async () => {
    const saved = await addLocalMedia({
      title: 'Zwemmen in Larnaca',
      type: 'photo',
      country: 'cyprus',
      description: 'Lekker warm water',
      file: fakeFile('strand.jpg', 'image/jpeg', 2048),
    });

    expect(saved.id).toMatch(/^local-/);
    expect(saved.type).toBe('photo');
    expect(saved.size).toBe(2048);

    const items = await listLocalMedia();
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe('Zwemmen in Larnaca');

    const blob = await getLocalMediaBlob(saved.id);
    expect(blob).not.toBeNull();
    expect(blob?.size).toBe(2048);
  });

  it('slaat ook een video op', async () => {
    const saved = await addLocalMedia({
      title: 'Vlog dag 1',
      type: 'video',
      country: 'belgium',
      description: '',
      file: fakeFile('vlog.mp4', 'video/mp4', 4096),
    });
    expect(saved.type).toBe('video');
    expect(saved.mimeType).toBe('video/mp4');
  });

  it('geeft een lege titel een nette terugval', async () => {
    const saved = await addLocalMedia({
      title: '   ',
      type: 'photo',
      country: 'global',
      description: '',
      file: fakeFile('x.jpg', 'image/jpeg'),
    });
    expect(saved.title).toBe('Zonder titel');
  });

  it('verwijdert media', async () => {
    const saved = await addLocalMedia({
      title: 'Weg hiermee',
      type: 'photo',
      country: 'egypt',
      description: '',
      file: fakeFile('weg.jpg', 'image/jpeg'),
    });

    await deleteLocalMedia(saved.id);
    expect(await listLocalMedia()).toHaveLength(0);
    expect(await getLocalMediaBlob(saved.id)).toBeNull();
  });

  it('sorteert nieuwste eerst', async () => {
    await addLocalMedia({
      title: 'Eerste',
      type: 'photo',
      country: 'global',
      description: '',
      file: fakeFile('1.jpg', 'image/jpeg'),
    });
    await new Promise((r) => setTimeout(r, 5));
    await addLocalMedia({
      title: 'Tweede',
      type: 'photo',
      country: 'global',
      description: '',
      file: fakeFile('2.jpg', 'image/jpeg'),
    });

    const items = await listLocalMedia();
    expect(items[0].title).toBe('Tweede');
  });
});

describe('media-store', () => {
  it('voegt toe, ververst en verwijdert via de store', async () => {
    const store = useLocalMediaStore.getState();

    const saved = await store.add({
      title: 'Mijn foto',
      type: 'photo',
      country: 'cyprus',
      description: 'Test',
      file: fakeFile('mijn.jpg', 'image/jpeg'),
    });
    expect(saved).not.toBeNull();
    expect(useLocalMediaStore.getState().items).toHaveLength(1);

    await useLocalMediaStore.getState().refresh();
    expect(useLocalMediaStore.getState().items).toHaveLength(1);

    await useLocalMediaStore.getState().remove(saved!.id);
    expect(useLocalMediaStore.getState().items).toHaveLength(0);
  });
});

describe('mediamanifest (repository-content)', () => {
  it('geeft alleen zichtbare items terug', () => {
    const visible = getVisibleMedia();
    expect(visible.length).toBeGreaterThan(0);
    expect(visible.every((m) => m.visible)).toBe(true);
  });

  it('filtert op land', () => {
    const cyprus = getMediaForCountry('cyprus');
    expect(cyprus.length).toBeGreaterThan(0);
    expect(cyprus.every((m) => m.country === 'cyprus' || m.country === 'global')).toBe(true);
  });
});

describe('assetUrl', () => {
  it('houdt rekening met de base path', () => {
    // In de tests is BASE_URL "/".
    expect(assetUrl('content/photos/x.jpg')).toBe('/content/photos/x.jpg');
    expect(assetUrl('/content/photos/x.jpg')).toBe('/content/photos/x.jpg');
  });
});

describe('formatSize', () => {
  it('toont leesbare bestandsgroottes', () => {
    expect(formatSize(512)).toBe('512 B');
    expect(formatSize(2048)).toBe('2 kB');
    expect(formatSize(3 * 1024 * 1024)).toBe('3,0 MB');
  });
});
