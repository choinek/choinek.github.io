import { describe, expect, test } from 'vitest';
import { dom, render } from '../../../test/render.js';
import { Callout } from './Callout.js';

describe('Callout', () => {
  test('note matches the preview markup', () => {
    const d = dom(<Callout title="Note">Everything runs on one machine.</Callout>);
    const aside = d.querySelector('aside.sg-callout')!;
    expect(aside.getAttribute('role')).toBe('note');
    expect(aside.getAttribute('aria-label')).toBe('Note');
    expect(aside.hasAttribute('data-kind')).toBe(false);
    expect(aside.querySelector(':scope > span.sg-tile > svg[aria-hidden="true"]')).not.toBeNull();
    expect(aside.querySelector(':scope > div > strong')!.textContent).toBe('Note');
    expect(aside.querySelector(':scope > div > p')!.textContent).toBe('Everything runs on one machine.');
  });

  test('warning and disclaimer set data-kind, label and their own icon', () => {
    const w = dom(<Callout kind="warning" title="Watch out">Careful.</Callout>);
    const a = w.querySelector('aside')!;
    expect(a.getAttribute('data-kind')).toBe('warning');
    expect(a.getAttribute('aria-label')).toBe('Warning');
    expect(a.querySelector('strong')!.textContent).toBe('Watch out');
    expect(a.innerHTML).toContain('M12 4l9 16H3z');

    const d = dom(<Callout kind="disclaimer">Personal view.</Callout>);
    const b = d.querySelector('aside')!;
    expect(b.getAttribute('data-kind')).toBe('disclaimer');
    expect(b.getAttribute('aria-label')).toBe('Disclaimer');
    expect(b.querySelector('strong')!.textContent).toBe('Disclaimer');
    expect(b.innerHTML).toContain('M12 4v16M6 20h12M5 8h14');
  });

  test('label can be translated and children may bring their own paragraphs', () => {
    const html = render(
      <Callout label="Uwaga" title="Uwaga">
        <p>Jeden.</p>
        <p>Dwa.</p>
      </Callout>,
    );
    expect(html).toContain('aria-label="Uwaga"');
    expect(html.match(/<p>/g)).toHaveLength(2);
  });
});
