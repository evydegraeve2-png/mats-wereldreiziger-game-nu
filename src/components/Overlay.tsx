import { useEffect, type ReactNode } from 'react';
import { Button } from '@/components/Button';

interface Props {
  title?: string;
  wide?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  children: ReactNode;
}

/**
 * Overlaypaneel bovenop het spel. Sluit met Escape en met een grote knop.
 */
export function Overlay({ title, wide, onClose, closeLabel = 'Sluiten', children }: Props) {
  useEffect(() => {
    if (!onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={title}>
      <div className={`overlay__panel${wide ? ' overlay__panel--wide' : ''}`}>
        {title && <h2 className="overlay__title">{title}</h2>}
        {children}
        {onClose && (
          <div className="row" style={{ marginTop: '1rem', justifyContent: 'flex-end' }}>
            <Button variant="secondary" onClick={onClose}>
              {closeLabel}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const ratio = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <div className="progress__fill" style={{ width: `${ratio * 100}%` }} />
    </div>
  );
}
