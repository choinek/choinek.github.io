import type { Section, BaseProps } from '../../lib/types.js';
import { cx } from '../../lib/cx.js';
import { Wordmark } from './Wordmark.js';

export interface MenuItem {
  label: string;
  href: string;
  /** Marks the link for the page being shown (`aria-current="page"`, plus a dot). */
  current?: boolean;
  /** The section this link belongs to (sets `data-section` on the link). */
  section?: Section;
}

export interface MenuProps extends BaseProps {
  /** Name set in the wordmark. */
  brand: string;
  /** Main navigation links. Keep it to six at most. */
  items: MenuItem[];
  /** Where the wordmark links to. */
  homeHref?: string;
  /** Section colour for the header (`data-section`). */
  section?: Section;
  /** Skip link text. */
  skipLabel?: string;
  /** Id of the main content landmark the skip link jumps to. The page must provide an element with this id and tabindex="-1". */
  skipTarget?: string;
  /** Accessible name of the nav landmark. */
  navLabel?: string;
  /** Text of the small-screen menu button. */
  menuLabel?: string;
  /** Id of the link list (target of the button's aria-controls). */
  listId?: string;
}

/**
 * Site header: skip link, wordmark and main navigation with a small-screen menu button.
 * Static HTML; `behaviors/menu.ts` enhances the button. Without it the list stays visible.
 */
export function Menu({
  brand,
  items,
  homeHref = '/',
  section,
  skipLabel = 'Skip to content',
  skipTarget = 'main',
  navLabel = 'Main',
  menuLabel = 'Menu',
  listId = 'sg-menu-list',
  className,
  style,
}: MenuProps) {
  return (
    <>
      <a className="sg-skip" href={`#${skipTarget}`}>
        {skipLabel}
      </a>
      <header className={cx('sg-header', className)} style={style} data-section={section}>
        <Wordmark name={brand} href={homeHref} />
        <nav className="sg-nav" aria-label={navLabel} data-open="false">
          <button className="sg-menu-btn" type="button" aria-expanded="false" aria-controls={listId}>
            {menuLabel}
          </button>
          <ul id={listId}>
            {items.map(({ label, href, current, section: itemSection }) => (
              <li key={href + label}>
                <a href={href} aria-current={current ? 'page' : undefined} data-section={itemSection}>
                  {current && <span className="dot" aria-hidden="true"></span>}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
