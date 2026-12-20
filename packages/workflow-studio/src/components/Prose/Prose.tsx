import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface ProseProps extends BaseProps {
  /**
   * Plain elements: h1, h2, h3, p, ul, ol, a, blockquote, code, pre, hr, table,
   * img.ws-inline, Figure, SocialBox. Typically Markdown-rendered HTML.
   */
  children?: ReactNode;
}

/** Typographic wrapper that styles raw HTML elements for long-form reading. */
export function Prose({ children, className, style }: ProseProps) {
  return (
    <div className={cx('ws-prose', className)} style={style}>
      {children}
    </div>
  );
}
