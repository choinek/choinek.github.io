import { describe, expect, it } from 'vitest';
import { render, renderLegacy } from '../../../test/legacy.js';
const norm = (html: string) => html.replace(/ focusable="false"/g, '');
 import { SocialBox } from './SocialBox.js';

describe('SocialBox', () => {
  const variants: Array<[string, Record<string, unknown>]> = [
    ['network only', { network: 'twitter' }],
    ['title and handle', { network: 'twitter', title: 'Ada', handle: '@ada' }],
    ['href', { network: 'github', href: 'https://x.y' }],
    ['footer', { network: 'linkedin', footer: <><span>1 like</span><span>May</span></> }],
    ['children', { network: 'mail', children: <p>Hello</p> }],
    ['icon override', { network: 'youtube', icon: 'play' }],
    ['className and style', { network: 'rss', className: 'x', style: { margin: 2 } }],
    ['everything', { network: 'instagram', title: 'T', handle: 'h', href: '/o', footer: 'f', children: 'c' }],
  ];
  it.each(variants)('matches the legacy markup: %s', (_n, props) => {
    expect(norm(render(<SocialBox {...(props as any)} />))).toBe(renderLegacy('SocialBox', props));
  });

  it('names the section, and the open link with target/rel', () => {
    const html = render(<SocialBox network="github" href="/o" />);
    expect(html).toContain('<section class="ws-sbox" aria-label="GitHub">');
    expect(html).toContain('target="_blank" rel="noopener noreferrer" aria-label="Open on GitHub"');
    expect(render(<SocialBox network="github" title="Ada" />)).toContain('aria-label="Ada"');
  });

  it('falls back to the network name when the title is not a string (deliberate fix)', () => {
    expect(render(<SocialBox network="github" title={<b>Ada</b>} />)).toContain('aria-label="GitHub"');
  });
});
