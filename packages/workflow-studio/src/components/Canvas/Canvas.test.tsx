import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { Canvas } from './Canvas.js';

describe('Canvas parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['empty', {}],
    ['children', { children: 'hello' }],
    ['class and style', { className: 'c', style: { width: 400, height: 300 }, children: 'x' }],
  ];
  it.each(cases)('%s', (_n, props) => {
    expect(render(<Canvas {...props} />)).toBe(renderLegacy('Canvas', props));
  });
  it('renders nested elements', () => {
    const kids = <b>x</b>;
    expect(render(<Canvas>{kids}</Canvas>)).toBe(renderLegacy('Canvas', { children: kids }));
  });
});
