import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldDefinition } from '@/data/types';
import { GameScene } from '@/game/engine/GameScene';
import { useSettingsStore } from '@/state/useSettingsStore';

/**
 * De 3D-canvas. Alle instellingen die de prestaties bepalen staan hier:
 * pixelratio, antialiasing en schaduwen. In energiebesparende modus
 * renderen we op lagere resolutie zonder antialiasing - dat scheelt op
 * een tablet enorm veel.
 */
export function GameCanvas({ world }: { world: WorldDefinition }) {
  const quality = useSettingsStore((s) => s.quality);
  const reducedEffects = useSettingsStore((s) => s.reducedEffects);
  const shadows = quality === 'standard' && !reducedEffects;

  return (
    <Canvas
      shadows={shadows}
      dpr={quality === 'battery-saver' ? [1, 1.25] : [1, 2]}
      gl={{
        antialias: quality === 'standard',
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
      }}
      camera={{ fov: 62, near: 0.12, far: 400, position: [0, 6, 12] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.NoToneMapping;
        gl.setClearColor(new THREE.Color(world.sky.bottom));
      }}
      style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
    >
      <Suspense fallback={null}>
        <GameScene world={world} />
      </Suspense>
    </Canvas>
  );
}
