import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';
import type { IconName } from '../../icons/index.js';

/** note uses the section colour, warning uses gold, disclaimer is neutral (required on investing posts). */
export type CalloutKind = 'note' | 'warning' | 'disclaimer';

export interface CalloutProps extends BaseProps {
  /** Default `note`. */
  kind?: CalloutKind;
  /** Bold one-line title that says what kind of aside this is ("Note", "Watch out", "Not financial advice"). Defaults to the kind's name. */
  title?: ReactNode;
  /** Accessible name of the note region. Defaults to "Note", "Warning" or "Disclaimer"; translate it on non-English pages. */
  label?: string;
  /** Replaces the default icon of the kind. */
  icon?: IconName;
  /** One or two sentences. Plain text is wrapped in a <p>; pass your own <p> elements for several paragraphs. */
  children: ReactNode;
}

const defaults: Record<CalloutKind, { label: string; icon: IconName }> = {
  note: { label: 'Note', icon: 'info' },
  warning: { label: 'Warning', icon: 'warning' },
  disclaimer: { label: 'Disclaimer', icon: 'scales' },
};

/** A highlighted aside inside an article. The meaning is in the words; colour and icon only reinforce it. */
export function Callout({ kind = 'note', title, label, icon, className, style, children }: CalloutProps) {
  const d = defaults[kind];
  const name = label ?? d.label;
  return (
    <aside
      className={cx('sg-callout', className)}
      role="note"
      aria-label={name}
      data-kind={kind === 'note' ? undefined : kind}
      style={style}
    >
      <span className="sg-tile">
        <Icon name={icon ?? d.icon} />
      </span>
      <div>
        <strong>{title ?? name}</strong>
        {typeof children === 'string' || typeof children === 'number' ? <p>{children}</p> : children}
      </div>
    </aside>
  );
}
