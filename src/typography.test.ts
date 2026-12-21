import { describe, expect, it } from 'vitest';
import { tie } from './typography';

describe('tie', () => {
  it('ties one-letter Polish words, also in a row, after brackets and across line breaks', () => {
    expect(tie('I w domu (z kotem) a\ni tak', 'pl')).toBe('I\u00a0w\u00a0domu (z\u00a0kotem) a\u00a0i\u00a0tak');
  });
  it('leaves longer words and word endings alone', () => {
    expect(tie('do domu, na kawa dla mnie', 'pl')).toBe('do domu, na kawa dla mnie');
    expect(tie('środa o ósmej', 'pl')).toBe('środa o\u00a0ósmej');
  });
  it('does nothing in English', () => {
    expect(tie('a cat and i', 'en')).toBe('a cat and i');
  });
});
