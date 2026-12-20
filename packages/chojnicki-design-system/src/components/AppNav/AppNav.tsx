import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

/** One entry of an ordered set of pages. */
export interface AppNavItem {
  name: string;
  href: string;
  /** Mono eyebrow shown under the name in the switcher, e.g. "Finance". */
  label?: string;
}

export interface AppPagerProps extends BaseProps {
  /** The whole ordered set. The neighbours wrap around, so every entry has a previous and a next one. */
  items: ReadonlyArray<AppNavItem>;
  /** `href` of the current entry. */
  currentHref: string;
  /** Accessible name of the `<nav>`, e.g. "More apps". */
  navLabel: string;
  previousLabel: string;
  nextLabel: string;
}

/** Previous / next with the neighbour's name. Renders nothing for a set of fewer than two. */
export function AppPager({ items, currentHref, navLabel, previousLabel, nextLabel, className, style }: AppPagerProps) {
  const i = items.findIndex((x) => x.href === currentHref);
  if (items.length < 2 || i < 0) return null;
  const prev = items[(i - 1 + items.length) % items.length]!;
  const next = items[(i + 1) % items.length]!;
  return (
    <nav className={cx('sg-pager', className)} style={style} aria-label={navLabel}>
      <a className="sg-pager-link sg-pager-prev" href={prev.href} rel="prev">
        <span className="sg-pager-dir">
          <span aria-hidden="true">← </span>
          {previousLabel}
        </span>
        <span className="sg-pager-name">{prev.name}</span>
      </a>
      <a className="sg-pager-link sg-pager-next" href={next.href} rel="next">
        <span className="sg-pager-dir">
          {nextLabel}
          <span aria-hidden="true"> →</span>
        </span>
        <span className="sg-pager-name">{next.name}</span>
      </a>
    </nav>
  );
}

export interface AppSwitcherProps extends BaseProps {
  items: ReadonlyArray<AppNavItem>;
  currentHref: string;
  /** Visible heading of the list, e.g. "All apps". Also names the `<nav>`. */
  title: string;
  /** Id for the title (the `<nav>` is labelled by it). */
  id: string;
}

/** A compact list of every app, the current one marked with `aria-current="page"`. */
export function AppSwitcher({ items, currentHref, title, id, className, style }: AppSwitcherProps) {
  return (
    <nav className={cx('sg-switcher', className)} style={style} aria-labelledby={id}>
      <p className="sg-label" id={id}>
        {title}
      </p>
      <ul role="list">
        {items.map((it) => (
          <li key={it.href}>
            <a href={it.href} aria-current={it.href === currentHref ? 'page' : undefined}>
              <span className="sg-switcher-name">{it.name}</span>
              {it.label && <span className="sg-switcher-label">{it.label}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
