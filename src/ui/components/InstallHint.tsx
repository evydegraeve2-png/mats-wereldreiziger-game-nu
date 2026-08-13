import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { isAndroid, isIos, isSamsungInternet, isStandalone } from '@/utils/platform';

/**
 * Uitleg over installeren als app, afgestemd op het toestel.
 * Op Android/Chrome tonen we de echte installatieknop zodra de browser
 * die aanbiedt; op iPad kan dat niet en geven we de stappen.
 */

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event as BeforeInstallPromptEvent;
    window.dispatchEvent(new CustomEvent('mats:install-available'));
  });
}

export function InstallHint({ compact = false }: { compact?: boolean }) {
  const [available, setAvailable] = useState(deferredPrompt !== null);
  const [installed, setInstalled] = useState(isStandalone());

  useEffect(() => {
    const onAvailable = () => setAvailable(true);
    const onInstalled = () => {
      setInstalled(true);
      setAvailable(false);
      deferredPrompt = null;
    };
    window.addEventListener('mats:install-available', onAvailable);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('mats:install-available', onAvailable);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) {
    return compact ? null : (
      <div className="card">
        <p>✅ De app is geïnstalleerd. Je kunt hem starten vanaf je beginscherm.</p>
      </div>
    );
  }

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    setAvailable(false);
  };

  if (compact) {
    return (
      <div className="card" style={{ padding: '0.8rem 1rem' }}>
        <p style={{ margin: 0 }}>
          <strong>Tip:</strong>{' '}
          {isIos()
            ? 'op iPad: Safari → Deel-knop → “Zet op beginscherm”.'
            : 'op tablet: browsermenu → “App installeren”.'}
        </p>
        {available && (
          <div style={{ marginTop: '0.7rem' }}>
            <Button variant="primary" onClick={install} icon="📲">
              Nu installeren
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="stack">
      {available && (
        <Button variant="primary" big block onClick={install} icon="📲">
          Nu installeren
        </Button>
      )}

      <div className="card">
        <h3>📱 Samsung Android-tablet (Chrome)</h3>
        <ol className="steps">
          <li>Open de game in Chrome.</li>
          <li>Tik rechtsboven op het menu met de drie puntjes.</li>
          <li>Kies <strong>App installeren</strong> of <strong>Toevoegen aan startscherm</strong>.</li>
          <li>Bevestig met <strong>Installeren</strong>.</li>
        </ol>
        {isAndroid() && !isSamsungInternet() && (
          <p className="muted">Je gebruikt nu een Android-toestel: deze stappen kloppen.</p>
        )}
      </div>

      <div className="card">
        <h3>🌐 Samsung Internet</h3>
        <ol className="steps">
          <li>Open de game in Samsung Internet.</li>
          <li>Tik onderaan op het menu (drie streepjes).</li>
          <li>Kies <strong>Pagina toevoegen aan</strong> → <strong>Startscherm</strong>.</li>
        </ol>
        {isSamsungInternet() && <p className="muted">Je gebruikt nu Samsung Internet.</p>}
      </div>

      <div className="card">
        <h3>🍎 iPad (Safari)</h3>
        <ol className="steps">
          <li>Open de game in <strong>Safari</strong> (niet in Chrome).</li>
          <li>Tik bovenaan op de <strong>Deel</strong>-knop (vierkantje met pijl omhoog).</li>
          <li>Scrol en kies <strong>Zet op beginscherm</strong>.</li>
          <li>Tik op <strong>Voeg toe</strong>.</li>
        </ol>
        {isIos() && <p className="muted">Je gebruikt nu een iPad of iPhone: volg deze stappen.</p>}
      </div>

      <div className="card">
        <h3>💡 Handig om te weten</h3>
        <ul>
          <li>Draai de tablet in liggende stand voor het beste speelplezier.</li>
          <li>Na installatie werkt de game ook zonder internet.</li>
          <li>Video’s worden pas gedownload wanneer je ze bekijkt.</li>
        </ul>
      </div>
    </div>
  );
}
