import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { Button } from './Button.js';

// Icon adds focusable="false" (deliberate improvement); ignore it for parity.
const norm = (html: string) => html.replace(/ focusable="false"/g, '');

describe('Button parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['default', { children: 'Run' }],
    ['primary', { variant: 'primary', children: 'Run' }],
    ['secondary', { variant: 'secondary', children: 'Run' }],
    ['ghost', { variant: 'ghost', children: 'Run' }],
    ['icon name + label', { icon: 'play', children: 'Run' }],
    ['icon only', { icon: 'play', 'aria-label': 'Play' }],
    ['custom icon node', { icon: 'custom-node', children: 'x' }],
    ['no children no icon', {}],
    ['disabled', { disabled: true, children: 'Run' }],
    ['className and type override', { className: 'extra', type: 'submit', children: 'Go' }],
    ['rest attributes', { id: 'b', title: 'T', 'data-x': '1', 'aria-pressed': true, children: 'A' }],
    ['number child 0', { children: 0 }],
  ];
  it.each(cases)('%s', (_n, props) => {
    const { icon, ...rest } = props;
    const el = icon === 'custom-node' ? <svg data-custom /> : icon;
    const legacyProps = { ...props, icon: el };
    expect(norm(render(<Button {...(rest as object)} icon={el as never} />))).toBe(
      norm(renderLegacy('Button', legacyProps)),
    );
  });
});

describe('Button behaviour', () => {
  it('defaults to type=button and secondary', () => {
    const html = render(<Button>Go</Button>);
    expect(html).toContain('type="button"');
    expect(html).toContain('ws-btn-secondary');
  });
  it('marks icon-only buttons', () => {
    expect(render(<Button icon="plus" aria-label="Add" />)).toContain('ws-btn-icon');
    expect(render(<Button>Add</Button>)).not.toContain('ws-btn-icon');
  });
  it('forwards aria and disabled attributes', () => {
    const html = render(<Button aria-pressed disabled aria-label="L">x</Button>);
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain('aria-label="L"');
    expect(html).toContain('disabled');
  });
  it('hides the icon from assistive tech', () => {
    expect(render(<Button icon="plus">Add</Button>)).toContain('aria-hidden="true"');
  });
});
