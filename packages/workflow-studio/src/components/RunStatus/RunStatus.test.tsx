import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { RunStatus } from './RunStatus.js';

describe('RunStatus parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['partial', { done: 2, total: 5, label: 'Running' }],
    ['with sub', { done: 2, total: 5, label: 'Running', sub: '00:12' }],
    ['complete', { done: 5, total: 5, label: 'Finished' }],
    ['done > total', { done: 9, total: 5, label: 'Finished' }],
    ['total 0', { done: 0, total: 0, label: 'Ready' }],
    ['total 0 with done', { done: 3, total: 0, label: 'Ready' }],
    ['zero done', { done: 0, total: 4, label: 'Ready', className: 'x' }],
    ['undefined numbers', { label: 'Ready' }],
    ['sub 0', { done: 1, total: 2, label: 'L', sub: 0 }],
    ['sub empty string', { done: 1, total: 2, label: 'L', sub: '' }],
    ['fraction', { done: 1, total: 3, label: 'L' }],
  ];
  it.each(cases)('%s', (_n, props) => {
    expect(render(<RunStatus {...(props as any)} />)).toBe(renderLegacy('RunStatus', props));
  });
});

describe('RunStatus behaviour', () => {
  it('hides the ring from assistive tech and shows the count as text', () => {
    const html = render(<RunStatus done={2} total={5} label="Running" />);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('>2/5<');
  });
  it('clamps done to total and marks the arc done', () => {
    const html = render(<RunStatus done={9} total={5} label="x" />);
    expect(html).toContain('>5/5<');
    expect(html).toContain('ws-status-arc is-done');
  });
  it('omits the sub line when sub is undefined', () => {
    expect(render(<RunStatus done={0} total={1} label="x" />)).not.toContain('ws-status-sub');
  });
});
