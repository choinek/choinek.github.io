import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { WorkflowNode } from './WorkflowNode.js';

const norm = (html: string) => html.replace(/ focusable="false"/g, '');

describe('WorkflowNode parity', () => {
  const states = ['idle', 'running', 'done', undefined] as const;
  const cases: Array<[string, Record<string, unknown>]> = [];
  for (const state of states) {
    cases.push([`minimal ${state}`, { title: 'T', state }]);
    cases.push([`full ${state}`, { icon: 'zap', title: 'T', kind: 'Trigger', detail: 'GET /x', state, selected: true, className: 'c', style: { left: 10 } }]);
  }
  cases.push(['running progress 0.25', { title: 'T', state: 'running', progress: 0.25 }]);
  cases.push(['running progress 0', { title: 'T', state: 'running', progress: 0 }]);
  cases.push(['running progress undefined', { title: 'T', state: 'running' }]);
  cases.push(['idle ignores progress', { title: 'T', progress: 0.9 }]);
  cases.push(['done ignores progress', { title: 'T', state: 'done', progress: 0.1 }]);
  cases.push(['selected', { title: 'T', selected: true }]);
  cases.push(['detail only', { title: 'T', detail: 'x' }]);
  cases.push(['kind only', { title: 'T', kind: 'k' }]);
  it.each(cases)('%s', (_n, props) => {
    expect(norm(render(<WorkflowNode {...(props as any)} />))).toBe(norm(renderLegacy('WorkflowNode', props)));
  });
  it('custom icon node', () => {
    const icon = <i data-x />;
    expect(render(<WorkflowNode title="T" icon={icon} />)).toBe(renderLegacy('WorkflowNode', { title: 'T', icon }));
  });
});

describe('WorkflowNode behaviour', () => {
  it('shows an accessible Done check only when done', () => {
    expect(render(<WorkflowNode title="T" state="done" />)).toContain('role="img" aria-label="Done"');
    expect(render(<WorkflowNode title="T" state="running" />)).not.toContain('aria-label="Done"');
  });
  it('defaults running progress to 60%', () => {
    expect(render(<WorkflowNode title="T" state="running" />)).toContain('width:60%');
  });
  it('fills the bar when done and empties it when idle', () => {
    expect(render(<WorkflowNode title="T" state="done" />)).toContain('width:100%');
    expect(render(<WorkflowNode title="T" />)).toContain('width:0%');
  });
});
