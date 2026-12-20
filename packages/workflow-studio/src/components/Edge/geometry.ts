export type Point = readonly [number, number];
export type EdgeAxis = 'x' | 'y' | 'yx' | 'xy';

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export interface EdgeCurve {
  /** First and second bezier control points. */
  c1: Point;
  c2: Point;
  /** Unit direction the arrowhead points in. */
  dir: Point;
}

/** Control points and arrow direction for a connection between two points. */
export function edgeCurve(from: Point, to: Point, axis: EdgeAxis = 'x'): EdgeCurve {
  const [x1, y1] = from;
  const [x2, y2] = to;
  if (axis === 'y') {
    const my = (y1 + y2) / 2;
    return { c1: [x1, my], c2: [x2, my], dir: [0, y2 >= y1 ? 1 : -1] };
  }
  if (axis === 'yx') {
    return { c1: [x1, lerp(y1, y2, 0.85)], c2: [lerp(x1, x2, 0.4), y2], dir: [x2 >= x1 ? 1 : -1, 0] };
  }
  if (axis === 'xy') {
    return { c1: [lerp(x1, x2, 0.85), y1], c2: [x2, lerp(y1, y2, 0.4)], dir: [0, y2 >= y1 ? 1 : -1] };
  }
  const mx = (x1 + x2) / 2;
  return { c1: [mx, y1], c2: [mx, y2], dir: [x2 >= x1 ? 1 : -1, 0] };
}

/** Point on the cubic bezier from `from` to `to` at t (0 to 1). */
export function bezierAt(from: Point, c1: Point, c2: Point, to: Point, t: number): Point {
  const u = 1 - t;
  return [
    u * u * u * from[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * to[0],
    u * u * u * from[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * to[1],
  ];
}

/** Arrowhead triangle (SVG `points`) with its tip at `to`, and the base centre where the line ends. */
export function arrowHead(to: Point, dir: Point, length = 7, halfWidth = 4): { points: string; base: Point } {
  const [tipX, tipY] = to;
  const bx = tipX - dir[0] * length;
  const by = tipY - dir[1] * length;
  const points = `${tipX},${tipY} ${bx - dir[1] * halfWidth},${by - dir[0] * halfWidth} ${bx + dir[1] * halfWidth},${by + dir[0] * halfWidth}`;
  return { points, base: [bx, by] };
}
