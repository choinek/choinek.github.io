import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx.js';

export interface ProseProps extends HTMLAttributes<HTMLElement> {
  /** Element to render. Defaults to `div`. */
  as?: 'div' | 'section' | 'article';
  /** Rendered Markdown HTML (raw elements) or React nodes. */
  children?: ReactNode;
  /** Raw HTML string from the Markdown renderer. Use instead of children. */
  html?: string;
}

/** `.sg-prose`: styles everything Markdown produces. Max 68 characters wide, Inter 17px. */
export function Prose({ as: Tag = 'div', className, html, children, ...rest }: ProseProps) {
  if (html !== undefined) {
    return <Tag {...rest} className={cx('sg-prose', className)} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <Tag {...rest} className={cx('sg-prose', className)}>
      {children}
    </Tag>
  );
}

export interface LedeProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

/** Opening paragraph (`p.lede`, 20px). Use inside `.sg-prose` or a hero. */
export function Lede({ className, children, ...rest }: LedeProps) {
  return (
    <p {...rest} className={cx('lede', className)}>
      {children}
    </p>
  );
}
