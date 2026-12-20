import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Figure } from '../Image/Image.js';
import { TableOfContents } from '../TableOfContents/TableOfContents.js';
import { Prose } from '../Typography/Typography.js';
import { Article, ArticleHeader, ArticleLayout } from './Article.js';

const page = (
  <ArticleLayout section="tech" toc={<TableOfContents id="toc-a" items={[{ href: '#goal', label: 'The goal', current: true }]} />}>
    <Article>
      <ArticleHeader
        section="tech"
        label="Tech · Demo"
        title="A private RAG database in one weekend"
        lede="What I built."
        author="By Adrian Chojnicki"
        date="2026-11-21"
        dateLabel="21 Nov 2026"
        readingTime="12 min read"
      />
      <Figure src="/f.jpg" alt="Four bars standing for indexed chunks" width={400} height={300} caption="The pipeline." credit="Fig. 1" priority />
      <Prose>
        <h2 id="goal">The goal</h2>
        <p>Body.</p>
      </Prose>
    </Article>
  </ArticleLayout>
);

describe('Article', () => {
  const doc = dom(page);

  it('lays out article then toc inside the section scope', () => {
    const layout = doc.querySelector('.sg-article-layout')!;
    expect(layout.getAttribute('data-section')).toBe('tech');
    expect(Array.from(layout.children).map((c) => c.tagName)).toEqual(['ARTICLE', 'NAV']);
    expect(layout.children[1]!.className).toBe('sg-toc');
  });

  it('article: header, figure, prose in order', () => {
    const article = doc.querySelector('article')!;
    expect(Array.from(article.children).map((c) => c.tagName + '.' + c.className)).toEqual([
      'HEADER.sg-article-head',
      'FIGURE.sg-figure',
      'DIV.sg-prose',
    ]);
  });

  it('header: tile row, prose with the page h1 and lede, then meta', () => {
    const header = doc.querySelector('header.sg-article-head')!;
    expect(Array.from(header.children).map((c) => c.className)).toEqual(['sg-tile-row', 'sg-prose', 'sg-meta']);
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(header.querySelector('.sg-prose > h1')!.textContent).toBe('A private RAG database in one weekend');
    expect(header.querySelector('.sg-prose > p.lede')).not.toBeNull();
    expect(header.querySelector('.sg-tile-row > span:last-child')!.textContent).toBe('Tech · Demo');
  });

  it('meta has author, time[datetime] and reading time', () => {
    const meta = doc.querySelector('.sg-article-head .sg-meta')!;
    expect(Array.from(meta.children).map((c) => c.tagName)).toEqual(['SPAN', 'TIME', 'SPAN']);
    expect(meta.querySelector('time')!.getAttribute('datetime')).toBe('2026-11-21');
    expect(meta.children[0]!.textContent).toBe('By Adrian Chojnicki');
  });

  it('every image has alt text', () => {
    for (const img of doc.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true);
  });

  it('toc links to a heading that exists', () => {
    const href = doc.querySelector('.sg-toc a')!.getAttribute('href')!;
    expect(doc.getElementById(href.slice(1))).not.toBeNull();
  });
});

describe('ArticleHeader for an undated page', () => {
  const d = dom(<ArticleHeader section="tech" title="An app" meta={<span>host.example</span>} actions={<a href="https://host.example/">Go</a>} />);

  it('shows the meta instead of date and reading time, with the actions under the lede', () => {
    expect(d.querySelector('.sg-meta')!.textContent).toBe('host.example');
    expect(d.querySelector('time')).toBeNull();
    expect(d.querySelector('.sg-article-actions a')!.getAttribute('href')).toBe('https://host.example/');
  });
});
