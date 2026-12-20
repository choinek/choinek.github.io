import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import { slug } from '../../lib/slug.js';
import type { BaseProps } from '../../lib/types.js';
import { Wordmark } from '../Menu/Wordmark.js';

export interface FooterLink {
  label: string;
  href: string;
  /** Language of the label and the linked page when it differs from the page's (sets `lang` and `hreflang`). */
  lang?: string;
}

export interface FooterColumn {
  /** Mono label above the links; also names the nav landmark. */
  title: string;
  links: FooterLink[];
  /** Id of the heading (target of aria-labelledby). Defaults to `footer-<title>`. Must be unique on the page. */
  id?: string;
}

export interface FooterProps extends BaseProps {
  /** Name set in the wordmark. */
  brand: string;
  /** Where the wordmark links to. */
  homeHref?: string;
  /** One-line positioning under the wordmark. */
  tagline?: ReactNode;
  /** Up to three link columns. Include Privacy, Accessibility statement, Contact and the RSS feed somewhere. */
  columns: FooterColumn[];
  /** Fine print, left: e.g. "© 2026 Adrian Chojnicki". */
  copyright: ReactNode;
  /** Fine print, right: e.g. the "not financial advice" line. */
  note?: ReactNode;
}

/** Site footer: brand column, labelled link columns and a fine-print row. */
export function Footer({ brand, homeHref = '/', tagline, columns, copyright, note, className, style }: FooterProps) {
  return (
    <footer className={cx('sg-footer', className)} style={style}>
      <div className="sg-footer-grid">
        <div>
          <Wordmark name={brand} href={homeHref} />
          {tagline && <p>{tagline}</p>}
        </div>
        {columns.map(({ title, links, id = `footer-${slug(title)}` }) => (
          <nav key={id} aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            <ul>
              {links.map(({ label, href, lang }) => (
                <li key={href + label}>
                  <a href={href} lang={lang} hrefLang={lang}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="fine">
        <span>{copyright}</span>
        {note && <span>{note}</span>}
      </div>
    </footer>
  );
}
