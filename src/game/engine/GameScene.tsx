import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { WorldDefinition } from '@/data/types';
import { CollisionWorld } from '@/game/physics/collisionWorld';
import {
  MOVE_SPEED,
  PLAYER_HALF_HEIGHT,
  clampDelta,
  createPlayerState,
  respawnPlayer,
  stepPlayer,
} from '@/game/physics/characterController';
import { applyLook, createCameraRig, inputToWorld, updateCamera } from '@/game/camera/followCamera';
import { consumeAction, consumeJump, consumeLook, input } from '@/game/controls/inputState';
import { MatsAvatar, type AvatarMotion } from '@/game/player/MatsAvatar';
import { WorldGeometry } from '@/game/engine/WorldGeometry';
import { WorldProps } from '@/worlds/WorldProps';
import { Checkpoints, Collectibles, Gates, MediaScreens, Npcs } from '@/game/interactions/Interactables';
import { useProgressStore } from '@/state/useProgressStore';
import { useSessionStore, sessionSeconds } from '@/state/useSessionStore';
import { useUiStore } from '@/state/useUiStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { pushNotice } from '@/state/useNoticeStore';
import { gateHint, isGateOpen, openGateIds } from '@/game/interactions/interactionRules';
import { audio } from '@/game/engine/audio';
import { distance3D } from '@/utils/math';

const COLLECT_RADIUS = 1.25;
const CHECKPOINT_RADIUS = 1.9;
const NPC_RADIUS = 3.2;
const SCREEN_RADIUS = 4.5;
const GATE_RADIUS = 3.4;
/** Interacties worden 12x per seconde gecontroleerd, niet elke frame. */
const INTERACTION_INTERVAL = 1 / 12;

interface Props {
  world: WorldDefinition;
}

