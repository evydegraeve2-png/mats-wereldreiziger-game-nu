import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { assetUrl } from '@/utils/assets';

/**
 * Laadt een texture die er misschien NIET is.
 *
 * Dit is de kern van de "echte foto van Mats"-ondersteuning: als
 * public/content/avatar/mats-reference.jpg ontbreekt, geeft deze hook
 * gewoon `null` terug en toont de game de placeholder. Er wordt niets
 * gegooid en de game crasht niet.
 */
export function useOptionalTexture(path: string | null): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (!path) {
      setTexture(null);
      return;
    }
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      assetUrl(path),
      (loaded) => {
        if (cancelled) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        setTexture(loaded);
      },
      undefined,
      () => {
        // Bestand ontbreekt of is ongeldig: stil terugvallen op de placeholder.
        if (!cancelled) setTexture(null);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [path]);

  useEffect(() => () => texture?.dispose(), [texture]);

  return texture;
}
