import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export type ButtonVariant = 'primary' | 'quiet';

interface ButtonCommon extends BaseProps {
  /** `primary`: solid gold fill, at most once per view. `quiet`: ink text with a gold underline (`.sg-link`). */
  variant?: ButtonVariant;
  /** Trailing decorative arrow. Defaults to true for `quiet`, false for `primary`. */
  arrow?: boolean;
  /** Visible label: verb first, sentence case. */
  children: ReactNode;
}

/** Renders an `<a>`: use when it goes somewhere. `href` is required. */
export interface ButtonLinkProps extends ButtonCommon, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonCommon> {
  href: string;
}

/** Renders a `<button type="button">` by default: use when it does something. */
export interface ButtonActionProps extends ButtonCommon, Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonCommon> {
  href?: undefined;
}

/** Props for {@link Button}: an anchor when `href` is given, a native button otherwise. */
export type ButtonProps = ButtonLinkProps | ButtonActionProps;

/** Primary button or quiet link. At least 44px tall, with the brand focus ring. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', arrow = variant === 'quiet', className, children, ...rest } = props;
  const classes = cx(variant === 'primary' ? 'sg-btn sg-btn-primary' : 'sg-link', className);
  const content = (
    <>
      {children}
      {arrow && (
        <>
          {' '}
          <span aria-hidden="true">→</span>
        </>
      )}
    </>
  );
  if (typeof rest.href === 'string') {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {content}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button {...buttonRest} type={type} className={classes}>
      {content}
    </button>
  );
}
