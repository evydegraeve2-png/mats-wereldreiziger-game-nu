import type { CountryId, LocalMediaItem, MediaType } from '@/data/types';

/**
 * IndexedDB-opslag voor media die de speler zelf toevoegt.
 *
 * Waarom IndexedDB en niet localStorage? Foto's en zeker video's zijn veel
 * te groot voor localStorage (~5 MB en alleen tekst). IndexedDB kan grote
 * binaire data bewaren, ook op iPad Safari.
 *
 * We bewaren de inhoud als ArrayBuffer en niet als Blob. Dat is bewust:
 * niet elke browserversie kan een Blob betrouwbaar in IndexedDB bewaren
 * (oudere iOS-Safari's zijn hier berucht om), terwijl ArrayBuffer overal
 * werkt. Bij het lezen maken we er weer een Blob van.
 *
 * Alles blijft LOKAAL op het toestel: er wordt niets geüpload.
 */

const DB_NAME = 'mats-wereldreiziger';
const DB_VERSION = 1;
const STORE = 'media';

export class MediaStorageError extends Error {}

function isAvailable(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isAvailable()) {
      reject(new MediaStorageError('IndexedDB is niet beschikbaar in deze browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: 'id' });
        store.createIndex('country', 'country', { unique: false });
        store.createIndex('type', 'type', { unique: false });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new MediaStorageError('Kon de media-opslag niet openen.'));
  });
}

function runTransaction<T>(
  mode: IDBTransactionMode,
  work: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(STORE, mode);
        const request = work(tx.objectStore(STORE));
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(new MediaStorageError('Media-actie mislukt.'));
        tx.oncomplete = () => db.close();
      }),
  );
}

export interface AddMediaInput {
  title: string;
  type: MediaType;
  country: CountryId | 'global';
  description: string;
  file: File | Blob;
  mimeType?: string;
}

/** Zoals opgeslagen in IndexedDB: metadata + de ruwe bytes. */
interface StoredRecord extends LocalMediaItem {
  readonly data: ArrayBuffer;
}

/**
 * Leest een bestand als ArrayBuffer.
 * `Blob.arrayBuffer()` bestaat niet in Safari vóór versie 14, dus vallen
 * we terug op FileReader.
 */
function readAsArrayBuffer(file: Blob): Promise<ArrayBuffer> {
  if (typeof file.arrayBuffer === 'function') return file.arrayBuffer();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = () => reject(new MediaStorageError('Het bestand kon niet gelezen worden.'));
    reader.readAsArrayBuffer(file);
  });
}

/** Voegt een foto of video toe. Geeft het opgeslagen item terug. */
export async function addLocalMedia(input: AddMediaInput): Promise<LocalMediaItem> {
  const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const data = await readAsArrayBuffer(input.file);
  const record: StoredRecord = {
    id,
    title: input.title.trim() || 'Zonder titel',
    type: input.type,
    country: input.country,
    description: input.description.trim(),
    mimeType: input.mimeType ?? input.file.type ?? 'application/octet-stream',
    size: data.byteLength,
    createdAt: Date.now(),
    data,
  };
  await runTransaction('readwrite', (store) => store.put(record));
  return toItem(record);
}

export async function listLocalMedia(): Promise<LocalMediaItem[]> {
  if (!isAvailable()) return [];
  try {
    const records = await runTransaction<StoredRecord[]>('readonly', (store) =>
      store.getAll() as IDBRequest<StoredRecord[]>,
    );
    return records.map(toItem).sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

/** Haalt de inhoud op als Blob, klaar om af te spelen of te tonen. */
export async function getLocalMediaBlob(id: string): Promise<Blob | null> {
  if (!isAvailable()) return null;
  try {
    const record = await runTransaction<StoredRecord | undefined>('readonly', (store) =>
      store.get(id) as IDBRequest<StoredRecord | undefined>,
    );
    if (!record?.data) return null;
    return new Blob([record.data], { type: record.mimeType });
  } catch {
    return null;
  }
}

export async function deleteLocalMedia(id: string): Promise<void> {
  await runTransaction('readwrite', (store) => store.delete(id));
}

export async function clearLocalMedia(): Promise<void> {
  await runTransaction('readwrite', (store) => store.clear());
}

function toItem(record: StoredRecord): LocalMediaItem {
  return {
    id: record.id,
    title: record.title,
    type: record.type,
    country: record.country,
    description: record.description,
    mimeType: record.mimeType,
    size: record.size,
    createdAt: record.createdAt,
  };
}

/** Leesbare bestandsgrootte, bv. "3,2 MB". */
export function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} kB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}
