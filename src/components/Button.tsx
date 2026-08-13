import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { audio } from '@/game/engine/audio';

type Variant = 'default' | 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: Variant;
  block?: boolean;
  big?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Grote, aanraakvriendelijke knop. Speelt een klikje af en zorgt ervoor
 * dat de AudioContext ontgrendeld wordt (browsers eisen een
 * gebruikersinteractie voordat er geluid mag spelen).
 */
export function Button({
  variant = 'default',
  block,
  big,
  icon,
  children,
  className,
  onClick,
  ...rest
}: Props) {
  const classes = [
    'btn',
    variant !== 'default' ? `btn--${variant}` : '',
    block ? 'btn--block' : '',
    big ? 'btn--big' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      onClick={(event) => {
        audio.unlock();
        audio.play('click');
        onClick?.(event);
      }}
      {...rest}
    >
      {icon && <span className="btn__icon">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
