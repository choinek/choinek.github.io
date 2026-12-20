import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface CodeBlockProps extends BaseProps {
  /** File name shown in the header and used in the accessible name of the code ("Code: ingest.js"). */
  filename?: string;
  /** Language name shown in the header after the file name, for example "JavaScript". */
  language?: string;
  /**
   * Already highlighted HTML: either the inner content of <code> (spans with classes `k`, `s`, `c`,
   * or Shiki's `css-variables` inline styles) or a whole Shiki `<pre><code>…</code></pre>` block,
   * from which the code content is taken. Takes precedence over `children`.
   */
  html?: string;
  /** Plain text or React nodes (for example pre-built `<span className="k">`). Ignored when `html` is set. */
  children?: ReactNode;
  /** Prefix of the accessible name of the code. Default "Code". */
  codeLabel?: string;
  /** Visible label of the copy button. Default "Copy". */
  copyLabel?: string;
  /** Label after copying. Default "Copied". */
  copiedLabel?: string;
  /** Label when the clipboard is blocked. Default "Select and copy". */
  failedLabel?: string;
  /** Announced in the status region after copying. Default "Code copied to clipboard". */
  copiedMessage?: string;
}

/** Extracts the inside of <code> from a full Shiki block; returns other html unchanged. */
export function codeInner(html: string): string {
  const m = /<code[^>]*>([\s\S]*)<\/code>/.exec(html);
  return m ? (m[1] ?? html) : html;
}

/**
 * A code sample with a file name, language and a copy button. The copy button is rendered `hidden`
 * and un-hidden by behaviors/code-copy, so without JavaScript nothing is shown that cannot work.
 * The <pre> is focusable (tabindex="0") so keyboard users can scroll long lines.
 */
export function CodeBlock({
  filename,
  language,
  html,
  children,
  codeLabel = 'Code',
  copyLabel = 'Copy',
  copiedLabel = 'Copied',
  failedLabel = 'Select and copy',
  copiedMessage = 'Code copied to clipboard',
  className,
  style,
}: CodeBlockProps) {
  const heading = [filename, language].filter(Boolean).join(' · ');
  const name = `${codeLabel}${filename || language ? `: ${filename ?? language}` : ''}`;
  return (
    <figure
      className={cx('sg-code', className)}
      style={style}
      data-copied-label={copiedLabel}
      data-failed-label={failedLabel}
      data-copied-message={copiedMessage}
      data-copy-label={copyLabel}
    >
      <div className="sg-code-head">
        <span>{heading}</span>
        <button className="sg-copy" type="button" hidden>
          <Icon name="copy" />
          <span>{copyLabel}</span>
        </button>
      </div>
      <pre tabIndex={0} role="group" aria-label={name}>
        {html !== undefined ? <code dangerouslySetInnerHTML={{ __html: codeInner(html) }} /> : <code>{children}</code>}
      </pre>
      <p role="status" className="cb-status" />
    </figure>
  );
}
