import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, IconProp } from '../../lib/types.js';
import { renderIcon } from '../Icon/index.js';

export interface MenuItem {
  label: ReactNode;
  /** Defaults to "#". */
  href?: string;
  /** Marks the link for the current page (aria-current="page"). */
  current?: boolean;
}

export interface MenuProps extends Pick<BaseProps, 'className'> {
  brand: ReactNode;
  /** Where the brand links. Defaults to "#". */
  href?: string;
  /** Glyph on the logo disc: an icon name or your own node. Defaults to "workflow". */
  icon?: IconProp;
  items?: MenuItem[];
  /** Actions on the right, usually one primary Button. */
  children?: ReactNode;
  /** Accessible name of the navigation landmark. Defaults to "Main". */
  'aria-label'?: string;
}

/** The site header: brand, primary navigation and an actions slot. */
export function Menu({
  brand,
  href,
  icon = 'workflow',
  items = [],
  children,
  className,
  'aria-label': ariaLabel,
}: MenuProps) {
  return (
    <header className={cx('ws-menu', className)}>
      <a className="ws-menu-brand heading" href={href || '#'}>
        <span className="ws-menu-logo">{renderIcon(icon, 16)}</span>
        {brand}
      </a>
      <nav className="ws-menu-nav" aria-label={ariaLabel || 'Main'}>
        {items.map((item, i) => (
          <a
            key={i}
            href={item.href || '#'}
            className="ws-menu-link label"
            aria-current={item.current ? 'page' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      {children != null && <div className="ws-menu-actions">{children}</div>}
    </header>
  );
}
