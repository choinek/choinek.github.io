import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { Monogram } from './Monogram.js';

describe('Monogram', () => {
  test('is decorative beside the name', () => {
    const m = dom(<Monogram />).querySelector('.sg-monogram')!;
    expect(m.textContent).toBe('AC');
    expect(m.getAttribute('aria-hidden')).toBe('true');
    expect(m.hasAttribute('data-a11y-decorative')).toBe(true);
  });
  test('is an image with a name when it stands alone', () => {
    const m = dom(<Monogram label="Adrian Chojnicki" />).querySelector('.sg-monogram')!;
    expect(m.getAttribute('role')).toBe('img');
    expect(m.getAttribute('aria-label')).toBe('Adrian Chojnicki');
    expect(m.hasAttribute('aria-hidden')).toBe(false);
  });
});
