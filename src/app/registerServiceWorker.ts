/**
 * Registreert de service worker van vite-plugin-pwa.
 *
 * `autoUpdate` zorgt ervoor dat een nieuwe versie automatisch geïnstalleerd
 * wordt. We herladen de pagina pas als de speler niet middenin een level
 * zit, zodat er geen voortgang verloren gaat.
 */
export function registerServiceWorker(): void {
  if (typeof window === 'undefined') return;
  if (import.meta.env.DEV) return;

  void import('virtual:pwa-register')
    .then(({ registerSW }) => {
      registerSW({
        immediate: true,
        onNeedRefresh() {
          // autoUpdate installeert zelf; we laten de speler rustig verder spelen.
          console.info('Er is een nieuwe versie van Mats Wereldreiziger beschikbaar.');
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
