import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import { networkLabel, type SocialItem } from '../../lib/networks.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface SocialLinksProps extends Pick<BaseProps, 'className'> {
  items: SocialItem[];
  /** A word before the row, such as "Share". */
  title?: ReactNode;
  /** Show each network's name beside its icon. Without it the name is the aria-label and tooltip. */
  showLabels?: boolean;
}

/** A row of social network links. External by default (new tab, noopener noreferrer). */
export function SocialLinks({ items, title, showLabels, className }: SocialLinksProps) {
  return (
    <div className={cx('ws-social', className)}>
      {title != null && <span className="ws-social-title body">{title}</span>}
      <ul className="ws-social-list">
        {items.map((item, i) => {
          const name = item.label || networkLabel(item.network);
          return (
            <li key={i}>
              <a
                href={item.href || '#'}
                className={cx('ws-social-link label', showLabels && 'has-label')}
                aria-label={showLabels ? undefined : name}
                title={showLabels ? undefined : name}
                target={item.external === false ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                <Icon name={item.icon || item.network} size={16} />
                {showLabels && name}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
