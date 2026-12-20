import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../lib/cx.js';

export interface WordmarkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> {
  /** The name set in the wordmark, e.g. "Adrian Chojnicki". */
  name: string;
  /** Where the wordmark links to. Defaults to the site root. */
  href?: string;
}

/** The wordmark: a small gold square (decorative) and the name, linking home. */
export function Wordmark({ name, href = '/', className, ...rest }: WordmarkProps) {
  return (
    <a {...rest} className={cx('sg-wordmark', className)} href={href}>
      <i aria-hidden="true"></i>
      {name}
    </a>
  );
}
