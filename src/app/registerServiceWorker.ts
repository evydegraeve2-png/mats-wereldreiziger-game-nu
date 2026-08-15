import { useSessionStore } from '@/state/useSessionStore';

/**
 * Registreert de service worker van vite-plugin-pwa.
 *
 * `autoUpdate` installeert een nieuwe versie op de achtergrond, maar de
 * pagina blijft daarna gewoon de OUDE bestanden gebruiken tot hij herlaadt.
 * Op een iPad die als app op het beginscherm staat kan dat dagen duren:
 * je ziet dan nieuwe dingen niet, terwijl ze wel gepubliceerd zijn.
 *
 * Daarom herladen we zelf, maar nooit midden in een level: alleen als de
 * speler in een menu zit. Zo gaat er geen sprong of quiz verloren.
 */
export function registerServiceWorker(): void {
  if (typeof window === 'undefined') return;
  if (import.meta.env.DEV) return;

  void import('virtual:pwa-register')
    .then(({ registerSW }) => {
      let applyUpdate: ((reload?: boolean) => Promise<void>) | null = null;

      /** Herlaadt zodra de speler niet in een wereld zit. */
      const refreshWhenSafe = () => {
        if (!applyUpdate) return;
        if (useSessionStore.getState().world !== null) return;
        const run = applyUpdate;
        applyUpdate = null;
        void run(true);
      };

      applyUpdate = registerSW({
        immediate: true,
        onNeedRefresh() {
          console.info('Nieuwe versie van Mats Wereldreiziger gevonden.');
          refreshWhenSafe();
          // Zit de speler nog in een level? Dan wachten we tot hij terug is
          // in het menu en proberen we het opnieuw.
          const unsubscribe = useSessionStore.subscribe((state) => {
            if (state.world === null) {
              unsubscribe();
              refreshWhenSafe();
            }
          });
        },
        onOfflineReady() {
          console.info('Mats Wereldreiziger werkt nu ook offline.');
        },
        onRegisterError(error: unknown) {
          console.warn('Service worker kon niet geregistreerd worden:', error);
        },
      });
    })
    .catch(() => {
      // Geen service worker beschikbaar (bv. onbeveiligde verbinding): geen probleem.
    });
}
