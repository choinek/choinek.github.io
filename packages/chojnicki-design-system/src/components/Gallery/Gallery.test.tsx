import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Gallery } from './Gallery.js';

const gallery = (
  <Gallery
    label="Photos from the autumn retreat"
    section="thoughts"
    items={[
      { href: '/p/1.jpg', src: '/t/1.jpg', alt: 'Green hills under a pale sun', width: 400, height: 300, caption: 'The ridge at 7:10' },
      { href: '/p/2.jpg', src: '/t/2.jpg', alt: 'A red standing stone', width: 400, height: 300, caption: 'The marker stone' },
    ]}
  />
);

describe('Gallery', () => {
  const doc = dom(gallery);

  it('is a labelled list', () => {
    const ul = doc.querySelector('ul.sg-gallery')!;
    expect(ul.getAttribute('aria-label')).toBe('Photos from the autumn retreat');
    expect(ul.getAttribute('data-section')).toBe('thoughts');
    expect(ul.querySelectorAll(':scope > li')).toHaveLength(2);
  });

  it('each li holds a link with img then caption span', () => {
    const a = doc.querySelector('.sg-gallery li > a')!;
    expect(a.getAttribute('href')).toBe('/p/1.jpg');
    expect(a.children[0]!.tagName).toBe('IMG');
    expect(a.children[1]!.tagName).toBe('SPAN');
    expect(a.children[1]!.textContent).toBe('The ridge at 7:10');
  });

  it('every image has alt, dimensions and lazy loading', () => {
    for (const img of doc.querySelectorAll('img')) {
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('width')).toBe('400');
      expect(img.getAttribute('height')).toBe('300');
      expect(img.getAttribute('loading')).toBe('lazy');
    }
  });
});
