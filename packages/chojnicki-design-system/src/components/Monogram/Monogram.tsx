import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface MonogramProps extends BaseProps {
  /** The letters. Default "AC". */
  initials?: string;
  /** Accessible name when the monogram stands alone (an avatar). Omit beside the name: it is then decorative. */
  label?: string;
}

/** The monogram: initials in a `gold-tile` square with a gold rim, for avatars and social profiles (`public/favicon.svg` is the same mark). */
export function Monogram({ initials = 'AC', label, className, style }: MonogramProps) {
  return (
    <span
      className={cx('sg-monogram', className)}
      style={style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
      data-a11y-decorative={label ? undefined : ''}
    >
      {initials}
    </span>
  );
}
