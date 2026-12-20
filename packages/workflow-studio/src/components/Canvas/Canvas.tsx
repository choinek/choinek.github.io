import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface CanvasProps extends BaseProps {
  /** Nodes and edges, positioned absolutely inside. */
  children?: ReactNode;
}

/** The dotted workspace that nodes and edges sit on. */
export function Canvas({ children, className, style }: CanvasProps) {
  return (
    <div className={cx('ws-canvas', className)} style={style}>
      {children}
    </div>
  );
}
