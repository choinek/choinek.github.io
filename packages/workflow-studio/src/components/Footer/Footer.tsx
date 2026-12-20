import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { SocialItem } from '../../lib/networks.js';
import type { BaseProps } from '../../lib/types.js';
import { SocialLinks } from '../SocialLinks/index.js';

export interface FooterLink {
  label: ReactNode;
  /** Defaults to "#". */
  href?: string;
}

export interface FooterColumn {
  /** Column heading; also the aria-label of the column's nav landmark. */
  title: string;
  links: FooterLink[];
}

export interface FooterProps extends Pick<BaseProps, 'className'> {
  brand: ReactNode;
  tagline?: ReactNode;
  columns?: FooterColumn[];
  /** The closing line, such as the copyright. */
  note?: ReactNode;
  social?: SocialItem[];
}

/** Site footer: brand, link columns, closing note and social links. */
export function Footer({ brand, tagline, columns = [], note, social, className }: FooterProps) {
  return (
    <footer className={cx('ws-footer', className)}>
      <div className="ws-footer-top">
        <div className="ws-footer-brand">
          <div className="heading">{brand}</div>
          {tagline != null && <p className="body">{tagline}</p>}
        </div>
        {columns.map((col, i) => (
          <nav key={i} className="ws-footer-col" aria-label={col.title}>
            <div className="ws-footer-coltitle overline">{col.title}</div>
            <ul>
              {(col.links || []).map((link, j) => (
                <li key={j}>
                  <a href={link.href || '#'} className="body">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="ws-footer-bottom">
        <span className="mono-sm">{note}</span>
        {social && social.length > 0 && <SocialLinks items={social} />}
      </div>
    </footer>
  );
}
