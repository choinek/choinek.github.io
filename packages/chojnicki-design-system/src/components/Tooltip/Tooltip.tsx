import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface TooltipProps extends BaseProps {
  /** Id of the tooltip text; the trigger points at it with aria-describedby. Must be unique on the page. */
  id: string;
  /** The explanation: one or two sentences of plain text. No links or buttons. */
  tip: string;
  /** The term the reader sees (for example "quantization"). */
  children: ReactNode;
}

/**
 * A short plain-text explanation of a term. Shown on hover and keyboard focus (CSS only);
 * behaviors/tooltip adds Escape to dismiss (WCAG 1.4.13). Without JavaScript it still shows on hover and focus.
 */
export function Tooltip({ id, tip, className, style, children }: TooltipProps) {
  return (
    <span className={cx('sg-tip', className)} style={style}>
      <button className="sg-tip-trigger" type="button" aria-describedby={id}>
        {children}
      </button>
      <span role="tooltip" id={id}>
        {tip}
      </span>
    </span>
  );
}
