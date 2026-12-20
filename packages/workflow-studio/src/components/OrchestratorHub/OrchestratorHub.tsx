import { cx } from '../../lib/cx.js';
import type { BaseProps, IconName } from '../../lib/types.js';
import { Icon } from '../Icon/Icon.js';
import type { NodeState } from '../WorkflowNode/WorkflowNode.js';
import { sector } from './geometry.js';

export interface HubSegment {
  icon: IconName;
  /** Default idle. */
  state?: NodeState;
}

export interface OrchestratorHubProps extends BaseProps {
  /** One per connected step, clockwise from the top. */
  segments: HubSegment[];
  /** Steps finished. Clamped to `total`. */
  done: number;
  total: number;
  /** Default "Orchestrator". */
  label?: string;
  /** Glyph on the logo disc. Default orbit. */
  icon?: IconName;
  /** Rendered width and height in px. Default 220. */
  size?: number;
}

const C = 110;

/** The orchestrator at the centre of a workflow: a ring of step segments around a core. */
export function OrchestratorHub({
  segments,
  done: doneProp,
  total: totalProp,
  label,
  icon,
  size = 220,
  className,
  style,
}: OrchestratorHubProps) {
  const segs = segments ?? [];
  const n = segs.length || 1;
  const step = 360 / n;
  const total = totalProp || 0;
  const done = Math.min(doneProp || 0, total);
  const pct = total ? (100 * done) / total : 0;
  const name = label || 'Orchestrator';
  return (
    <svg
      className={cx('ws-hub', done > 0 && 'is-live', className)}
      style={style}
      width={size || 220}
      height={size || 220}
      viewBox="0 0 220 220"
      role="img"
      aria-label={`${name}, ${done} of ${total} steps`}
    >
      <circle className="ws-hub-dots" cx={C} cy={C} r={99} />
      {segs.map((s, i) => {
        const a0 = -90 + i * step + 1.5;
        const a1 = -90 + (i + 1) * step - 1.5;
        const am = (((a0 + a1) / 2) * Math.PI) / 180;
        return (
          <g key={i} className={`ws-hub-seg is-${s.state || 'idle'}`}>
            <path d={sector(C, 62, 94, a0, a1)} />
            <Icon name={s.icon} size={14} x={C + 78 * Math.cos(am) - 7} y={C + 78 * Math.sin(am) - 7} />
          </g>
        );
      })}
      {pct > 0 && (
        <circle
          className="ws-hub-arc"
          cx={C}
          cy={C}
          r={104}
          pathLength={100}
          strokeDasharray={`${pct} 100`}
          transform={`rotate(-90 ${C} ${C})`}
        />
      )}
      <circle className="ws-hub-core" cx={C} cy={C} r={58} />
      <circle className="ws-hub-logo" cx={C} cy={94} r={14} />
      <g className="ws-hub-logo-ico">
        <Icon name={icon || 'orbit'} size={16} x={C - 8} y={86} />
      </g>
      <text className="ws-hub-label" x={C} y={126}>
        {name}
      </text>
      <text className="ws-hub-count" x={C} y={141}>
        {`${done}/${total} steps`}
      </text>
    </svg>
  );
}
