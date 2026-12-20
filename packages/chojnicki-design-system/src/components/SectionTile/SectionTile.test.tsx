import { describe, expect, it } from 'vitest';
import { dom } from '../../../test/render.js';
import { SECTIONS } from '../../lib/sections.js';
import { SectionTile, SectionTileRow } from './SectionTile.js';

describe('SectionTile', () => {
  it('renders span.sg-tile with a decorative 24x24 svg', () => {
    const tile = dom(<SectionTile section="tech" />).querySelector('span.sg-tile')!;
    const svg = tile.querySelector('svg')!;
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.querySelectorAll('path')).toHaveLength(3);
    expect(tile.getAttribute('aria-label')).toBeNull();
  });

  it('exposes a name only when a label is given', () => {
    const tile = dom(<SectionTile section="me" label="Me section" />).querySelector('.sg-tile')!;
    expect(tile.getAttribute('role')).toBe('img');
    expect(tile.getAttribute('aria-label')).toBe('Me section');
  });

  it('has a distinct icon for each section', () => {
    const icons = new Set(Object.values(SECTIONS).map((s) => s.icon));
    expect(icons.size).toBe(4);
  });
});

describe('SectionTileRow', () => {
  it('pairs the tile with the section name, in the section scope', () => {
    const row = dom(<SectionTileRow section="thoughts" />).querySelector('.sg-tile-row')!;
    expect(row.getAttribute('data-section')).toBe('thoughts');
    expect(row.children[0]!.className).toBe('sg-tile');
    expect(row.children[1]!.textContent).toBe('Thoughts');
  });

  it('accepts custom text', () => {
    const row = dom(<SectionTileRow section="tech">Tech · Demo</SectionTileRow>).querySelector('.sg-tile-row')!;
    expect(row.children[1]!.textContent).toBe('Tech · Demo');
  });
});