export function GameScene({ world }: Props) {
  const three = useThree();
  const collision = useMemo(() => new CollisionWorld(world), [world]);
  const player = useRef(createPlayerState(world.spawn));
  const rig = useRef(createCameraRig(world.spawn, world.spawnYaw ?? Math.PI));
  const avatarRef = useRef<THREE.Group>(null);
  const motion = useRef<AvatarMotion>({ amount: 0, airborne: false });
  const interactionClock = useRef(0);
  const lastRespawnToken = useRef(0);
  const finished = useRef(false);

  const avatar = useProgressStore((s) => s.avatar);
  const collected = useProgressStore((s) => s.worlds[world.id]?.collected ?? []);
  const checkpointId = useProgressStore((s) => s.worlds[world.id]?.checkpointId ?? null);
  const quizResults = useProgressStore((s) => s.quizResults);
  const reducedMotion = useSettingsStore((s) => s.reducedMotion);
  const reducedEffects = useSettingsStore((s) => s.reducedEffects);
  const quality = useSettingsStore((s) => s.quality);
  const cameraSensitivity = useSettingsStore((s) => s.cameraSensitivity);
  const shiftLock = useSettingsStore((s) => s.shiftLock);

  const shadows = quality === 'standard' && !reducedEffects;
  const collectedSet = useMemo(() => new Set(collected), [collected]);

  const openGates = useMemo(
    () => openGateIds(world, useProgressStore.getState()),
    // De poortstatus hangt af van verzamelde items en quizresultaten.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [world, collected, quizResults],
  );

  /* --- Sessie starten ------------------------------------------------ */
  useEffect(() => {
    const spawn = world.spawn;
    useSessionStore.getState().beginSession(world.id, spawn);
    useProgressStore.getState().visitWorld(world.id);
    respawnPlayer(player.current, spawn);
    rig.current = createCameraRig(spawn, world.spawnYaw ?? Math.PI);
    finished.current = false;

    // Als er al een checkpoint bekend is, daar beginnen.
    const saved = useProgressStore.getState().worlds[world.id]?.checkpointId;
    const checkpoint = world.checkpoints.find((c) => c.id === saved);
    if (checkpoint) {
      const point: [number, number, number] = [
        checkpoint.position[0],
        checkpoint.position[1] + 1.2,
        checkpoint.position[2],
      ];
      useSessionStore.getState().setRespawnPoint(point);
      respawnPlayer(player.current, point);
    }

    audio.startAmbience(world.ambience);
    return () => {
      audio.stopAmbience();
      useSessionStore.getState().endSession();
    };
  }, [world]);

  /* --- Mist en achtergrondkleur -------------------------------------- */
  useEffect(() => {
    three.scene.background = new THREE.Color(world.sky.bottom);
    three.scene.fog = new THREE.Fog(world.sky.fog, world.sky.fogNear, world.sky.fogFar);
    return () => {
      three.scene.fog = null;
    };
  }, [three.scene, world.sky]);

  /* --- Poorten open/dicht zetten in de physics ----------------------- */
  useEffect(() => {
    for (const gate of world.gates) {
      collision.setGateOpen(gate.id, openGates.has(gate.id));
    }
  }, [collision, world.gates, openGates]);

  /* --- Externe respawn (bv. via het pauzemenu) ----------------------- */
  useEffect(
    () =>
      useSessionStore.subscribe((state) => {
        if (state.respawnToken !== lastRespawnToken.current) {
          lastRespawnToken.current = state.respawnToken;
          respawnPlayer(player.current, state.respawnPoint);
          collision.resetVanishing();
        }
      }),
    [collision],
  );

  /* --- De gameloop --------------------------------------------------- */
  useFrame((_, rawDelta) => {
    const dt = clampDelta(rawDelta);
    const session = useSessionStore.getState();
    const ui = useUiStore.getState();
    const paused = session.paused || ui.overlay.kind !== 'none';

    // Invoer altijd leegmaken, ook tijdens pauze: anders "spaart" de speler
    // sprongen op die na het sluiten van een overlay ineens afgaan.
    const look = consumeLook();
    const jumpPressed = consumeJump();
    const actionPressed = consumeAction();

    if (paused) {
      motion.current.amount = 0;
      return;
    }

    if (!reducedMotion) applyLook(rig.current, look.x * cameraSensitivity, look.y * cameraSensitivity);
    else applyLook(rig.current, look.x * cameraSensitivity * 0.6, 0);

    collision.update(dt);

    const dir = inputToWorld(rig.current.yaw, input.moveX, input.moveY);
    const events = stepPlayer(
      player.current,
      {
        moveX: dir.x,
        moveZ: dir.z,
        jumpPressed,
        jumpHeld: input.jumpHeld,
        // Met shift lock kijkt Mats mee met de camera in plaats van met zijn
        // looprichting. De camera kijkt langs -yaw, dus vandaar de +PI.
        lockFacing: shiftLock ? rig.current.yaw + Math.PI : undefined,
      },
      collision,
      dt,
      world.killY,
    );

    if (events.jumped) audio.play('jump');
    if (events.landed) audio.play('land');
    if (events.bounced) audio.play('jump');

    if (player.current.needsRespawn) {
      audio.play('respawn');
      const point = useSessionStore.getState().respawnPoint;
      respawnPlayer(player.current, point);
      collision.resetVanishing();
      useSessionStore.getState().requestRespawn();
    }

    // Avatar bijwerken.
    const p = player.current;
    motion.current.amount = Math.min(1, Math.hypot(p.vx, p.vz) / MOVE_SPEED);
    motion.current.airborne = !p.grounded;
    if (avatarRef.current) {
      avatarRef.current.position.set(p.x, p.y - PLAYER_HALF_HEIGHT, p.z);
      avatarRef.current.rotation.y = p.facing;
    }

    // Camera bijwerken.
    const pose = updateCamera(rig.current, p.x, p.y, p.z, dt, collision, !reducedMotion);
    three.camera.position.set(pose.x, pose.y, pose.z);
    three.camera.lookAt(pose.lookX, pose.lookY, pose.lookZ);

    // Interacties (niet elke frame).
    interactionClock.current += dt;
    if (interactionClock.current >= INTERACTION_INTERVAL || actionPressed) {
      interactionClock.current = 0;
      runInteractions(world, actionPressed);
    }
  });

  /* --- Interactielogica ---------------------------------------------- */
  function runInteractions(definition: WorldDefinition, action: boolean): void {
    const progress = useProgressStore.getState();
    const session = useSessionStore.getState();
    const ui = useUiStore.getState();
    const p = player.current;
    const position: [number, number, number] = [p.x, p.y, p.z];
    const worldProgress = progress.worlds[definition.id];
    if (!worldProgress) return;

    /* Verzamelen */
    for (const item of definition.collectibles) {
      if (worldProgress.collected.includes(item.id)) continue;
      if (distance3D(position, item.position) <= COLLECT_RADIUS) {
        progress.collect(definition.id, item.id);
        session.noteCollected(item.id);
        audio.play(item.kind === 'coin' ? 'coin' : 'star');
      }
    }

    /* Checkpoints */
    for (const checkpoint of definition.checkpoints) {
      if (distance3D(position, checkpoint.position) > CHECKPOINT_RADIUS) continue;
      const point: [number, number, number] = [
        checkpoint.position[0],
        checkpoint.position[1] + 1.2,
        checkpoint.position[2],
      ];
      session.setRespawnPoint(point);
      if (worldProgress.checkpointId !== checkpoint.id) {
        progress.setCheckpoint(definition.id, checkpoint.id);
        audio.play('checkpoint');
        pushNotice({
          kind: 'info',
          title: 'Checkpoint!',
          message: `${checkpoint.label} is geactiveerd. Goed gedaan, ${progress.playerName}!`,
        });
      }
    }

    /* Dichtstbijzijnde interactie bepalen */
    let prompt: { id: string; label: string } | null = null;
    let bestDistance = Infinity;

    for (const placement of definition.npcs) {
      const distance = distance3D(position, placement.position);
      if (distance <= NPC_RADIUS && distance < bestDistance) {
        bestDistance = distance;
        prompt = { id: `npc:${placement.npcId}`, label: 'Praten' };
      }
    }
    for (const screen of definition.screens) {
      const distance = distance3D(position, screen.position);
      if (distance <= SCREEN_RADIUS && distance < bestDistance) {
        bestDistance = distance;
        prompt = { id: `screen:${screen.mediaId}`, label: 'Bekijk vlog' };
      }
    }
    for (const gate of definition.gates) {
      const distance = distance3D(position, gate.position);
      if (distance > GATE_RADIUS) continue;
      const open = isGateOpen(gate, progress, definition.id);

      if (open) {
        // Door een open poort lopen telt als "bereikt".
        if (distance <= 2.6 && !worldProgress.reached.includes(gate.id)) {
          progress.reachMarker(definition.id, gate.id);
          audio.play('door');
        }
        if (gate.isFinish && distance <= 2.6 && !finished.current) {
          finished.current = true;
          audio.play('finish');
          progress.completeWorld(definition.id, sessionSeconds(session.startedAt));
          ui.openOverlay({ kind: 'world-complete', world: definition.id });
        }
        continue;
      }

      if (gate.requirement.type === 'quiz' && distance < bestDistance) {
        bestDistance = distance;
        prompt = { id: `quiz:${gate.requirement.quizId}`, label: 'Quiz starten' };
      } else if (distance < bestDistance) {
        bestDistance = distance;
        prompt = { id: `locked:${gate.id}`, label: gateHint(gate, progress, definition.id) };
      }
    }

    if (
      prompt?.id !== session.prompt?.id ||
      prompt?.label !== session.prompt?.label
    ) {
      session.setPrompt(prompt);
    }

    /* Actie uitvoeren */
    if (action && prompt) {
      const [kind, value] = splitPrompt(prompt.id);
      if (kind === 'npc') {
        ui.openOverlay({ kind: 'dialog', npcId: value });
      } else if (kind === 'screen') {
        ui.openOverlay({ kind: 'media', mediaId: value });
      } else if (kind === 'quiz') {
        ui.openOverlay({ kind: 'quiz', quizId: value });
      } else if (kind === 'locked') {
        const gate = definition.gates.find((g) => g.id === value);
        if (gate) {
          pushNotice({
            kind: 'info',
            title: gate.label,
            message: gateHint(gate, progress, definition.id),
          });
        }
      }
    }
  }

  /* --- Renderen ------------------------------------------------------ */
  return (
    <>
      {/*
        Vanaf three r155 tellen lichtsterktes zonder de factor PI mee.
        We vermenigvuldigen daarom met PI, zodat de waarden in de
        wereld-data leesbaar blijven (1 = "normaal daglicht").
      */}
      <hemisphereLight args={[world.sky.top, world.ground.color, world.sky.ambient * Math.PI]} />
      <directionalLight
        position={[world.sky.sunPosition[0], world.sky.sunPosition[1], world.sky.sunPosition[2]]}
        intensity={world.sky.sunIntensity * Math.PI}
        color={world.sky.sunColor}
        castShadow={shadows}
        shadow-mapSize-width={shadows ? 1024 : 256}
        shadow-mapSize-height={shadows ? 1024 : 256}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        shadow-camera-far={200}
      />

      <WorldGeometry world={world} collision={collision} shadows={shadows} />
      <WorldProps props={world.props} shadows={shadows} />
      <Collectibles items={world.collectibles} collected={collectedSet} animate={!reducedEffects} />
      <Checkpoints items={world.checkpoints} activeId={checkpointId} />
      <Gates items={world.gates} openIds={openGates} />
      <MediaScreens items={world.screens} />
      <Npcs placements={world.npcs} animate={!reducedEffects} />

      <group ref={avatarRef}>
        <MatsAvatar config={avatar} motion={motion.current} animate={!reducedEffects} />
      </group>
    </>
  );

}

function splitPrompt(id: string): [string, string] {
  const index = id.indexOf(':');
  if (index === -1) return [id, ''];
  return [id.slice(0, index), id.slice(index + 1)];
}
