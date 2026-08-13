/**
 * Het web-app-manifest.
 *
 * Staat bewust in src/ en niet inline in vite.config.ts, zodat de
 * testsuite kan controleren dat alle verplichte velden en iconen
 * kloppen (zie tests/pwa.test.ts).
 */
export const PWA_MANIFEST = {
  id: 'mats-wereldreiziger',
  name: 'Mats Wereldreiziger',
  short_name: 'Mats Reis',
  description:
    'Reis met Mats de wereld rond: spring, verzamel sterren, doe quizzen en verdien paspoortstempels.',
  lang: 'nl',
  dir: 'ltr' as const,
  // Relatief, zodat het manifest ook onder het GitHub Pages-subpad klopt.
  start_url: '.',
  scope: '.',
  display: 'standalone' as const,
  display_override: ['standalone', 'fullscreen', 'minimal-ui'],
  orientation: 'landscape' as const,
  theme_color: '#0d3b66',
  background_color: '#0d3b66',
  categories: ['games', 'education', 'kids'],
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
} as const;
