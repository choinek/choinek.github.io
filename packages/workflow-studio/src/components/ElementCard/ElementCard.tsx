import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { IconProp } from '../../lib/types.js';
import { renderIcon } from '../Icon/Icon.js';

export interface ElementCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  icon?: IconProp;
  /** The element's name. */
  title: ReactNode;
  /** One line under the title; truncated with an ellipsis. */
  description?: ReactNode;
}

/** A palette entry for an element that can be picked or dragged onto the canvas. */
export function ElementCard({ icon, title, description, className, ...rest }: ElementCardProps) {
  return (
    <button type="button" {...rest} className={cx('ws-el', className)}>
      <span className="ws-el-tile">{renderIcon(icon, 18)}</span>
      <span className="ws-el-text">
        <span className="label">{title}</span>
        {description != null && <span className="ws-el-desc body">{description}</span>}
      </span>
    </button>
  );
}
