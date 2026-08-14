import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PWA_MANIFEST } from '@/app/pwaManifest';

const root = join(__dirname, '..');

describe('web-app-manifest', () => {
  it('heeft de gevraagde namen, kleuren en weergave', () => {
    expect(PWA_MANIFEST.name).toBe('Mats Wereldreiziger');
    expect(PWA_MANIFEST.short_name).toBe('Mats Reis');
    expect(PWA_MANIFEST.display).toBe('standalone');
    expect(PWA_MANIFEST.orientation).toBe('landscape');
    expect(PWA_MANIFEST.theme_color).toBe('#0d3b66');
    expect(PWA_MANIFEST.background_color).toBe('#0d3b66');
    expect(PWA_MANIFEST.lang).toBe('nl');
  });

  it('gebruikt relatieve paden zodat het onder /mats-wereldreiziger-game-nu/ werkt', () => {
    expect(PWA_MANIFEST.start_url).toBe('.');
    expect(PWA_MANIFEST.scope).toBe('.');
    for (const icon of PWA_MANIFEST.icons) {
      expect(icon.src.startsWith('/'), `${icon.src} mag niet absoluut zijn`).toBe(false);
    }
  });

  it('heeft 192, 512 en maskable iconen', () => {
    const sizes = PWA_MANIFEST.icons.map((i) => `${i.sizes}:${i.purpose}`);
    expect(sizes).toContain('192x192:any');
    expect(sizes).toContain('512x512:any');
    expect(sizes).toContain('192x192:maskable');
    expect(sizes).toContain('512x512:maskable');
  });
});

describe('iconbestanden', () => {
  const files = [
    'icon-192.png',
    'icon-512.png',
    'maskable-192.png',
    'maskable-512.png',
    'apple-touch-icon.png',
    'icon.svg',
  ];

  it.each(files)('public/icons/%s bestaat en is niet leeg', (file) => {
    const path = join(root, 'public', 'icons', file);
    expect(existsSync(path), `${file} ontbreekt - draai "npm run icons"`).toBe(true);
    expect(statSync(path).size).toBeGreaterThan(200);
  });

  it('elk manifest-icoon verwijst naar een bestaand bestand', () => {
    for (const icon of PWA_MANIFEST.icons) {
      expect(existsSync(join(root, 'public', icon.src)), icon.src).toBe(true);
    }
  });

  it('de PNG-bestanden zijn geldige PNG\'s', () => {
    const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const file of files.filter((f) => f.endsWith('.png'))) {
      const data = readFileSync(join(root, 'public', 'icons', file));
      expect(data.subarray(0, 8).equals(signature), file).toBe(true);
    }
  });
});

describe('index.html', () => {
  const html = readFileSync(join(root, 'index.html'), 'utf8');

  it('is Nederlandstalig en heeft de juiste titel', () => {
    expect(html).toContain('lang="nl"');
    expect(html).toContain('<title>Mats Wereldreiziger</title>');
  });

  it('heeft de meta-tags die iPad en Android nodig hebben', () => {
    expect(html).toContain('apple-mobile-web-app-capable');
    expect(html).toContain('apple-touch-icon');
    expect(html).toContain('theme-color');
    expect(html).toContain('viewport-fit=cover');
    // Zoomen uitzetten voorkomt per ongeluk inzoomen tijdens het spelen.
    expect(html).toContain('user-scalable=no');
  });
});

describe('offline-fallback', () => {
  it('public/offline.html bestaat', () => {
    expect(existsSync(join(root, 'public', 'offline.html'))).toBe(true);
  });

  it('.nojekyll staat klaar voor GitHub Pages', () => {
    expect(existsSync(join(root, 'public', '.nojekyll'))).toBe(true);
  });
});

describe('contentmappen', () => {
  it.each(['photos', 'videos', 'vlogs', 'thumbnails', 'avatar'])(
    'public/content/%s bestaat',
    (folder) => {
      expect(existsSync(join(root, 'public', 'content', folder))).toBe(true);
    },
  );
});
