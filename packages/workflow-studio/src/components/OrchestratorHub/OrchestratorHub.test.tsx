import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { OrchestratorHub } from './OrchestratorHub.js';
import { sector } from './geometry.js';

const norm = (html: string) => html.replace(/ focusable="false"/g, '');
const segments = [
  { icon: 'bot', state: 'done' },
  { icon: 'plug', state: 'running' },
  { icon: 'database' },
  { icon: 'terminal', state: 'idle' },
];

describe('OrchestratorHub parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['defaults', { segments, done: 0, total: 4 }],
    ['in progress', { segments, done: 2, total: 4 }],
    ['complete', { segments, done: 4, total: 4 }],
    ['done > total', { segments, done: 9, total: 4 }],
    ['total 0', { segments, done: 0, total: 0 }],
    ['total 0 with done', { segments, done: 2, total: 0 }],
    ['custom label icon size', { segments, done: 1, total: 4, label: 'Maestro', icon: 'bell-ring', size: 300 }],
    ['class and style', { segments, done: 1, total: 4, className: 'x', style: { margin: 4 } }],
    ['single segment', { segments: [{ icon: 'zap' }], done: 0, total: 1 }],
    ['no segments', { segments: [], done: 0, total: 0 }],
    ['undefined numbers', { segments }],
    ['many segments', { segments: Array.from({ length: 7 }, (_, i) => ({ icon: 'zap', state: i % 3 === 0 ? 'done' : 'idle' })), done: 3, total: 7 }],
    ['fractional pct', { segments, done: 1, total: 3 }],
  ];
  it.each(cases)('%s', (_n, props) => {
    expect(norm(render(<OrchestratorHub {...(props as any)} />))).toBe(norm(renderLegacy('OrchestratorHub', props)));
  });
});

describe('OrchestratorHub behaviour', () => {
  it('is an image labelled with progress', () => {
    const html = render(<OrchestratorHub segments={segments as never} done={2} total={4} label="Maestro" />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Maestro, 2 of 4 steps"');
  });
  it('defaults the label to Orchestrator', () => {
    expect(render(<OrchestratorHub segments={[]} done={0} total={0} />)).toContain('aria-label="Orchestrator, 0 of 0 steps"');
  });
  it('is live only once something is done', () => {
    expect(render(<OrchestratorHub segments={[]} done={1} total={2} />)).toContain('ws-hub is-live');
    expect(render(<OrchestratorHub segments={[]} done={0} total={2} />)).not.toContain('is-live');
  });
  it('draws the arc only with progress', () => {
    expect(render(<OrchestratorHub segments={[]} done={0} total={2} />)).not.toContain('ws-hub-arc');
  });
});

describe('sector', () => {
  it('builds a closed annular path', () => {
    expect(sector(110, 62, 94, -90, 0)).toBe(
      'M110.00 16.00 A94 94 0 0 1 204.00 110.00 L172.00 110.00 A62 62 0 0 0 110.00 48.00 Z',
    );
  });
});
