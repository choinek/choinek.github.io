import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps, IconProp } from '../../lib/types.js';
import { Icon, renderIcon } from '../Icon/Icon.js';

export type NodeState = 'idle' | 'running' | 'done';

export interface WorkflowNodeProps extends BaseProps {
  icon?: IconProp;
  title: ReactNode;
  /** The element kind, shown in capitals. */
  kind?: ReactNode;
  /** Literal config: endpoint, query, condition. */
  detail?: ReactNode;
  /** Default idle. */
  state?: NodeState;
  /** 0 to 1, shown while running. Default 0.6. */
  progress?: number;
  selected?: boolean;
}

/** A step on the canvas. */
export function WorkflowNode({
  icon,
  title,
  kind,
  detail,
  state = 'idle',
  progress,
  selected,
  className,
  style,
}: WorkflowNodeProps) {
  const fill = state === 'done' ? 1 : state === 'running' ? (progress ?? 0.6) : 0;
  return (
    <div className={cx('ws-node', `is-${state}`, selected && 'is-selected', className)} style={style}>
      <div className="ws-node-head">
        <span className="ws-node-tile">{renderIcon(icon, 16)}</span>
        <span className="ws-node-names">
          <span className="node-title">{title}</span>
          {kind != null && <span className="ws-node-kind overline">{kind}</span>}
        </span>
        {state === 'done' && (
          <span className="ws-node-check" role="img" aria-label="Done">
            <Icon name="check" size={12} strokeWidth={3} />
          </span>
        )}
      </div>
      {detail != null && <div className="ws-node-chip mono-sm">{detail}</div>}
      <div className="ws-node-bar">
        <i style={{ width: `${fill * 100}%` }} />
      </div>
    </div>
  );
}
