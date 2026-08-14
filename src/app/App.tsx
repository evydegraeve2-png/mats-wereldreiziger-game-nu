import { useEffect } from 'react';
import { useUiStore } from '@/state/useUiStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { useProgressStore } from '@/state/useProgressStore';
import { StartScreen } from '@/ui/screens/StartScreen';
import { WorldMapScreen } from '@/ui/screens/WorldMapScreen';
import { GameScreen } from '@/ui/screens/GameScreen';
import { PassportScreen } from '@/ui/screens/PassportScreen';
import { AvatarScreen } from '@/ui/screens/AvatarScreen';
import { GalleryScreen } from '@/ui/screens/GalleryScreen';
import { SettingsScreen } from '@/ui/screens/SettingsScreen';
import { InstallScreen } from '@/ui/screens/InstallScreen';
import { NoticeStack } from '@/ui/hud/NoticeStack';
import { RotateHint } from '@/ui/components/RotateHint';
import { audio } from '@/game/engine/audio';

export function App() {
  const screen = useUiStore((s) => s.screen);
  const settings = useSettingsStore();

  /* Toegankelijkheidsinstellingen doorgeven aan de CSS. */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.largeText = String(settings.largeText);
    root.dataset.contrast = settings.highContrast ? 'high' : 'normal';
    root.dataset.reducedMotion = String(settings.reducedMotion);
  }, [settings.largeText, settings.highContrast, settings.reducedMotion]);

  /* Volume doorgeven aan de audio-engine. */
  useEffect(() => {
    audio.setVolumes({
      music: settings.musicVolume,
      sfx: settings.sfxVolume,
      muted: settings.muted,
    });
  }, [settings.musicVolume, settings.sfxVolume, settings.muted]);

  /*
   * Voortgang wegschrijven zodra de app naar de achtergrond gaat.
   * De automatische opslag is bewust uitgesteld (350 ms) om niet elke
   * frame te schrijven; hier duwen we die alsnog door, zodat er niets
   * verloren gaat als de tablet vergrendeld of de tab gesloten wordt.
   */
  useEffect(() => {
    const flush = () => useProgressStore.getState().flushSave();
    const onVisibility = () => {
      if (document.hidden) flush();
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('beforeunload', flush);
      flush();
    };
  }, []);

  /* Ongewenst zoomen met twee vingers voorkomen tijdens het spelen. */
  useEffect(() => {
    const prevent = (event: TouchEvent) => {
      if (event.touches.length > 1) event.preventDefault();
    };
    document.addEventListener('touchmove', prevent, { passive: false });
    const preventGesture = (event: Event) => event.preventDefault();
    document.addEventListener('gesturestart', preventGesture);
    return () => {
      document.removeEventListener('touchmove', prevent);
      document.removeEventListener('gesturestart', preventGesture);
    };
  }, []);

  return (
    <>
      {screen === 'start' && <StartScreen />}
      {screen === 'map' && <WorldMapScreen />}
      {screen === 'game' && <GameScreen />}
      {screen === 'passport' && <PassportScreen />}
      {screen === 'avatar' && <AvatarScreen />}
      {screen === 'gallery' && <GalleryScreen />}
      {screen === 'settings' && <SettingsScreen />}
      {screen === 'install' && <InstallScreen />}

      <NoticeStack />
      <RotateHint active={screen === 'game'} />
    </>
  );
}
