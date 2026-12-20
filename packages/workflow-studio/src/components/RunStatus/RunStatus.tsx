import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface RunStatusProps extends Pick<BaseProps, 'className'> {
  /** Steps finished. Clamped to `total`. */
  done: number;
  total: number;
  /** The status word: Ready, Running, Paused, Finished. */
  label: ReactNode;
  /** Secondary line in mono, e.g. elapsed time. */
  sub?: ReactNode;
}

const RADIUS = 17;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** A progress ring with a "done/total" count and a status label. */
export function RunStatus({ done: doneProp, total: totalProp, label, sub, className }: RunStatusProps) {
  const total = totalProp || 0;
  const done = Math.min(doneProp || 0, total);
  const frac = total ? done / total : 0;
  return (
    <div className={cx('ws-status', className)}>
      <div className="ws-status-ring">
        <svg width={40} height={40} viewBox="0 0 40 40" aria-hidden="true">
          <circle className="ws-status-track" cx={20} cy={20} r={RADIUS} strokeWidth={3} />
          <circle
            className={cx('ws-status-arc', frac >= 1 && 'is-done')}
            cx={20}
            cy={20}
            r={RADIUS}
            strokeWidth={3}
            strokeDasharray={`${CIRCUMFERENCE * frac} ${CIRCUMFERENCE}`}
          />
        </svg>
        <span className="ws-status-count">{`${done}/${total}`}</span>
      </div>
      <div className="ws-status-text">
        <div className="label">{label}</div>
        {sub != null && <div className="ws-status-sub mono">{sub}</div>}
      </div>
    </div>
  );
}
