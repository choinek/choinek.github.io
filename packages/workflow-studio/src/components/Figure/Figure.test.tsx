import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { Figure } from './Figure.js';

describe('Figure', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['placeholder default', {}],
    ['placeholder label and alt', { placeholder: 'Diagram', alt: 'A diagram' }],
    ['src with alt', { src: '/a.png', alt: 'Alt' }],
    ['src without alt', { src: '/a.png' }],
    ['src with caption and ratio', { src: '/a.png', alt: 'Alt', caption: 'Cap', ratio: '4 / 3' }],
    ['children', { children: <video src="/v.mp4" /> }],
    ['src wins over children', { src: '/a.png', children: <b>x</b> }],
    ['className and style', { className: 'x', style: { margin: 1 }, caption: 'c' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<Figure {...(props as any)} />))).toBe(renderLegacy('Figure', props));
  });

  it('gives images alt text and the placeholder an accessible name', () => {
    expect(render(<Figure src="/a.png" alt="Alt" />)).toContain('alt="Alt"');
    expect(render(<Figure src="/a.png" />)).toContain('alt=""');
    expect(render(<Figure />)).toContain('role="img" aria-label="Image placeholder"');
    expect(render(<Figure alt="Named" />)).toContain('aria-label="Named"');
  });
});
