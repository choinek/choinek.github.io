import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { RunStep } from './RunStep.js';

const norm = (html: string) => html.replace(/ focusable="false"/g, '');

describe('RunStep parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [];
  for (const state of ['pending', 'running', 'done', undefined]) {
    for (const kind of ['execute', 'request', undefined]) {
      cases.push([`${state} ${kind}`, { index: 3, state, kind, children: 'Call API' }]);
    }
  }
  cases.push(['no children', { index: 1 }]);
  cases.push(['index 0', { index: 0, children: 'x' }]);
  cases.push(['className', { index: 1, className: 'c', children: 'x' }]);
  it.each(cases)('%s', (_n, props) => {
    expect(norm(render(<RunStep {...(props as any)} />))).toBe(norm(renderLegacy('RunStep', props)));
  });
});

describe('RunStep behaviour', () => {
  it('marks only the running step as current', () => {
    expect(render(<RunStep index={1} state="running" />)).toContain('aria-current="step"');
    expect(render(<RunStep index={1} state="done" />)).not.toContain('aria-current');
    expect(render(<RunStep index={1} />)).not.toContain('aria-current');
  });
  it('picks the icon by kind and hides it', () => {
    const html = render(<RunStep index={1} kind="request" />);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('request');
  });
});
