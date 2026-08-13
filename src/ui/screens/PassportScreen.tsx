import { Button } from '@/components/Button';
import { FlagIcon } from '@/components/FlagIcon';
import { ProgressBar } from '@/components/Overlay';
import { AvatarPreview } from '@/ui/components/AvatarPreview';
import { useUiStore } from '@/state/useUiStore';
import { useProgressStore } from '@/state/useProgressStore';
import { levelProgress } from '@/state/progressModel';
import { WORLDS } from '@/worlds';
import { BADGES, SOUVENIRS, getBadge } from '@/data/badges';
import { worldCompletionPercent } from '@/missions/missionEngine';
import { getMediaItem } from '@/media/mediaManifest';

const BADGE_ICONS: Record<string, string> = {
  star: '⭐',
  sun: '☀️',
  waffle: '🧇',
  pyramid: '🔺',
  globe: '🌍',
  camera: '📷',
};

/** Digitaal paspoort met stempels, badges, sterren en souvenirs. */
export function PassportScreen() {
  const goTo = useUiStore((s) => s.goTo);
  const progress = useProgressStore();
  const level = levelProgress(progress.xp);

  const totalStars = WORLDS.reduce((sum, world) => {
    const collected = new Set(progress.worlds[world.id]?.collected ?? []);
    return sum + world.collectibles.filter((c) => c.kind === 'star' && collected.has(c.id)).length;
  }, 0);

  return (
    <div className="screen">
      <div className="screen__header">
        <Button variant="ghost" icon="←" onClick={() => goTo('start')}>
          Terug
        </Button>
        <h1 className="screen__title">Paspoort</h1>
      </div>

      <div className="screen__body stack">
        {/* Persoonsgegevens */}
        <section
          className="card"
          style={{
            background: 'linear-gradient(135deg, #14425f, #0b2a45)',
            borderColor: 'rgba(255,209,102,0.5)',
          }}
        >
          <div className="row" style={{ alignItems: 'center', gap: '1.2rem' }}>
            <div
              style={{
                width: 110,
                height: 130,
                borderRadius: 14,
                overflow: 'hidden',
                border: '3px solid rgba(255,255,255,0.35)',
                flex: '0 0 auto',
              }}
            >
              <AvatarPreview config={progress.avatar} height={130} />
            </div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <p className="card__meta" style={{ margin: 0, letterSpacing: '0.16em' }}>
                WERELDREIZIGERSPASPOORT
              </p>
              <h2 style={{ fontSize: '2rem', margin: '0.2rem 0' }}>{progress.playerName}</h2>
              <div className="row">
                <span className="badge-pill">Level {level.level}</span>
                <span className="badge-pill">✨ {progress.xp} XP</span>
                <span className="badge-pill">🪙 {progress.coins}</span>
                <span className="badge-pill">⭐ {totalStars}</span>
              </div>
              <div style={{ marginTop: '0.7rem' }}>
                <ProgressBar value={level.current} max={level.needed} />
                <p className="card__meta" style={{ margin: '0.3rem 0 0' }}>
                  Nog {level.needed - level.current} XP tot level {level.level + 1}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stempels per land */}
        <section className="stack">
          <h2>Stempels en landen</h2>
          <div className="grid">
            {WORLDS.map((world) => {
              const stamped = progress.stamps.includes(world.id);
              const visited = progress.worlds[world.id]?.visited;
              const percent = worldCompletionPercent(progress, world.id);
              return (
                <article key={world.id} className={`card${visited ? '' : ' card--locked'}`}>
                  <div className="row" style={{ flexWrap: 'nowrap' }}>
                    <FlagIcon flag={world.flag} size={44} />
                    <h3 className="card__title" style={{ margin: 0 }}>
                      {world.name}
                    </h3>
                  </div>
                  <div
                    style={{
                      marginTop: '0.9rem',
                      border: `3px dashed ${stamped ? '#ffd166' : 'rgba(255,255,255,0.2)'}`,
                      borderRadius: 12,
                      padding: '0.9rem',
                      textAlign: 'center',
                      transform: stamped ? 'rotate(-4deg)' : 'none',
                      color: stamped ? '#ffd166' : 'var(--c-text-dim)',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {stamped ? world.stampLabel : 'NOG GEEN STEMPEL'}
                  </div>
                  <p className="card__meta" style={{ marginTop: '0.7rem' }}>
                    Voltooiing: {percent}%
                  </p>
                  <ProgressBar value={percent} max={100} />
                </article>
              );
            })}
          </div>
        </section>

        {/* Badges */}
        <section className="stack">
          <h2>Badges</h2>
          <div className="grid">
            {BADGES.map((badge) => {
              const earned = progress.badges.includes(badge.id);
              return (
                <article key={badge.id} className={`card${earned ? '' : ' card--locked'}`}>
                  <div className="row" style={{ flexWrap: 'nowrap' }}>
                    <div
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: '50%',
                        background: earned ? badge.color : 'rgba(255,255,255,0.12)',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '1.6rem',
                        flex: '0 0 auto',
                      }}
                      aria-hidden="true"
                    >
                      {earned ? BADGE_ICONS[badge.icon] : '🔒'}
                    </div>
                    <div>
                      <h3 className="card__title" style={{ margin: 0, fontSize: '1.05rem' }}>
                        {badge.title}
                      </h3>
                      <p className="card__meta" style={{ margin: 0 }}>
                        {badge.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Souvenirs */}
        <section className="stack">
          <h2>Souvenirs</h2>
          {progress.souvenirs.length === 0 ? (
            <p className="muted">Nog geen souvenirs. Speel een land uit om er een te krijgen!</p>
          ) : (
            <div className="grid">
              {SOUVENIRS.filter((s) => progress.souvenirs.includes(s.id)).map((souvenir) => (
                <article key={souvenir.id} className="card">
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: souvenir.color,
                      marginBottom: '0.7rem',
                    }}
                  />
                  <h3 className="card__title" style={{ fontSize: '1.05rem' }}>
                    {souvenir.title}
                  </h3>
                  <p className="card__meta">{souvenir.description}</p>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Bekeken vlogs */}
        <section className="stack">
          <h2>Bekeken vlogs en foto’s</h2>
          {progress.watchedMedia.length === 0 ? (
            <p className="muted">Je hebt nog geen vlogs bekeken.</p>
          ) : (
            <ul>
              {progress.watchedMedia.map((id) => (
                <li key={id}>🎬 {getMediaItem(id)?.title ?? id}</li>
              ))}
            </ul>
          )}
          <Button variant="secondary" icon="📷" onClick={() => goTo('gallery')}>
            Naar foto’s en vlogs
          </Button>
        </section>

        {/* Quizresultaten */}
        <section className="stack">
          <h2>Quizzen</h2>
          {Object.keys(progress.quizResults).length === 0 ? (
            <p className="muted">Nog geen quiz gedaan.</p>
          ) : (
            <ul>
              {Object.values(progress.quizResults).map((result) => (
                <li key={result.quizId}>
                  {result.correct >= result.total ? '✅' : '📝'} {result.quizId}:{' '}
                  {result.correct}/{result.total} goed
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="muted center">
          {progress.badges.includes('badge-world-traveller')
            ? '🌍 Je hebt alle landen voltooid. Wereldreiziger!'
            : `Nog ${WORLDS.length - progress.stamps.length} land(en) te gaan voor de wereldreiziger-badge.`}
        </p>
        <span className="visually-hidden">
          {getBadge('badge-world-traveller')?.description}
        </span>
      </div>
    </div>
  );
}
