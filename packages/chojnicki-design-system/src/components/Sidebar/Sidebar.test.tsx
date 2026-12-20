import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { Button } from '../Button/Button.js';
import { Sidebar, SidebarAuthor, SidebarSection, SidebarSectionLinks } from './Sidebar.js';

const sidebar = (
  <Sidebar label="About the author and site sections">
    <SidebarSection title="Written by">
      <SidebarAuthor name="Adrian Chojnicki" role="Architect · private AI" src="/a.png" />
      <p>Bio.</p>
      <Button variant="quiet" href="/about/">More about me</Button>
    </SidebarSection>
    <SidebarSection title="Sections">
      <SidebarSectionLinks
        links={[
          { section: 'me', href: '/about/' },
          { section: 'tech', href: '/tech/', label: 'Tech and demos', current: true },
          { section: 'thoughts', href: '/thoughts/' },
          { section: 'creative', href: '/creative/' },
        ]}
      />
    </SidebarSection>
    <SidebarSection title="Newsletter">
      <p>One email a month.</p>
      <Button href="/subscribe/">Subscribe</Button>
    </SidebarSection>
  </Sidebar>
);

describe('Sidebar', () => {
  const doc = dom(sidebar);

  it('is a labelled aside with three sections, each opening with an h2', () => {
    const aside = doc.querySelector('aside.sg-side')!;
    expect(aside.getAttribute('aria-label')).toBe('About the author and site sections');
    const sections = aside.querySelectorAll(':scope > section');
    expect(sections).toHaveLength(3);
    for (const s of sections) expect(s.firstElementChild!.tagName).toBe('H2');
  });

  it('author block has a decorative 48px photo, name and role', () => {
    const author = doc.querySelector('.sg-author')!;
    const img = author.querySelector('img')!;
    expect(img.getAttribute('alt')).toBe('');
    expect(img.getAttribute('width')).toBe('48');
    expect(img.getAttribute('height')).toBe('48');
    expect(author.querySelector('strong')!.textContent).toBe('Adrian Chojnicki');
    expect(author.querySelector('.sg-meta')!.textContent).toBe('Architect · private AI');
  });

  it('section links pair a tile with the name, under data-section', () => {
    const items = doc.querySelectorAll('.sg-side ul > li');
    expect(Array.from(items).map((i) => i.getAttribute('data-section'))).toEqual(['me', 'tech', 'thoughts', 'creative']);
    const a = items[1]!.querySelector('a')!;
    expect(a.firstElementChild!.className).toBe('sg-tile');
    expect(a.textContent).toBe('Tech and demos');
    expect(a.getAttribute('aria-current')).toBe('page');
    expect(items[0]!.textContent).toBe('Me');
  });

  it('has one primary button', () => {
    expect(doc.querySelectorAll('.sg-btn-primary')).toHaveLength(1);
  });
});
