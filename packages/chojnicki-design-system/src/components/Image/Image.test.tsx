import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Figure } from './Image.js';

describe('Figure', () => {
  it('renders img with alt, dimensions and lazy loading, then figcaption with small credit', () => {
    const fig = dom(
      <Figure src="/a.jpg" alt="Green hills" width={400} height={300} caption="Morning on the ridge." credit="Photo: Adrian" />,
    ).querySelector('figure.sg-figure')!;
    const img = fig.children[0] as HTMLImageElement;
    expect(img.tagName).toBe('IMG');
    expect(img.getAttribute('alt')).toBe('Green hills');
    expect(img.getAttribute('width')).toBe('400');
    expect(img.getAttribute('height')).toBe('300');
    expect(img.getAttribute('loading')).toBe('lazy');
    expect(img.getAttribute('decoding')).toBe('async');
    const cap = fig.children[1]!;
    expect(cap.tagName).toBe('FIGCAPTION');
    expect(cap.firstChild!.textContent).toBe('Morning on the ridge.');
    expect(cap.querySelector('small')!.textContent).toBe('Photo: Adrian');
  });

  it('keeps alt="" for decorative images', () => {
    const img = dom(<Figure src="/a.jpg" alt="" width={1} height={1} />).querySelector('img')!;
    expect(img.getAttribute('alt')).toBe('');
  });

  it('priority images are not lazy and get fetchpriority=high', () => {
    const img = dom(<Figure priority src="/a.jpg" alt="x" width={1} height={1} />).querySelector('img')!;
    expect(img.getAttribute('loading')).toBeNull();
    expect(img.getAttribute('fetchpriority')).toBe('high');
  });

  it('omits figcaption without caption or credit', () => {
    expect(dom(<Figure src="/a.jpg" alt="x" width={1} height={1} />).querySelector('figcaption')).toBeNull();
  });

  it('accepts a picture slot', () => {
    const fig = dom(
      <Figure caption="c">
        <picture>
          <source srcSet="/a.avif" type="image/avif" />
          <img src="/a.jpg" alt="x" width={4} height={3} />
        </picture>
      </Figure>,
    ).querySelector('figure')!;
    expect(fig.children[0]!.tagName).toBe('PICTURE');
    expect(fig.children[1]!.tagName).toBe('FIGCAPTION');
  });
});
