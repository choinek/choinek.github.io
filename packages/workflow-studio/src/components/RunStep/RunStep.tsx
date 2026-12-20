import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/Icon.js';

export type RunStepKind = 'execute' | 'request';
export type RunStepState = 'pending' | 'running' | 'done';

export interface RunStepProps extends Pick<BaseProps, 'className'> {
  /** The step number shown in the badge. */
  index: number;
  /** Default execute. */
  kind?: RunStepKind;
  /** Default pending. A running step gets aria-current="step". */
  state?: RunStepState;
  /** The step's description. */
  children?: ReactNode;
}

/** One line of the run log. */
export function RunStep({ index, kind = 'execute', state = 'pending', children, className }: RunStepProps) {
  return (
    <div className={cx('ws-step', `is-${state}`, className)} aria-current={state === 'running' ? 'step' : undefined}>
      <span className="ws-step-num">{index}</span>
      <div className="ws-step-body">
        <div className="ws-step-verb mono">
          <Icon name={kind === 'request' ? 'arrow-right' : 'circle-dot'} size={14} />
          {kind}
        </div>
        <div className="ws-step-title mono">{children}</div>
      </div>
    </div>
  );
}
