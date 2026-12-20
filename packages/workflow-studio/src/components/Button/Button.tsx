import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { IconProp } from '../../lib/types.js';
import { renderIcon } from '../Icon/Icon.js';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary: the one main action. secondary: other toolbar actions. ghost: utility icons. Default secondary. */
  variant?: ButtonVariant;
  /** An icon name, or your own node. */
  icon?: IconProp;
  /** Label. Leave it out for a square icon-only button (give it an aria-label). */
  children?: ReactNode;
}

/** A toolbar button. Defaults to type="button"; all other button attributes are forwarded. */
export function Button({ variant = 'secondary', icon, className, children, ...rest }: ButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={cx('ws-btn', 'label', `ws-btn-${variant}`, children == null && 'ws-btn-icon', className)}
    >
      {renderIcon(icon, 18)}
      {children}
    </button>
  );
}
