import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { ElementCard } from './ElementCard.js';

const norm = (html: string) => html.replace(/ focusable="false"/g, '');

describe('ElementCard parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['title only', { title: 'HTTP' }],
    ['icon and title', { icon: 'zap', title: 'Trigger' }],
    ['with description', { icon: 'database', title: 'Query', description: 'Run SQL' }],
    ['custom icon node', { icon: 'node', title: 'X' }],
    ['className', { title: 'X', className: 'extra' }],
    ['rest attributes', { title: 'X', id: 'e', draggable: true, 'aria-label': 'Add X', disabled: true }],
    ['type override', { title: 'X', type: 'submit' }],
    ['empty description', { title: 'X', description: '' }],
  ];
  it.each(cases)('%s', (_n, props) => {
    const p = props.icon === 'node' ? { ...props, icon: <b>i</b> } : props;
    expect(norm(render(<ElementCard {...(p as any)} />))).toBe(norm(renderLegacy('ElementCard', p)));
  });
});

describe('ElementCard behaviour', () => {
  it('is a button with type=button by default', () => {
    expect(render(<ElementCard title="X" />)).toMatch(/^<button type="button"/);
  });
  it('omits the description span when absent', () => {
    expect(render(<ElementCard title="X" />)).not.toContain('ws-el-desc');
  });
  it('forwards aria attributes', () => {
    expect(render(<ElementCard title="X" aria-pressed />)).toContain('aria-pressed="true"');
  });
});
