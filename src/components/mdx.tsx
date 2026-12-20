import type { ComponentProps, ReactNode } from 'react';

/** A quotation longer than this many characters is set as running text, not as a large pull quote. */
const PULL_QUOTE_MAX = 100;

/** Visible text of rendered Markdown children. Astro hands them over as an HTML string (`props.value`). */
function plainText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(plainText).join('');
  const props = (node as { props?: { value?: unknown; children?: ReactNode } }).props;
  if (!props) return '';
  return props.value != null ? String(props.value).replace(/<[^>]+>/g, '') : plainText(props.children);
}

/**
 * Markdown element → component mapping for MDX posts (passed to <Content components={…}>).
 * - Wide tables scroll inside their own keyboard-focusable region instead of the page (WCAG 1.4.10).
 * - Long quotations get the `sg-quote-long` form; short ones stay pull quotes.
 */
export function mdxComponents(labels: { table: string }) {
  function Table(props: ComponentProps<'table'>) {
    return (
      <div className="sg-table-scroll" role="region" aria-label={labels.table} tabIndex={0}>
        <table {...props} />
      </div>
    );
  }
  function Blockquote(props: ComponentProps<'blockquote'>) {
    const long = plainText(props.children).trim().length > PULL_QUOTE_MAX;
    return <blockquote {...props} className={long ? 'sg-quote-long' : undefined} />;
  }
  return { table: Table, blockquote: Blockquote };
}
