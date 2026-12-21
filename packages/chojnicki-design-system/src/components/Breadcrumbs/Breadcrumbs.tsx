import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface Crumb {
  label: string;
  /** Omit for a step that has no page of its own. */
  href?: string;
}

export interface BreadcrumbsProps extends BaseProps {
  items: Crumb[];
  /** Accessible name of the navigation. */
  label?: string;
}

/** Where the reader is: "Blog / Tech", above the page title. The separators are drawn in CSS. */
export function Breadcrumbs({ items, label = 'Breadcrumb', className, style }: BreadcrumbsProps) {
  return (
    <nav className={cx('sg-crumbs', className)} style={style} aria-label={label}>
      <ol>
        {items.map((item) => (
          <li key={item.label}>{item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}
