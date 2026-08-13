import type { FlagDef } from '@/data/types';

/**
 * Zelfgetekende vlaggen (SVG). Bewust geen externe afbeeldingen:
 * werkt offline en er zijn geen licenties nodig.
 */
export function FlagIcon({ flag, size = 44 }: { flag: FlagDef; size?: number }) {
  const width = size;
  const height = Math.round(size * 0.66);
  const bands = flag.bands.length > 0 ? flag.bands : ['#ffffff'];

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 60 40"
      role="img"
      aria-hidden="true"
      style={{ borderRadius: 6, border: '1px solid rgba(255,255,255,0.35)', display: 'block' }}
    >
      {bands.map((color, index) =>
        flag.direction === 'vertical' ? (
          <rect
            key={index}
            x={(60 / bands.length) * index}
            y={0}
            width={60 / bands.length}
            height={40}
            fill={color}
          />
        ) : (
          <rect
            key={index}
            x={0}
            y={(40 / bands.length) * index}
            width={60}
            height={40 / bands.length}
            fill={color}
          />
        ),
      )}
      {flag.emblem?.shape === 'circle' && <circle cx={30} cy={20} r={8} fill={flag.emblem.color} />}
      {flag.emblem?.shape === 'leaf' && (
        <path d="M30 12 C36 16, 36 24, 30 28 C24 24, 24 16, 30 12 Z" fill={flag.emblem.color} />
      )}
      {flag.emblem?.shape === 'star' && (
        <path
          d="M30 12 L32.6 18.4 L39.4 18.9 L34.2 23.3 L35.9 30 L30 26.3 L24.1 30 L25.8 23.3 L20.6 18.9 L27.4 18.4 Z"
          fill={flag.emblem.color}
        />
      )}
    </svg>
  );
}
