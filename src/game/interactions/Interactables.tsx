import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  CheckpointDef,
  CollectibleDef,
  GateDef,
  NpcDef,
  NpcPlacement,
  ScreenDef,
} from '@/data/types';
import { getNpc } from '@/npc/npcData';

/* ------------------------------------------------------------------ *
 * Verzamelbare objecten
 * ------------------------------------------------------------------ */

const KIND_COLORS: Record<string, string> = {
  star: '#ffd166',
  coin: '#f4c542',
  waffle: '#e0a95c',
  scarab: '#e0b83c',
  souvenir: '#7ee0c0',
};

export function Collectibles({
  items,
  collected,
  animate,
}: {
  items: readonly CollectibleDef[];
  collected: ReadonlySet<string>;
  animate: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!animate || !groupRef.current) return;
    time.current += delta;
    for (const child of groupRef.current.children) {
      child.rotation.y = time.current * 1.6 + child.position.x;
      child.position.y = (child.userData.baseY as number) + Math.sin(time.current * 2 + child.position.z) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      {items
        .filter((item) => !collected.has(item.id))
        .map((item) => (
          <group
            key={item.id}
            position={[item.position[0], item.position[1], item.position[2]]}
            userData={{ baseY: item.position[1] }}
          >
            <CollectibleModel kind={item.kind} />
          </group>
        ))}
    </group>
  );
}

function CollectibleModel({ kind }: { kind: CollectibleDef['kind'] }) {
  const color = KIND_COLORS[kind] ?? '#ffd166';

  if (kind === 'coin') {
    return (
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.08, 10]} />
        <meshLambertMaterial color={color} emissive="#5a4400" />
      </mesh>
    );
  }

  if (kind === 'waffle') {
    return (
      <group>
        <mesh>
          <boxGeometry args={[0.55, 0.16, 0.55]} />
          <meshLambertMaterial color={color} />
        </mesh>
        {[-0.16, 0.16].flatMap((x) =>
          [-0.16, 0.16].map((z) => (
            <mesh key={`${x}${z}`} position={[x, 0.1, z]}>
              <boxGeometry args={[0.18, 0.06, 0.18]} />
              <meshLambertMaterial color="#c98b4a" />
            </mesh>
          )),
        )}
      </group>
    );
  }

  if (kind === 'scarab') {
    return (
      <group>
        <mesh>
          <sphereGeometry args={[0.28, 10, 8]} />
          <meshLambertMaterial color={color} emissive="#4a3800" />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.06, 0.06, 0.5]} />
          <meshLambertMaterial color="#6b5320" />
        </mesh>
      </group>
    );
  }

  // Ster (en souvenir): een blokkerige ster uit twee gedraaide dozen.
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.44, 0.44, 0.12]} />
        <meshLambertMaterial color={color} emissive="#6b5000" />
      </mesh>
      <mesh>
        <boxGeometry args={[0.44, 0.44, 0.12]} />
        <meshLambertMaterial color={color} emissive="#6b5000" />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Checkpoints
 * ------------------------------------------------------------------ */

