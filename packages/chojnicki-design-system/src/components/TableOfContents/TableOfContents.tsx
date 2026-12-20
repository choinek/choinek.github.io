import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface TocItem {
  /** Link target: the id of the article heading, e.g. "#goal". */
  href: string;
  label: string;
  /** Marks the section in view (`aria-current="location"`). */
  current?: boolean;
  /** h3 subsections: a nested, unnumbered list. */
  children?: TocItem[];
}

export interface TableOfContentsProps extends BaseProps {
  /** Top-level (h2) entries, numbered 01, 02, … */
  items: TocItem[];
  /** Heading text. */
  title?: string;
  /** Id of the heading (target of aria-labelledby). Must be unique on the page. */
  id?: string;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Numbered "On this page" list (`<nav class="sg-toc">`). Generate `items` from the article's headings at build time. */
export function TableOfContents({ items, title = 'On this page', id = 'toc-heading', className, style }: TableOfContentsProps) {
  return (
    <nav className={cx('sg-toc', className)} style={style} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ol>
        {items.map(({ href, label, current, children }, i) => (
          <li key={href + label}>
            <a href={href} aria-current={current ? 'location' : undefined}>
              <span>{pad(i + 1)}</span>
              {label}
            </a>
            {children && children.length > 0 && (
              <ol>
                {children.map((child) => (
                  <li key={child.href + child.label}>
                    <a href={child.href} aria-current={child.current ? 'location' : undefined}>
                      <span></span>
                      {child.label}
                    </a>
                  </li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
