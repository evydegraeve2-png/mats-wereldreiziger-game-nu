import { useEffect, useState } from 'react';
import { Button } from '@/components/Button';
import { Overlay } from '@/components/Overlay';
import { useUiStore } from '@/state/useUiStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useProgressStore } from '@/state/useProgressStore';
import { useLocalMediaStore } from '@/media/useLocalMediaStore';
import { audio } from '@/game/engine/audio';

export function SettingsScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const settings = useSettingsStore();
  const progress = useProgressStore();
  const clearMedia = useLocalMediaStore((s) => s.clear);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetMedia, setResetMedia] = useState(false);

  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Instellingen</h1>
      </div>

      <div className="screen__body stack">
        {/* Geluid */}
        <section className="card stack">
          <h2>🔊 Geluid</h2>
          <Toggle
            label="Geluid uit"
            hint="Zet alle muziek en effecten uit."
            value={settings.muted}
            onChange={() => settings.toggle('muted')}
          />
          <div className="field">
            <label htmlFor="music">Muziek: {Math.round(settings.musicVolume * 100)}%</label>
            <input
              id="music"
              type="range"
              min={0}
              max={100}
              value={Math.round(settings.musicVolume * 100)}
              onChange={(e) => settings.set('musicVolume', Number(e.target.value) / 100)}
            />
          </div>
          <div className="field">
            <label htmlFor="sfx">Effecten: {Math.round(settings.sfxVolume * 100)}%</label>
            <input
              id="sfx"
              type="range"
              min={0}
              max={100}
              value={Math.round(settings.sfxVolume * 100)}
              onChange={(e) => {
                settings.set('sfxVolume', Number(e.target.value) / 100);
                audio.unlock();
                audio.play('coin');
              }}
            />
          </div>
        </section>

        {/* Prestaties */}
        <section className="card stack">
          <h2>⚡ Prestaties</h2>
          <div className="field">
            <label>Kwaliteit</label>
            <div className="choice-row">
              <button
                type="button"
                className="choice"
                data-selected={settings.quality === 'standard'}
                onClick={() => settings.set('quality', 'standard')}
              >
                Standaard
              </button>
              <button
                type="button"
                className="choice"
                data-selected={settings.quality === 'battery-saver'}
                onClick={() => settings.set('quality', 'battery-saver')}
              >
                Energiebesparend
              </button>
            </div>
            <p className="muted" style={{ marginTop: '0.4rem' }}>
              Energiebesparend rendert scherper op minder pixels, zonder schaduwen. Handig als de
              tablet warm wordt of de batterij snel leegloopt.
            </p>
          </div>
          <Toggle
            label="Minder effecten"
            hint="Zet animaties van munten, sterren en NPC's uit."
            value={settings.reducedEffects}
            onChange={() => settings.toggle('reducedEffects')}
          />
        </section>

        {/* Toegankelijkheid */}
        <section className="card stack">
          <h2>♿ Toegankelijkheid</h2>
          <Toggle
            label="Grote tekst"
            hint="Alle teksten worden groter."
            value={settings.largeText}
            onChange={() => settings.toggle('largeText')}
          />
          <Toggle
            label="Hoog contrast"
            hint="Donkerdere panelen en fellere randen."
            value={settings.highContrast}
            onChange={() => settings.toggle('highContrast')}
          />
          <Toggle
            label="Minder camerabeweging"
            hint="De camera volgt strak en beweegt niet vloeiend mee."
            value={settings.reducedMotion}
            onChange={() => settings.toggle('reducedMotion')}
          />
          <Toggle
            label="Ondertiteling bij video"
            hint="Toont ondertitels als het bestand ze heeft."
            value={settings.subtitles}
            onChange={() => settings.toggle('subtitles')}
          />
        </section>

        {/* Bediening */}
        <section className="card stack">
          <h2>🎮 Bediening</h2>
          <div className="field">
            <label>Aanraakbediening</label>
            <div className="choice-row">
              {(['auto', 'always', 'never'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className="choice"
                  data-selected={settings.showTouchControls === mode}
                  onClick={() => settings.set('showTouchControls', mode)}
                >
                  {mode === 'auto' ? 'Automatisch' : mode === 'always' ? 'Altijd tonen' : 'Nooit tonen'}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="sens">
              Camerasnelheid: {settings.cameraSensitivity.toFixed(1).replace('.', ',')}×
            </label>
            <input
              id="sens"
              type="range"
              min={30}
              max={200}
              value={Math.round(settings.cameraSensitivity * 100)}
              onChange={(e) => settings.set('cameraSensitivity', Number(e.target.value) / 100)}
            />
          </div>
          <Toggle
            label="Camera omkeren (links/rechts)"
            hint="Handig als draaien de verkeerde kant op voelt."
            value={settings.invertCameraX}
            onChange={() => settings.toggle('invertCameraX')}
          />
          <div className="card" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <h3 style={{ fontSize: '1rem' }}>Toetsenbord (desktop)</h3>
            <ul style={{ margin: 0 }}>
              <li>
                <strong>W A S D</strong> of <strong>pijltjes</strong> — lopen
              </li>
              <li>
                <strong>Spatie</strong> — springen
              </li>
              <li>
                <strong>E</strong> — praten, quiz starten, vlog bekijken
              </li>
              <li>
                <strong>Muis slepen</strong> — camera draaien
              </li>
              <li>
                <strong>Esc</strong> — pauze
              </li>
            </ul>
          </div>
        </section>

        {/* Speler */}
        <section className="card stack">
          <h2>🙋 Speler</h2>
          <PlayerNameField />
        </section>

        {/* Opslag */}
        <section className="card stack">
          <h2>💾 Opslag</h2>
          <p className="muted">
            Voortgang wordt automatisch bewaard op dit toestel. Eigen foto’s en video’s staan in de
            lokale media-opslag.
          </p>
          <Button variant="danger" icon="↺" onClick={() => setConfirmReset(true)}>
            Alles resetten
          </Button>
        </section>

        <section className="card">
          <h2>🔒 Veiligheid</h2>
          <ul style={{ margin: 0 }}>
            <li>Geen chat en geen multiplayer.</li>
            <li>Geen advertenties, aankopen of tracking.</li>
            <li>Geen account nodig; alles blijft op dit toestel.</li>
          </ul>
        </section>
      </div>

      {confirmReset && (
        <Overlay title="Alles resetten?">
          <p>
            Hiermee wis je alle voortgang: sterren, munten, XP, badges, stempels en avatarkeuzes.
            Dit kan niet ongedaan gemaakt worden.
          </p>
          <label className="switch-row">
            <span className="switch-row__label">
              Ook mijn eigen foto’s en vlogs wissen
              <span className="switch-row__hint">Laat uit om je media te bewaren.</span>
            </span>
            <button
              type="button"
              className="switch"
              data-on={resetMedia}
              aria-pressed={resetMedia}
              onClick={() => setResetMedia((v) => !v)}
            />
          </label>
          <div className="row" style={{ marginTop: '1rem' }}>
            <Button
              variant="danger"
              onClick={async () => {
                progress.resetAll();
                settings.resetSettings();
                if (resetMedia) await clearMedia();
                setConfirmReset(false);
                goTo('start');
              }}
            >
              Ja, alles resetten
            </Button>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Annuleren
            </Button>
          </div>
        </Overlay>
      )}

      {/* Versie van deze installatie. Handig als "ik zie de nieuwe dingen
          niet" onderzocht moet worden: dan weet je meteen of het toestel
          nog een oude versie in het geheugen heeft. */}
      <p className="muted" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        Versie {__BUILD_ID__}
      </p>
    </div>
  );
}

/**
 * Naamveld met eigen tekststatus.
 *
 * Zonder deze losse status kon je het veld niet leegmaken: de store zet
 * een lege naam meteen terug naar "Mats", waardoor je niet kon overtypen.
 * We schrijven de naam nu pas weg als het veld de focus verliest.
 */
function PlayerNameField() {
  const storedName = useProgressStore((s) => s.playerName);
  const setPlayerName = useProgressStore((s) => s.setPlayerName);
  const [draft, setDraft] = useState(storedName);

  useEffect(() => {
    setDraft(storedName);
  }, [storedName]);

  const commit = () => setPlayerName(draft);

  return (
    <div className="field">
      <label htmlFor="player-name">Naam</label>
      <input
        id="player-name"
        type="text"
        value={draft}
        maxLength={20}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            commit();
            event.currentTarget.blur();
          }
        }}
      />
      <p className="muted" style={{ marginTop: '0.3rem', fontSize: '0.85rem' }}>
        Deze naam staat in je paspoort.
      </p>
    </div>
  );
}

function Toggle({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <div className="switch-row">
      <span className="switch-row__label">
        {label}
        <span className="switch-row__hint">{hint}</span>
      </span>
      <button
        type="button"
        className="switch"
        data-on={value}
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={onChange}
      />
    </div>
  );
}
