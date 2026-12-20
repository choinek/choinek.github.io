import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { Edge, type EdgeAxis, type EdgeState } from './Edge.js';
import { arrowHead, bezierAt, edgeCurve, lerp } from './geometry.js';

describe('Edge parity', () => {
  const states: EdgeState[] = ['idle', 'active', 'done', 'selected', 'rework'];
  const axes: EdgeAxis[] = ['x', 'y', 'yx', 'xy'];
  const cases: Array<[string, Record<string, unknown>]> = [];
  for (const state of states) for (const axis of axes) {
    cases.push([`${state} ${axis}`, { from: [10, 20], to: [200, 120], state, axis }]);
    cases.push([`${state} ${axis} reversed`, { from: [200, 120], to: [10, 20], state, axis, label: 'yes', labelAt: 0.3, progress: 0.4 }]);
  }
  cases.push(['defaults', { from: [0, 0], to: [100, 0] }]);
  cases.push(['explicit size', { from: [0, 0], to: [100, 50], width: 300, height: 200, className: 'c', style: { top: 5 } }]);
  cases.push(['active progress 0', { from: [0, 0], to: [100, 50], state: 'active', progress: 0 }]);
  cases.push(['label 0', { from: [0, 0], to: [100, 50], label: 0 }]);
  cases.push(['labelAt 0', { from: [0, 0], to: [100, 50], label: 'a', labelAt: 0 }]);
  cases.push(['equal points', { from: [5, 5], to: [5, 5], axis: 'y' }]);
  cases.push(['fractional', { from: [1.5, 2.25], to: [99.123, 77.7], axis: 'xy', state: 'active' }]);
  it.each(cases)('%s', (_n, props) => {
    expect(render(<Edge {...(props as any)} />)).toBe(renderLegacy('Edge', props));
  });
});

describe('Edge behaviour', () => {
  it('is decorative', () => {
    expect(render(<Edge from={[0, 0]} to={[10, 10]} />)).toContain('aria-hidden="true"');
  });
  it('draws the packet only while active', () => {
    expect(render(<Edge from={[0, 0]} to={[10, 10]} state="active" />)).toContain('ws-edge-packet');
    expect(render(<Edge from={[0, 0]} to={[10, 10]} state="done" />)).not.toContain('ws-edge-packet');
  });
  it('references its own gradient id', () => {
    const html = render(<Edge from={[0, 0]} to={[10, 10]} />);
    const id = /linearGradient id="([^"]+)"/.exec(html)?.[1];
    expect(id).toMatch(/^[a-zA-Z0-9]+$/);
    expect(html).toContain(`url(#${id})`);
  });
});

describe('Edge geometry', () => {
  it('lerp', () => {
    expect(lerp(0, 10, 0.25)).toBe(2.5);
  });
  it('edgeCurve x bends at the horizontal midpoint', () => {
    expect(edgeCurve([0, 0], [100, 40])).toEqual({ c1: [50, 0], c2: [50, 40], dir: [1, 0] });
    expect(edgeCurve([100, 0], [0, 40]).dir).toEqual([-1, 0]);
  });
  it('edgeCurve y bends at the vertical midpoint', () => {
    expect(edgeCurve([0, 0], [40, 100], 'y')).toEqual({ c1: [0, 50], c2: [40, 50], dir: [0, 1] });
    expect(edgeCurve([0, 100], [40, 0], 'y').dir).toEqual([0, -1]);
  });
  it('edgeCurve yx leaves vertically and arrives horizontally', () => {
    const c = edgeCurve([0, 0], [100, 100], 'yx');
    expect(c.c1[0]).toBe(0);
    expect(c.c2[1]).toBe(100);
    expect(c.dir).toEqual([1, 0]);
  });
  it('edgeCurve xy leaves horizontally and arrives vertically', () => {
    const c = edgeCurve([0, 0], [100, 100], 'xy');
    expect(c.c1[1]).toBe(0);
    expect(c.c2[0]).toBe(100);
    expect(c.dir).toEqual([0, 1]);
  });
  it('bezierAt hits the endpoints and midpoint of a straight line', () => {
    const { c1, c2 } = edgeCurve([0, 0], [100, 0]);
    expect(bezierAt([0, 0], c1, c2, [100, 0], 0)).toEqual([0, 0]);
    expect(bezierAt([0, 0], c1, c2, [100, 0], 1)).toEqual([100, 0]);
    expect(bezierAt([0, 0], c1, c2, [100, 0], 0.5)[0]).toBeCloseTo(50);
  });
  it('arrowHead tips at the target and the line stops 7px short', () => {
    const { points, base } = arrowHead([100, 50], [1, 0]);
    expect(points).toBe('100,50 93,46 93,54');
    expect(base).toEqual([93, 50]);
  });
});
