import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { PostCard } from './PostCard.js';

const card = (
  <PostCard
    section="tech"
    label="Tech · Demo"
    title="A private RAG database in one weekend"
    href="/tech/rag/"
    excerpt="A local vector store and a fine-tuned model."
    date="2026-11-21"
    dateLabel="21 Nov 2026"
    readingTime="12 min read"
  />
);

describe('PostCard', () => {
  const doc = dom(card);
  const el = doc.querySelector('article.sg-card')!;

  it('has eyebrow, title, excerpt and meta in order', () => {
    expect(Array.from(el.children).map((c) => c.tagName + '.' + c.className)).toEqual([
      'P.sg-label',
      'H3.',
      'P.',
      'DIV.sg-meta',
    ]);
    expect(el.getAttribute('data-section')).toBe('tech');
  });

  it('links the title', () => {
    const a = el.querySelector('h3 > a')!;
    expect(a.getAttribute('href')).toBe('/tech/rag/');
    expect(a.textContent).toBe('A private RAG database in one weekend');
  });

  it('meta carries a machine-readable date and reading time', () => {
    const meta = el.querySelector('.sg-meta')!;
    const time = meta.querySelector('time')!;
    expect(time.getAttribute('datetime')).toBe('2026-11-21');
    expect(time.textContent).toBe('21 Nov 2026');
    expect(meta.textContent).toBe('21 Nov 2026 · 12 min read');
  });

  it('can use an h2 title', () => {
    const d = dom(<PostCard label="Me" title="t" href="/x/" excerpt="e" date="2026-01-01" headingLevel={2} />);
    expect(d.querySelector('article > h2 > a')).not.toBeNull();
    expect(d.querySelector('h3')).toBeNull();
    expect(d.querySelector('time')!.textContent).toBe('2026-01-01');
  });
});