export function Checkpoints({
  items,
  activeId,
}: {
  items: readonly CheckpointDef[];
  activeId: string | null;
}) {
  return (
    <group>
      {items.map((cp) => (
        <group key={cp.id} position={[cp.position[0], cp.position[1], cp.position[2]]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[0.14, 2.4, 0.14]} />
            <meshLambertMaterial color="#d9d2c4" />
          </mesh>
          <mesh position={[0.6, 2, 0]}>
            <boxGeometry args={[1.1, 0.7, 0.06]} />
            <meshLambertMaterial
              color={activeId === cp.id ? '#4fb286' : '#9aa7b4'}
              emissive={activeId === cp.id ? '#1c5f43' : '#000000'}
            />
          </mesh>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.55, 0.65, 0.16, 8]} />
            <meshLambertMaterial color={activeId === cp.id ? '#4fb286' : '#7f8c99'} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Poorten
 * ------------------------------------------------------------------ */

export function Gates({ items, openIds }: { items: readonly GateDef[]; openIds: ReadonlySet<string> }) {
  return (
    <group>
      {items.map((gate) => {
        const open = openIds.has(gate.id);
        const color = gate.color ?? '#2f6f8f';
        return (
          <group
            key={gate.id}
            position={[gate.position[0], gate.position[1], gate.position[2]]}
            rotation={[0, gate.rotationY ?? 0, 0]}
          >
            <mesh position={[-1.7, 1.6, 0]}>
              <boxGeometry args={[0.5, 3.2, 0.5]} />
              <meshLambertMaterial color={color} />
            </mesh>
            <mesh position={[1.7, 1.6, 0]}>
              <boxGeometry args={[0.5, 3.2, 0.5]} />
              <meshLambertMaterial color={color} />
            </mesh>
            <mesh position={[0, 3.4, 0]}>
              <boxGeometry args={[3.9, 0.5, 0.5]} />
              <meshLambertMaterial color={color} />
            </mesh>
            {/* Het "gordijn" verdwijnt als de poort open is. */}
            {!open && (
              <mesh position={[0, 1.6, 0]}>
                <boxGeometry args={[3, 3.2, 0.12]} />
                <meshLambertMaterial color="#ffffff" transparent opacity={0.35} />
              </mesh>
            )}
            <mesh position={[0, 3.9, 0]}>
              <boxGeometry args={[1.2, 0.5, 0.1]} />
              <meshLambertMaterial
                color={open ? '#4fb286' : '#d94f4f'}
                emissive={open ? '#1c5f43' : '#5a1414'}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Vlogschermen
 * ------------------------------------------------------------------ */

export function MediaScreens({ items }: { items: readonly ScreenDef[] }) {
  return (
    <group>
      {items.map((screen) => {
        const [w, h] = screen.size ?? [5, 3];
        return (
          <group
            key={screen.id}
            position={[screen.position[0], screen.position[1], screen.position[2]]}
            rotation={[0, screen.rotationY ?? 0, 0]}
          >
            <mesh position={[-w / 2 + 0.3, h / 2, 0]}>
              <boxGeometry args={[0.3, h + 0.6, 0.3]} />
              <meshLambertMaterial color="#3a4a5a" />
            </mesh>
            <mesh position={[w / 2 - 0.3, h / 2, 0]}>
              <boxGeometry args={[0.3, h + 0.6, 0.3]} />
              <meshLambertMaterial color="#3a4a5a" />
            </mesh>
            <mesh position={[0, h / 2 + 1.4, 0]}>
              <boxGeometry args={[w, h, 0.24]} />
              <meshLambertMaterial color="#22303c" />
            </mesh>
            <mesh position={[0, h / 2 + 1.4, 0.14]}>
              <boxGeometry args={[w - 0.4, h - 0.4, 0.04]} />
              <meshBasicMaterial color="#7ec8e3" />
            </mesh>
            <mesh position={[0, h / 2 + 1.4, 0.18]}>
              <coneGeometry args={[0.34, 0.6, 3]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * NPC's
 * ------------------------------------------------------------------ */

export function Npcs({ placements, animate }: { placements: readonly NpcPlacement[]; animate: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((_, delta) => {
    if (!animate || !groupRef.current) return;
    time.current += delta;
    for (const child of groupRef.current.children) {
      child.position.y = (child.userData.baseY as number) + Math.sin(time.current * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {placements.map((placement) => {
        const npc = getNpc(placement.npcId);
        if (!npc) return null;
        return (
          <group
            key={placement.npcId}
            position={[placement.position[0], placement.position[1], placement.position[2]]}
            rotation={[0, placement.rotationY ?? 0, 0]}
            userData={{ baseY: placement.position[1] }}
          >
            <NpcModel npc={npc} />
            {/* Uitroepteken boven het hoofd: hier valt iets te doen. */}
            <mesh position={[0, 2.5, 0]}>
              <boxGeometry args={[0.14, 0.5, 0.14]} />
              <meshBasicMaterial color="#ffd166" />
            </mesh>
            <mesh position={[0, 2.12, 0]}>
              <boxGeometry args={[0.14, 0.14, 0.14]} />
              <meshBasicMaterial color="#ffd166" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function NpcModel({ npc }: { npc: NpcDef }) {
  const { colors } = npc;
  return (
    <group>
      <mesh position={[-0.16, 0.4, 0]}>
        <boxGeometry args={[0.24, 0.8, 0.26]} />
        <meshLambertMaterial color={colors.pants} />
      </mesh>
      <mesh position={[0.16, 0.4, 0]}>
        <boxGeometry args={[0.24, 0.8, 0.26]} />
        <meshLambertMaterial color={colors.pants} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[0.66, 0.72, 0.36]} />
        <meshLambertMaterial color={colors.shirt} />
      </mesh>
      <mesh position={[-0.46, 1.15, 0]}>
        <boxGeometry args={[0.2, 0.66, 0.24]} />
        <meshLambertMaterial color={colors.shirt} />
      </mesh>
      <mesh position={[0.46, 1.15, 0]}>
        <boxGeometry args={[0.2, 0.66, 0.24]} />
        <meshLambertMaterial color={colors.shirt} />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <boxGeometry args={[0.54, 0.54, 0.54]} />
        <meshLambertMaterial color={colors.skin} />
      </mesh>
      <mesh position={[-0.13, 1.84, 0.28]}>
        <boxGeometry args={[0.08, 0.09, 0.02]} />
        <meshBasicMaterial color="#2b2b33" />
      </mesh>
      <mesh position={[0.13, 1.84, 0.28]}>
        <boxGeometry args={[0.08, 0.09, 0.02]} />
        <meshBasicMaterial color="#2b2b33" />
      </mesh>
      <mesh position={[0, 1.68, 0.28]}>
        <boxGeometry args={[0.2, 0.05, 0.02]} />
        <meshBasicMaterial color="#a4453a" />
      </mesh>
      {colors.hat && (
        <mesh position={[0, 2.1, 0]}>
          <boxGeometry args={[0.6, 0.18, 0.6]} />
          <meshLambertMaterial color={colors.hat} />
        </mesh>
      )}
    </group>
  );
}
