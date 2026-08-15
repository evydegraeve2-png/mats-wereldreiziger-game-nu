import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldDefinition } from '@/data/types';
import type { CollisionWorld } from '@/game/physics/collisionWorld';

/**
 * Tekent de grond, het water en alle platformen.
 *
 * De meshes volgen de blokken uit de CollisionWorld, zodat wat je ziet
 * exact overeenkomt met waar je op kunt staan. Dat voorkomt oneerlijke
 * hitboxen.
 */

interface Props {
  world: WorldDefinition;
  collision: CollisionWorld;
  /** Schaduwen aan/uit (energiebesparende modus). */
  shadows: boolean;
}

export function WorldGeometry({ world, collision, shadows }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<Map<string, THREE.Mesh>>(new Map());

  // De grond en de onzichtbare poortblokken worden elders getekend.
  const bodies = useMemo(
    () => collision.bodies.filter((b) => b.id !== '__ground__' && !b.id.startsWith('gate:')),
    [collision],
  );

  const warnRefs = useRef<Map<string, THREE.Mesh>>(new Map());

  useFrame(({ clock }) => {
    // Knipperritme voor lasers en waarschuwingsranden.
    const pulse = 0.5 + 0.5 * Math.sin(clock.elapsedTime * 8);

    for (const body of bodies) {
      const mesh = meshRefs.current.get(body.id);
      if (!mesh) continue;
      mesh.position.set(body.cx, body.cy, body.cz);
      mesh.rotation.y = body.yaw;

      if (body.kind === 'vanishing') {
        mesh.visible = body.vanishState !== 'gone';
        const material = mesh.material as THREE.MeshLambertMaterial;
        if (material) {
          material.opacity = body.vanishState === 'fading' ? 0.5 : 1;
          material.transparent = body.vanishState === 'fading';
        }
        // De rode rand staat er altijd (zo zie je vooraf welke tegels
        // wegvallen) en gaat knipperen zodra de tegel begint te verdwijnen.
        const warn = warnRefs.current.get(body.id);
        if (warn) {
          warn.visible = body.vanishState !== 'gone';
          warn.position.set(body.cx, body.cy, body.cz);
          const wm = warn.material as THREE.MeshBasicMaterial;
          if (wm) wm.opacity = body.vanishState === 'fading' ? 0.35 + 0.65 * pulse : 0.55;
        }
      }

      if (body.kind === 'hazard') {
        const material = mesh.material as THREE.MeshBasicMaterial;
        if (material) material.opacity = 0.65 + 0.35 * pulse;
      }
    }
  });

  const [groundWidth, groundDepth] = world.ground.size;

  return (
    <group ref={groupRef}>
      {/* Grond */}
      <mesh
        position={[0, world.ground.y - 5, 0]}
        receiveShadow={shadows}
      >
        <boxGeometry args={[groundWidth, 10, groundDepth]} />
        <meshLambertMaterial color={world.ground.color} />
      </mesh>

      {/* Water (alleen decoratief, geen botsing) */}
      {world.ground.water && (
        <mesh
          position={[0, world.ground.water.y, 40]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[600, 400]} />
          <meshLambertMaterial color={world.ground.water.color} transparent opacity={0.88} />
        </mesh>
      )}

      {/* Platformen */}
      {bodies.map((body) => (
        <mesh
          key={body.id}
          ref={(mesh) => {
            if (mesh) meshRefs.current.set(body.id, mesh);
            else meshRefs.current.delete(body.id);
          }}
          position={[body.cx, body.cy, body.cz]}
          castShadow={shadows && body.def.size[1] < 6}
          receiveShadow={shadows}
        >
          <boxGeometry args={[body.def.size[0], body.def.size[1], body.def.size[2]]} />
          {body.kind === 'hazard' ? (
            // Lasers gloeien en negeren licht, zodat ze ook in de schaduw
            // fel opvallen. Ze horen eng te zijn.
            <meshBasicMaterial color={body.def.color} transparent opacity={0.9} />
          ) : (
            <meshLambertMaterial color={body.def.color} />
          )}
        </mesh>
      ))}

      {/* Sierblokken: geen botsing, wel te zien. Denk aan legonoppen. */}
      {world.platforms
        .filter((p) => p.decorative)
        .map((p) => (
          <mesh key={p.id} position={p.position} castShadow={false} receiveShadow={shadows}>
            <boxGeometry args={[p.size[0], p.size[1], p.size[2]]} />
            <meshLambertMaterial color={p.color} />
          </mesh>
        ))}

      {/* Rode waarschuwingsrand rond elke tegel die kan wegvallen. */}
      {bodies
        .filter((b) => b.kind === 'vanishing')
        .map((body) => (
          <mesh
            key={`${body.id}-warn`}
            ref={(mesh) => {
              if (mesh) warnRefs.current.set(body.id, mesh);
              else warnRefs.current.delete(body.id);
            }}
            position={[body.cx, body.cy, body.cz]}
          >
            <boxGeometry
              args={[body.def.size[0] * 1.12, body.def.size[1] * 1.12, body.def.size[2] * 1.12]}
            />
            <meshBasicMaterial color="#ff3b30" wireframe transparent opacity={0.55} />
          </mesh>
        ))}

      {/* Accentranden bovenop stilstaande platformen: puur visueel, geen botsing. */}
      {bodies
        .filter(
          (b) =>
            b.def.accent && b.def.size[1] >= 0.6 && (b.kind === 'static' || b.kind === 'bridge'),
        )
        .map((body) => (
          <mesh
            key={`${body.id}-accent`}
            position={[body.def.position[0], body.def.position[1] + body.def.size[1] / 2 + 0.03, body.def.position[2]]}
          >
            <boxGeometry args={[body.def.size[0] * 1.02, 0.06, body.def.size[2] * 1.02]} />
            <meshLambertMaterial color={body.def.accent} />
          </mesh>
        ))}
    </group>
  );
}
