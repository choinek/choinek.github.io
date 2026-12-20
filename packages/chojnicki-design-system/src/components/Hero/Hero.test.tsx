import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Button } from '../Button/Button.js';
import { Hero, SectionHero } from './Hero.js';

describe('Hero', () => {
  const doc = dom(
    <Hero
      section="me"
      eyebrow="Adrian Chojnicki · Private AI"
      title={
        <>
          Private AI you actually <em>own</em>.
        </>
      }
      lede="I help companies."
    >
      <Button href="/contact/">Book a consultation</Button>
      <Button variant="quiet" href="/blog/">Read the blog</Button>
    </Hero>,
  );
  const hero = doc.querySelector('section.sg-hero')!;

  it('is a section labelled by its h1, which is the only h1', () => {
    expect(hero.getAttribute('data-section')).toBe('me');
    const h1 = doc.getElementById(hero.getAttribute('aria-labelledby')!)!;
    expect(h1.tagName).toBe('H1');
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(h1.querySelectorAll('em')).toHaveLength(1);
  });

  it('puts decorative bars first, then eyebrow, h1, lede, actions in the inner wrapper', () => {
    const [bars, inner] = Array.from(hero.children);
    expect(bars!.className).toBe('sg-hero-bars');
    expect(bars!.getAttribute('aria-hidden')).toBe('true');
    expect(bars!.querySelectorAll('i')).toHaveLength(15);
    expect(inner!.className).toBe('sg-hero-inner');
    expect(Array.from(inner!.children).map((c) => c.tagName + '.' + c.className)).toEqual([
      'P.sg-label',
      'H1.',
      'P.lede',
      'DIV.sg-hero-actions',
    ]);
    expect(inner!.querySelectorAll('.sg-btn-primary')).toHaveLength(1);
  });

  it('sets bar heights inline', () => {
    expect((hero.querySelector('.sg-hero-bars i') as HTMLElement).getAttribute('style')).toBe('height:40px');
  });

  it('can omit bars', () => {
    expect(dom(<Hero eyebrow="e" title="t" lede="l" bars={[]} />).querySelector('.sg-hero-bars')).toBeNull();
  });
});

describe('SectionHero', () => {
  const doc = dom(
    <SectionHero section="tech" title="Tech, proofs of concept and demos" meta="24 posts · updated 21 Nov 2026">
      Working setups for private AI.
    </SectionHero>,
  );
  const hero = doc.querySelector('section.sg-hero.sg-hero-section')!;

  it('has tile row, h1, sentence and meta inside the inner wrapper', () => {
    const inner = hero.querySelector('.sg-hero-inner')!;
    expect(Array.from(inner.children).map((c) => c.tagName + '.' + c.className)).toEqual([
      'DIV.sg-tile-row',
      'H1.',
      'P.',
      'SPAN.sg-meta',
    ]);
    expect(inner.querySelector('.sg-tile-row > span:last-child')!.textContent).toBe('Tech');
  });

  it('labels the section by its h1', () => {
    expect(hero.getAttribute('data-section')).toBe('tech');
    expect(doc.getElementById(hero.getAttribute('aria-labelledby')!)!.tagName).toBe('H1');
    expect(hero.querySelectorAll('.sg-hero-bars i')).toHaveLength(10);
  });
});
