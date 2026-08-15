/// <reference types="vitest" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { PWA_MANIFEST } from './src/app/pwaManifest';

/**
 * Base path.
 *
 * GitHub Pages serveert dit project onder een repository-subpad:
 *   https://evydegraeve2-png.github.io/mats-wereldreiziger-game-nu/
 *
 * Lokaal (dev / preview) willen we gewoon "/" gebruiken.
 * De GitHub Actions workflow zet BASE_PATH expliciet.
 */
const base = process.env.BASE_PATH ?? '/';

/**
 * Bouwstempel. Staat in het instellingenscherm, zodat je altijd kunt zien
 * WELKE versie er op een toestel draait. Zonder dit is "ik zie de nieuwe
 * dingen niet" niet te onderscheiden van "de oude versie staat nog in het
 * geheugen van de browser".
 */
const buildId = new Date().toISOString().slice(0, 16).replace('T', ' ');

export default defineConfig({
  base,
  define: {
    __BUILD_ID__: JSON.stringify(buildId),
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
    // Voorkomt dat three.js twee keer in de bundel belandt.
    dedupe: ['three', 'react', 'react-dom'],
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*.png', 'icons/*.svg', 'offline.html'],
      manifest: { ...PWA_MANIFEST } as never,
      workbox: {
        // Video's worden bewust NIET geprecached: die zijn groot en worden lazy geladen.
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,json}'],
        globIgnores: ['**/content/videos/**', '**/content/vlogs/**'],
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/content\//],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            // Foto's / thumbnails: cache-first, ze wijzigen zelden.
            urlPattern: ({ url }) =>
              /\/content\/(photos|thumbnails|avatar)\//.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'mats-media-images',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 60 },
            },
          },
          {
            // Video's: network-first met kleine cache, nooit precached.
            urlPattern: ({ url }) => /\/content\/(videos|vlogs)\//.test(url.pathname),
            handler: 'NetworkFirst',
            options: {
              cacheName: 'mats-media-video',
              expiration: { maxEntries: 12, maxAgeSeconds: 60 * 60 * 24 * 14 },
              rangeRequests: true,
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          // Three.js apart houden -> startscherm laadt snel, 3D pas bij het spelen.
          three: ['three'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    css: false,
  },
});
