import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import { networkLabel, type SocialNetwork } from '../../lib/networks.js';
import type { BaseProps, IconName } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

export interface SocialBoxProps extends BaseProps {
  network: SocialNetwork;
  /** Account name or headline; defaults to the network's name. */
  title?: ReactNode;
  handle?: ReactNode;
  /** Link to the original. Opens in a new tab. */
  href?: string;
  /** Counts and date, each in a span. */
  footer?: ReactNode;
  /** The content. */
  children?: ReactNode;
  /** Overrides the network's glyph. */
  icon?: IconName;
}

/** An embedded-post style card quoting content from a social network. */
export function SocialBox({ network, title, handle, href, footer, children, icon, className, style }: SocialBoxProps) {
  const name = networkLabel(network);
  return (
    <section
      className={cx('ws-sbox', className)}
      style={style}
      aria-label={typeof title === 'string' && title ? title : name}
    >
      <header className="ws-sbox-head">
        <span className="ws-sbox-tile">
          <Icon name={icon || network || 'link'} size={18} />
        </span>
        <div className="ws-sbox-names">
          <span className="label">{title || name}</span>
          {handle != null && <span className="ws-sbox-handle mono-sm">{handle}</span>}
        </div>
        {href && (
          <a className="ws-sbox-open" href={href} target="_blank" rel="noopener noreferrer" aria-label={'Open on ' + name}>
            <Icon name="external-link" size={16} />
          </a>
        )}
      </header>
      <div className="ws-sbox-body">{children}</div>
      {footer != null && <footer className="ws-sbox-foot mono-sm">{footer}</footer>}
    </section>
  );
}
