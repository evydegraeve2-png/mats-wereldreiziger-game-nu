import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { AvatarConfig } from '@/data/types';
import { MATS_REFERENCE_PHOTO } from '@/data/avatarOptions';
import { useOptionalTexture } from '@/game/player/useOptionalTexture';

/**
 * Originele, blokkerige wereldreiziger-avatar.
 *
 * Bewust een eigen ontwerp: eenvoudige blokken, vriendelijk gezicht.
 * Er wordt géén realistische gelijkenis nagemaakt. Zodra er een echte
 * foto in public/content/avatar/mats-reference.jpg staat én
 * `usePhotoFace` aan staat, wordt die foto op het gezichtsvlak gezet.
 * Ontbreekt de foto, dan blijft het getekende gezicht staan.
 *
 * Het model is 1,75 hoog en staat met de voeten op y = 0.
 */

/** Muteerbare animatiestatus, zodat de gameloop geen re-render veroorzaakt. */
export interface AvatarMotion {
  /** 0 = stilstaan, 1 = volle snelheid. */
  amount: number;
  airborne: boolean;
}

interface Props {
  config: AvatarConfig;
  /** Loopanimatie: 0 = stilstaan, 1 = volle snelheid. */
  moveAmount?: number;
  /** Springt de speler? */
  airborne?: boolean;
  /** Live animatiestatus uit de gameloop (heeft voorrang op de props hierboven). */
  motion?: AvatarMotion;
  /** Zet animaties uit (toegankelijkheid / energiebesparing). */
  animate?: boolean;
}

const SKIN_UNSET = '#f0c9a8';

