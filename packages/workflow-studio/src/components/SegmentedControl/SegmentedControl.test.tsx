import { describe, expect, it, vi } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
import { SegmentedControl } from './SegmentedControl.js';

const norm = (html: string) => html.replace(/ focusable="false"/g, '');
const options = [
  { value: 'a', label: 'Alpha', icon: 'play' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gamma', icon: 'pause' },
];

describe('SegmentedControl parity', () => {
  const cases: Array<[string, Record<string, unknown>]> = [
    ['neutral default', { options, value: 'a' }],
    ['primary', { options, value: 'b', tone: 'primary' }],
    ['neutral explicit', { options, value: 'c', tone: 'neutral' }],
    ['mono', { options, value: 'a', mono: true }],
    ['mono primary with label and class', { options, value: 'a', mono: true, tone: 'primary', 'aria-label': 'Speed', className: 'x' }],
    ['no selection match', { options, value: 'zzz' }],
    ['empty options', { options: [], value: '' }],
  ];
  it.each(cases)('%s', (_n, props) => {
    expect(norm(render(<SegmentedControl {...(props as any)} />))).toBe(norm(renderLegacy('SegmentedControl', props)));
  });
});

describe('SegmentedControl behaviour', () => {
  it('sets aria-pressed on exactly the selected option', () => {
    const html = render(<SegmentedControl options={options} value="b" />);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html.match(/aria-pressed="false"/g)).toHaveLength(2);
  });
  it('is a labelled group', () => {
    const html = render(<SegmentedControl options={options} value="a" aria-label="Mode" />);
    expect(html).toContain('role="group"');
    expect(html).toContain('aria-label="Mode"');
  });
  it('uses the mono class on items only when mono', () => {
    expect(render(<SegmentedControl options={options} value="a" mono />)).toContain('ws-seg-item mono');
    expect(render(<SegmentedControl options={options} value="a" />)).toContain('ws-seg-item label');
  });
});
