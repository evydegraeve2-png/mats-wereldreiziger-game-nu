import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/Button';
import { getNpc } from '@/npc/npcData';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { getMission } from '@/missions/missionData';
import { pushNotice } from '@/state/useNoticeStore';
import { audio } from '@/game/engine/audio';

/**
 * Dialoogvenster van een NPC. De dialoogboom komt volledig uit de data
 * (src/npc/npcData.ts), dus nieuwe gesprekken vragen geen code.
 */
export function DialogOverlay({ npcId }: { npcId: string }) {
  const closeOverlay = useUiStore((s) => s.closeOverlay);
  const openOverlay = useUiStore((s) => s.openOverlay);
  const talkTo = useProgressStore((s) => s.talkTo);
  const grantReward = useProgressStore((s) => s.grantReward);

  const npc = useMemo(() => getNpc(npcId), [npcId]);
  const [nodeId, setNodeId] = useState(npc?.startNode ?? '');
  const [rewarded, setRewarded] = useState<string[]>([]);

  // Praten registreren zodra het venster opent (voltooit de praatmissie).
  useEffect(() => {
    if (npc) talkTo(npc.world, npc.id);
  }, [npc, talkTo]);

  if (!npc) {
    return (
      <div className="overlay">
        <div className="overlay__panel">
          <p>Deze persoon is er even niet.</p>
          <Button variant="primary" onClick={closeOverlay}>
            Sluiten
          </Button>
        </div>
      </div>
    );
  }

  const node = npc.nodes.find((n) => n.id === nodeId) ?? npc.nodes[0];
  if (!node) return null;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={npc.name}>
      <div className="overlay__panel">
        <div className="row" style={{ flexWrap: 'nowrap', marginBottom: '0.6rem' }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: npc.colors.shirt,
              display: 'grid',
              placeItems: 'center',
              fontSize: '1.7rem',
              flex: '0 0 auto',
            }}
            aria-hidden="true"
          >
            🙂
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{npc.name}</h2>
            <p className="muted" style={{ margin: 0 }}>
              {npc.role}
            </p>
          </div>
        </div>

        <p style={{ fontSize: '1.08rem' }}>{node.text}</p>

        <div className="stack" style={{ marginTop: '1rem' }}>
          {node.choices.map((choice, choiceIndex) => (
            <Button
              key={`${node.id}-${choiceIndex}`}
              variant={choice.action.type === 'close' ? 'secondary' : 'primary'}
              big
              block
              onClick={() => {
                const action = choice.action;
                switch (action.type) {
                  case 'close':
                    closeOverlay();
                    break;
                  case 'goto':
                    setNodeId(action.node);
                    break;
                  case 'start-quiz':
                    openOverlay({ kind: 'quiz', quizId: action.quizId });
                    break;
                  case 'show-media':
                    openOverlay({ kind: 'media', mediaId: action.mediaId });
                    break;
                  case 'give-mission': {
                    const mission = getMission(action.missionId);
                    pushNotice({
                      kind: 'mission',
                      title: 'Nieuwe missie',
                      message: mission?.title ?? action.missionId,
                    });
                    closeOverlay();
                    break;
                  }
                  case 'reward': {
                    const key = `${node.id}-${choiceIndex}`;
                    if (!rewarded.includes(key)) {
                      grantReward(action.reward);
                      setRewarded((r) => [...r, key]);
                      audio.play('coin');
                      pushNotice({
                        kind: 'info',
                        title: 'Bedankt!',
                        message: `+${action.reward.xp ?? 0} XP van ${npc.name}`,
                      });
                    }
                    setNodeId(npc.startNode);
                    break;
                  }
                  default:
                    closeOverlay();
                }
              }}
            >
              {choice.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
