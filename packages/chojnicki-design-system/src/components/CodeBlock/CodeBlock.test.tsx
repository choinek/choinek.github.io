import { describe, expect, test } from 'vitest';
import { dom } from '../../../test/render.js';
import { CodeBlock, codeInner } from './CodeBlock.js';

describe('CodeBlock', () => {
  test('matches the preview structure', () => {
    const d = dom(
      <CodeBlock filename="ingest.js" language="JavaScript">
        {'const a = 1;'}
      </CodeBlock>,
    );
    const fig = d.querySelector('figure.sg-code')!;
    expect(fig.querySelector('.sg-code-head > span')!.textContent).toBe('ingest.js · JavaScript');
    const btn = fig.querySelector('.sg-code-head > button.sg-copy')!;
    expect(btn.getAttribute('type')).toBe('button');
    expect(btn.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
    expect(btn.querySelector('span')!.textContent).toBe('Copy');
    const pre = fig.querySelector('pre')!;
    expect(pre.getAttribute('aria-label')).toBe('Code: ingest.js');
    expect(pre.querySelector('code')!.textContent).toBe('const a = 1;');
    const status = fig.querySelector('p[role="status"].cb-status')!;
    expect(status.textContent).toBe('');
  });

  test('copy button is hidden until the behaviour runs; pre is keyboard focusable', () => {
    const d = dom(<CodeBlock filename="a.js">x</CodeBlock>);
    expect(d.querySelector('.sg-copy')!.hasAttribute('hidden')).toBe(true);
    expect(d.querySelector('pre')!.getAttribute('tabindex')).toBe('0');
  });

  test('accepts highlighted html and extracts the code of a whole Shiki block', () => {
    const shiki = '<pre class="astro-code" style="color:var(--astro-code-foreground)"><code><span style="color:var(--astro-code-token-keyword)">const</span> a</code></pre>';
    expect(codeInner(shiki)).toBe('<span style="color:var(--astro-code-token-keyword)">const</span> a');
    const d = dom(<CodeBlock language="TS" html={shiki} />);
    expect(d.querySelectorAll('pre')).toHaveLength(1);
    expect(d.querySelector('code span')!.textContent).toBe('const');
    expect(d.querySelector('pre')!.getAttribute('aria-label')).toBe('Code: TS');
  });

  test('labels are configurable for translation', () => {
    const d = dom(<CodeBlock filename="a.js" copyLabel="Kopiuj" copiedLabel="Skopiowano" />);
    expect(d.querySelector('.sg-copy span')!.textContent).toBe('Kopiuj');
    expect(d.querySelector('figure')!.getAttribute('data-copied-label')).toBe('Skopiowano');
  });
});
