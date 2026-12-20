import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Intro } from './Intro.js';

const image = { src: '/me.webp', alt: 'Adrian Chojnicki laughing', width: 960, height: 960, srcSet: '/me-336.webp 336w, /me-672.webp 672w', sizes: '336px' };
const d = dom(<Intro statement="I'm Adrian Chojnicki and I like to create." image={image} />);

describe('Intro', () => {
  it('is the portrait, then one paragraph and nothing else', () => {
    const el = d.querySelector('.sg-intro')!;
    expect(Array.from(el.children).map((c) => c.tagName)).toEqual(['FIGURE', 'P']);
    expect(el.querySelector('p')!.textContent).toBe("I'm Adrian Chojnicki and I like to create.");
    expect(d.querySelector('h1,h2,h3,a,button')).toBeNull();
  });

  it('has a real alt text and reserves its space', () => {
    const img = d.querySelector('img')!;
    expect(img.getAttribute('alt')).toBe('Adrian Chojnicki laughing');
    expect(img.getAttribute('width')).toBe('960');
    expect(img.getAttribute('height')).toBe('960');
    expect(img.getAttribute('srcset')).toContain('672w');
  });
});