export function MatsAvatar({
  config,
  moveAmount = 0,
  airborne = false,
  motion,
  animate = true,
}: Props) {
  const leftLeg = useRef<THREE.Mesh>(null);
  const rightLeg = useRef<THREE.Mesh>(null);
  const leftArm = useRef<THREE.Mesh>(null);
  const rightArm = useRef<THREE.Mesh>(null);
  const clock = useRef(0);

  const photo = useOptionalTexture(config.usePhotoFace ? MATS_REFERENCE_PHOTO : null);
  const skin = config.skinColor || SKIN_UNSET;

  useFrame((_, delta) => {
    if (!animate) return;
    const amount = motion ? motion.amount : moveAmount;
    const inAir = motion ? motion.airborne : airborne;
    clock.current += delta * (4 + amount * 6);
    const swing = inAir ? 0.5 : Math.sin(clock.current) * 0.7 * Math.min(1, amount);
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.8;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.8;
  });

  const headwear = useMemo(() => {
    if (config.headwear === 'cap') {
      return (
        <group position={[0, 1.72, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.56, 0.16, 0.56]} />
            <meshLambertMaterial color={config.headwearColor} />
          </mesh>
          {/* Klep */}
          <mesh position={[0, -0.04, 0.4]}>
            <boxGeometry args={[0.5, 0.06, 0.28]} />
            <meshLambertMaterial color={config.headwearColor} />
          </mesh>
        </group>
      );
    }
    if (config.headwear === 'ranger-hat') {
      return (
        <group position={[0, 1.7, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.07, 0.92]} />
            <meshLambertMaterial color={config.headwearColor} />
          </mesh>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.5, 0.26, 0.5]} />
            <meshLambertMaterial color={config.headwearColor} />
          </mesh>
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[0.54, 0.07, 0.54]} />
            <meshLambertMaterial color="#6b4a2a" />
          </mesh>
        </group>
      );
    }
    return (
      // Haar
      <mesh position={[0, 1.68, 0]} castShadow>
        <boxGeometry args={[0.54, 0.12, 0.54]} />
        <meshLambertMaterial color="#5a3d24" />
      </mesh>
    );
  }, [config.headwear, config.headwearColor]);

  return (
    <group>
      {/* Benen */}
      <mesh ref={leftLeg} position={[-0.16, 0.42, 0]} castShadow>
        <boxGeometry args={[0.24, 0.6, 0.26]} />
        <meshLambertMaterial color={config.pantsColor} />
      </mesh>
      <mesh ref={rightLeg} position={[0.16, 0.42, 0]} castShadow>
        <boxGeometry args={[0.24, 0.6, 0.26]} />
        <meshLambertMaterial color={config.pantsColor} />
      </mesh>

      {/* Schoenen */}
      <mesh position={[-0.16, 0.07, 0.03]}>
        <boxGeometry args={[0.27, 0.14, 0.32]} />
        <meshLambertMaterial color={config.shoesColor} />
      </mesh>
      <mesh position={[0.16, 0.07, 0.03]}>
        <boxGeometry args={[0.27, 0.14, 0.32]} />
        <meshLambertMaterial color={config.shoesColor} />
      </mesh>

      {/* Romp */}
      <mesh position={[0, 1.03, 0]} castShadow>
        <boxGeometry args={[0.62, 0.62, 0.34]} />
        <meshLambertMaterial color={config.shirtColor} />
      </mesh>

      {/* Armen */}
      <mesh ref={leftArm} position={[-0.42, 1.05, 0]} castShadow>
        <boxGeometry args={[0.2, 0.58, 0.24]} />
        <meshLambertMaterial color={config.shirtColor} />
      </mesh>
      <mesh ref={rightArm} position={[0.42, 1.05, 0]} castShadow>
        <boxGeometry args={[0.2, 0.58, 0.24]} />
        <meshLambertMaterial color={config.shirtColor} />
      </mesh>
      {/* Handen */}
      <mesh position={[-0.42, 0.73, 0]}>
        <boxGeometry args={[0.21, 0.16, 0.25]} />
        <meshLambertMaterial color={skin} />
      </mesh>
      <mesh position={[0.42, 0.73, 0]}>
        <boxGeometry args={[0.21, 0.16, 0.25]} />
        <meshLambertMaterial color={skin} />
      </mesh>

      {/* Hoofd */}
      <mesh position={[0, 1.42, 0]} castShadow>
        <boxGeometry args={[0.52, 0.52, 0.52]} />
        <meshLambertMaterial color={skin} />
      </mesh>

      {photo ? (
        // Echte foto op het gezichtsvlak (alleen als het bestand bestaat).
        <mesh position={[0, 1.42, 0.265]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshLambertMaterial map={photo} />
        </mesh>
      ) : (
        <group position={[0, 1.42, 0.262]}>
          {/* Vriendelijk getekend gezicht (placeholder) */}
          <mesh position={[-0.12, 0.06, 0]}>
            <boxGeometry args={[0.08, 0.09, 0.02]} />
            <meshBasicMaterial color="#2b2b33" />
          </mesh>
          <mesh position={[0.12, 0.06, 0]}>
            <boxGeometry args={[0.08, 0.09, 0.02]} />
            <meshBasicMaterial color="#2b2b33" />
          </mesh>
          <mesh position={[0, -0.11, 0]}>
            <boxGeometry args={[0.2, 0.05, 0.02]} />
            <meshBasicMaterial color="#a4453a" />
          </mesh>
          <mesh position={[-0.13, -0.07, 0]}>
            <boxGeometry args={[0.05, 0.05, 0.02]} />
            <meshBasicMaterial color="#a4453a" />
          </mesh>
          <mesh position={[0.13, -0.07, 0]}>
            <boxGeometry args={[0.05, 0.05, 0.02]} />
            <meshBasicMaterial color="#a4453a" />
          </mesh>
        </group>
      )}

      {headwear}

      {/* Rugzak */}
      {config.backpack && (
        <group position={[0, 1.02, -0.26]}>
          <mesh castShadow>
            <boxGeometry args={[0.44, 0.5, 0.2]} />
            <meshLambertMaterial color={config.backpackColor} />
          </mesh>
          <mesh position={[0, 0.06, -0.11]}>
            <boxGeometry args={[0.3, 0.16, 0.04]} />
            <meshLambertMaterial color="#f4e2c0" />
          </mesh>
        </group>
      )}

      {/* Accessoires */}
      {config.accessory === 'camera' && (
        <group position={[0, 1.06, 0.2]}>
          <mesh>
            <boxGeometry args={[0.26, 0.17, 0.12]} />
            <meshLambertMaterial color="#2b2b33" />
          </mesh>
          <mesh position={[0, 0, 0.08]}>
            <boxGeometry args={[0.1, 0.1, 0.06]} />
            <meshLambertMaterial color="#8fb8d6" />
          </mesh>
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[0.36, 0.03, 0.03]} />
            <meshLambertMaterial color="#c05746" />
          </mesh>
        </group>
      )}
      {config.accessory === 'binoculars' && (
        <group position={[0, 1.2, 0.22]}>
          <mesh position={[-0.08, 0, 0]}>
            <boxGeometry args={[0.11, 0.11, 0.22]} />
            <meshLambertMaterial color="#3a4a5a" />
          </mesh>
          <mesh position={[0.08, 0, 0]}>
            <boxGeometry args={[0.11, 0.11, 0.22]} />
            <meshLambertMaterial color="#3a4a5a" />
          </mesh>
        </group>
      )}
      {config.accessory === 'compass' && (
        <mesh position={[0.3, 0.95, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.05, 8]} />
          <meshLambertMaterial color="#e0b83c" />
        </mesh>
      )}
      {config.accessory === 'scarf' && (
        <group>
          <mesh position={[0, 1.24, 0]}>
            <boxGeometry args={[0.56, 0.12, 0.4]} />
            <meshLambertMaterial color="#d94f4f" />
          </mesh>
          <mesh position={[0, 1.0, -0.24]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[0.18, 0.42, 0.05]} />
            <meshLambertMaterial color="#d94f4f" />
          </mesh>
        </group>
      )}
    </group>
  );
}
