import { useId, type ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { arrowHead, bezierAt, edgeCurve, type EdgeAxis, type Point } from './geometry.js';

export type EdgeState = 'idle' | 'active' | 'done' | 'selected' | 'rework';
export type { EdgeAxis };

export interface EdgeProps extends BaseProps {
  /** Source point, in the canvas's pixels. */
  from: [number, number];
  /** Target point; the arrowhead lands here. */
  to: [number, number];
  /** Default idle. */
  state?: EdgeState;
  /** A pill riding the line. */
  label?: ReactNode;
  /** Where the pill sits along the line, 0 to 1. Default 0.5. */
  labelAt?: number;
  /** How the line bends. Default x. */
  axis?: EdgeAxis;
  /** Packet position while active, 0 to 1. Default 0.82. */
  progress?: number;
  /** Size of the drawing area. Defaults to the points plus 16px. */
  width?: number;
  height?: number;
}

/** A connection between two points on the canvas. Position it at the canvas origin. */
export function Edge({
  from,
  to,
  state = 'idle',
  label,
  labelAt,
  axis = 'x',
  progress,
  width,
  height,
  className,
  style,
}: EdgeProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [x1, y1] = from;
  const [x2, y2] = to;
  const { c1, c2, dir } = edgeCurve(from, to, axis);
  const { points, base } = arrowHead(to, dir);
  const d = `M${x1} ${y1} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${base[0]} ${base[1]}`;
  const at = (t: number): Point => bezierAt(from, c1, c2, to, t);
  const packet = state === 'active' ? at(progress ?? 0.82) : null;
  const mid = at(labelAt ?? 0.5);
  const w = width || Math.max(x1, x2) + 16;
  const h = height || Math.max(y1, y2) + 16;
  return (
    <span className={cx('ws-edge', `is-${state}`, className)} style={{ width: w, height: h, ...style }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
            <stop offset={0} className="ws-edge-a" />
            <stop offset={1} className="ws-edge-b" />
          </linearGradient>
        </defs>
        <path d={d} stroke={`url(#${id})`} />
        <polygon className="ws-edge-head" points={points} />
        {packet && <circle className="ws-edge-packet" cx={packet[0]} cy={packet[1]} r={5} />}
      </svg>
      {label != null && (
        <span className="ws-edge-pill mono-sm" style={{ left: mid[0], top: mid[1] }}>
          {label}
        </span>
      )}
    </span>
  );
}
