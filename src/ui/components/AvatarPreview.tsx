import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { AvatarConfig } from '@/data/types';
import { MatsAvatar } from '@/game/player/MatsAvatar';
import { useSettingsStore } from '@/state/useSettingsStore';
import { isWebGLAvailable } from '@/utils/webgl';

/**
 * Klein 3D-voorbeeld van de avatar. Wordt gebruikt in de avatar-editor
 * en op het paspoort.
 */
export function AvatarPreview({
  config,
  height = 260,
  spin = true,
}: {
  config: AvatarConfig;
  height?: number;
  spin?: boolean;
}) {
  const reducedEffects = useSettingsStore((s) => s.reducedEffects);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);

  // Geen WebGL? Dan tonen we een eenvoudige 2D-weergave met dezelfde
  // kleuren, zodat de avatar-editor gewoon bruikbaar blijft.
  if (!isWebGLAvailable()) {
    return <FlatAvatar config={config} height={height} />;
  }

  return (
    <Canvas
      style={{ height, width: '100%', touchAction: 'pan-y' }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 1.15, 3.5], fov: 38 }}
    >
      {/* Zie GameScene: lichtsterktes worden met PI geschaald (three r155+). */}
      <hemisphereLight args={['#bfe9ff', '#4a4a55', 1.05 * Math.PI]} />
      <directionalLight position={[3, 6, 4]} intensity={0.9 * Math.PI} />
      <Suspense fallback={null}>
        <Spinner spin={spin && !reducedMotion}>
          <group position={[0, -0.85, 0]}>
            <MatsAvatar config={config} moveAmount={0} animate={!reducedEffects} />
          </group>
        </Spinner>
      </Suspense>
    </Canvas>
  );
}

/** Eenvoudige 2D-avatar voor toestellen zonder WebGL. */
function FlatAvatar({ config, height }: { config: AvatarConfig; height: number }) {
  const unit = height / 12;
  const block = (color: string, w: number, h: number) => ({
    background: color,
    width: w * unit,
    height: h * unit,
    borderRadius: unit * 0.25,
  });

  return (
    <div
      style={{
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: unit * 0.15,
      }}
      role="img"
      aria-label="Voorbeeld van de avatar"
    >
      {config.headwear !== 'none' && (
        <div style={block(config.headwearColor, config.headwear === 'ranger-hat' ? 5 : 3.4, 0.8)} />
      )}
      <div style={{ ...block(config.skinColor, 3, 3), position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            inset: `${unit * 0.9}px ${unit * 0.6}px auto`,
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <div style={block('#2b2b33', 0.45, 0.55)} />
          <div style={block('#2b2b33', 0.45, 0.55)} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: unit * 0.2, alignItems: 'flex-start' }}>
        <div style={block(config.shirtColor, 0.8, 2.4)} />
        <div style={block(config.shirtColor, 3, 2.6)} />
        <div style={block(config.shirtColor, 0.8, 2.4)} />
      </div>
      <div style={{ display: 'flex', gap: unit * 0.35 }}>
        <div style={block(config.pantsColor, 1.2, 2.2)} />
        <div style={block(config.pantsColor, 1.2, 2.2)} />
      </div>
      <div style={{ display: 'flex', gap: unit * 0.35 }}>
        <div style={block(config.shoesColor, 1.3, 0.6)} />
        <div style={block(config.shoesColor, 1.3, 0.6)} />
      </div>
    </div>
  );
}

function Spinner({ spin, children }: { spin: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (spin && ref.current) ref.current.rotation.y += delta * 0.5;
  });
  return <group ref={ref}>{children}</group>;
}
