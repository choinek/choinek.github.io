import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface TableOfContentsItem {
  label: ReactNode;
  /** Usually an in-page anchor such as "#intro". Defaults to "#". */
  href?: string;
  /** 2 (default) is top level, 3 is indented. */
  level?: 2 | 3;
  /** Marks the section being read (aria-current="location"). */
  current?: boolean;
}

export interface TableOfContentsProps extends Pick<BaseProps, 'className'> {
  items: TableOfContentsItem[];
  /** Heading and landmark name. Defaults to "On this page". */
  title?: string;
}

/** An in-page contents list, rendered as a labelled nav landmark. */
export function TableOfContents({ items, title = 'On this page', className }: TableOfContentsProps) {
  return (
    <nav className={cx('ws-toc', className)} aria-label={title}>
      <div className="ws-toc-title overline">{title}</div>
      <ol className="ws-toc-list">
        {items.map((item, i) => (
          <li key={i}>
            <a
              href={item.href || '#'}
              className={cx('ws-toc-link body', (item.level || 2) > 2 && 'is-sub')}
              aria-current={item.current ? 'location' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
