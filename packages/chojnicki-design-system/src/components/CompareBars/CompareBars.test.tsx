import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { CompareBars } from './CompareBars.js';

const rows = [
  { name: 'a', value: '2 s', amount: 2 },
  { name: 'b', value: '4 s', amount: 4 },
];

describe('CompareBars', () => {
  test('names and values are text, bars are hidden from assistive tech and scaled to the largest', () => {
    const d = dom(<CompareBars charts={[{ title: 'Time', rows }]} />);
    expect(d.querySelector('figure > figcaption')!.textContent).toBe('Time');
    expect([...d.querySelectorAll('dt')].map((e) => e.textContent)).toEqual(['a', 'b']);
    expect([...d.querySelectorAll('dd')].map((e) => e.textContent)).toEqual(['2 s', '4 s']);
    expect([...d.querySelectorAll('.sg-compare-track[aria-hidden="true"] > span')].map((e) => e.getAttribute('style'))).toEqual(['width:50%', 'width:100%']);
  });

  test('max sets the full length', () => {
    const d = dom(<CompareBars charts={[{ title: 'Score', rows, max: 100 }]} />);
    expect(d.querySelector('.sg-compare-track > span')!.getAttribute('style')).toBe('width:2%');
  });
});
