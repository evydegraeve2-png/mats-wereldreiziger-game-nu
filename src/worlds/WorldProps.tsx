import { memo } from 'react';
import type { PropDef } from '@/data/types';

/**
 * Decoratieve blokkerige props. Allemaal opgebouwd uit een paar boxes
 * en cones: goedkoop voor een tablet en past bij de blokkerige stijl.
 * Props hebben géén botsing.
 */

interface Props {
  props: readonly PropDef[];
  shadows: boolean;
}

export const WorldProps = memo(function WorldProps({ props, shadows }: Props) {
  return (
    <group>
      {props.map((p) => (
        <group
          key={p.id}
          position={[p.position[0], p.position[1], p.position[2]]}
          rotation={[0, p.rotationY ?? 0, 0]}
          scale={p.scale ?? 1}
        >
          <PropModel def={p} shadows={shadows} />
        </group>
      ))}
    </group>
  );
});

function PropModel({ def, shadows }: { def: PropDef; shadows: boolean }) {
  const color = def.color ?? '#c8b48c';
  const accent = def.accent ?? '#8a6f45';

  switch (def.kind) {
    case 'palm':
      return (
        <group>
          <mesh position={[0, 1.6, 0]} castShadow={shadows}>
            <boxGeometry args={[0.3, 3.2, 0.3]} />
            <meshLambertMaterial color="#8a6136" />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh
              key={i}
              position={[Math.cos((i / 5) * Math.PI * 2) * 0.9, 3.3, Math.sin((i / 5) * Math.PI * 2) * 0.9]}
              rotation={[0, (i / 5) * Math.PI * 2, 0.35]}
              castShadow={shadows}
            >
              <boxGeometry args={[1.5, 0.14, 0.5]} />
              <meshLambertMaterial color={color} />
            </mesh>
          ))}
        </group>
      );

    case 'parasol':
      return (
        <group>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[0.12, 2.2, 0.12]} />
            <meshLambertMaterial color="#d9d2c4" />
          </mesh>
          <mesh position={[0, 2.3, 0]} castShadow={shadows}>
            <coneGeometry args={[1.4, 0.7, 6]} />
            <meshLambertMaterial color={color} />
          </mesh>
        </group>
      );

    case 'boat':
      return (
        <group>
          <mesh position={[0, 0.4, 0]} castShadow={shadows}>
            <boxGeometry args={[1.6, 0.7, 4]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0, 1.6, -0.4]}>
            <boxGeometry args={[0.12, 2.2, 0.12]} />
            <meshLambertMaterial color="#8a6136" />
          </mesh>
          <mesh position={[0.5, 1.8, -0.4]}>
            <boxGeometry args={[0.9, 1.3, 0.05]} />
            <meshLambertMaterial color={accent} />
          </mesh>
        </group>
      );

    case 'housing':
      return (
        <group>
          <mesh position={[0, 2, 0]} castShadow={shadows} receiveShadow={shadows}>
            <boxGeometry args={[4, 4, 4]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0, 4.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow={shadows}>
            <coneGeometry args={[3.2, 1.6, 4]} />
            <meshLambertMaterial color={accent} />
          </mesh>
          <mesh position={[0, 1.4, 2.02]}>
            <boxGeometry args={[0.9, 1.6, 0.06]} />
            <meshLambertMaterial color="#6b4a2a" />
          </mesh>
          <mesh position={[-1.2, 2.6, 2.02]}>
            <boxGeometry args={[0.8, 0.8, 0.06]} />
            <meshLambertMaterial color="#bfe0f0" />
          </mesh>
          <mesh position={[1.2, 2.6, 2.02]}>
            <boxGeometry args={[0.8, 0.8, 0.06]} />
            <meshLambertMaterial color="#bfe0f0" />
          </mesh>
        </group>
      );

    case 'lamp':
      return (
        <group>
          <mesh position={[0, 1.5, 0]}>
            <boxGeometry args={[0.14, 3, 0.14]} />
            <meshLambertMaterial color={accent} />
          </mesh>
          <mesh position={[0, 3.15, 0]}>
            <boxGeometry args={[0.45, 0.45, 0.45]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </group>
      );

    case 'flag':
      return (
        <group>
          <mesh position={[0, 1.7, 0]}>
            <boxGeometry args={[0.1, 3.4, 0.1]} />
            <meshLambertMaterial color="#d9d2c4" />
          </mesh>
          <mesh position={[0.7, 2.9, 0]}>
            <boxGeometry args={[1.3, 0.8, 0.05]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0.7, 2.4, 0]}>
            <boxGeometry args={[1.3, 0.25, 0.05]} />
            <meshLambertMaterial color={accent} />
          </mesh>
        </group>
      );

    case 'pyramid':
      return (
        <mesh position={[0, 3, 0]} castShadow={shadows} receiveShadow={shadows}>
          <coneGeometry args={[5.4, 6, 4]} />
          <meshLambertMaterial color={color} flatShading />
        </mesh>
      );

    case 'obelisk':
      return (
        <group>
          <mesh position={[0, 2.4, 0]} castShadow={shadows}>
            <boxGeometry args={[0.7, 4.8, 0.7]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0, 5.1, 0]}>
            <coneGeometry args={[0.5, 0.8, 4]} />
            <meshLambertMaterial color={accent} />
          </mesh>
        </group>
      );

    case 'torch':
      return (
        <group>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[0.16, 1.8, 0.16]} />
            <meshLambertMaterial color="#6b4a2a" />
          </mesh>
          <mesh position={[0, 1.95, 0]}>
            <coneGeometry args={[0.26, 0.6, 6]} />
            <meshBasicMaterial color="#ffb347" />
          </mesh>
        </group>
      );

    case 'cactus':
      return (
        <group>
          <mesh position={[0, 1, 0]} castShadow={shadows}>
            <boxGeometry args={[0.5, 2, 0.5]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0.55, 1.3, 0]}>
            <boxGeometry args={[0.7, 0.35, 0.35]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[-0.55, 1.0, 0]}>
            <boxGeometry args={[0.7, 0.35, 0.35]} />
            <meshLambertMaterial color={color} />
          </mesh>
        </group>
      );

    case 'waffle-stand':
      return (
        <group>
          <mesh position={[0, 1, 0]} castShadow={shadows}>
            <boxGeometry args={[2.6, 2, 1.6]} />
            <meshLambertMaterial color={accent} />
          </mesh>
          <mesh position={[0, 2.3, 0]}>
            <boxGeometry args={[3, 0.3, 2]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0, 1.6, 0.85]}>
            <boxGeometry args={[1.4, 0.9, 0.1]} />
            <meshLambertMaterial color="#f6e0b0" />
          </mesh>
        </group>
      );

    case 'atomium':
      // Origineel ontwerp: negen bollen in een kubusvorm, verbonden met staven.
      return (
        <group>
          {[-1, 1].flatMap((x) =>
            [-1, 1].flatMap((y) =>
              [-1, 1].map((z) => (
                <mesh key={`${x}${y}${z}`} position={[x * 1.6, y * 1.6, z * 1.6]} castShadow={shadows}>
                  <sphereGeometry args={[0.7, 10, 8]} />
                  <meshLambertMaterial color={color} />
                </mesh>
              )),
            ),
          )}
          <mesh castShadow={shadows}>
            <sphereGeometry args={[0.8, 12, 10]} />
            <meshLambertMaterial color={accent} />
          </mesh>
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <mesh key={`bar-${x}${z}`} position={[x * 1.6, 0, z * 1.6]}>
                <boxGeometry args={[0.16, 3.2, 0.16]} />
                <meshLambertMaterial color={color} />
              </mesh>
            )),
          )}
        </group>
      );

    case 'sign':
      return (
        <group>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[0.16, 1.8, 0.16]} />
            <meshLambertMaterial color="#6b4a2a" />
          </mesh>
          <mesh position={[0, 2.1, 0]} castShadow={shadows}>
            <boxGeometry args={[3, 1, 0.16]} />
            <meshLambertMaterial color={color} />
          </mesh>
          <mesh position={[0, 2.1, 0.1]}>
            <boxGeometry args={[2.6, 0.6, 0.04]} />
            <meshLambertMaterial color="#f6f2e7" />
          </mesh>
        </group>
      );

    default:
      return null;
  }
}
