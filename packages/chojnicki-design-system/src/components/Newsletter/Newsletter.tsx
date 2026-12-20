import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Field } from '../FormControls/FormControls.js';
import { FormFeedback, Honeypot, formAttrs, type FormMessages } from '../FormControls/FormSupport.js';

export interface NewsletterProps extends BaseProps {
  /** URL of the newsletter service endpoint (for example Buttondown or Mailchimp). */
  action: string;
  /** Prefix of every id in the block. Default "newsletter". */
  id?: string;
  /** Mono eyebrow, for example "Newsletter". */
  eyebrow?: ReactNode;
  /** A headline that promises something specific (h2). Names the form. */
  heading: ReactNode;
  /** One honest sentence: how often, what is inside, how to unsubscribe. */
  children?: ReactNode;
  /** Visible label of the email field. Default "Email". */
  label?: string;
  placeholder?: string;
  /** Default "Subscribe". */
  submitLabel?: string;
  /** Shown instead of the form after submitting. Default "Check your inbox to confirm." */
  successMessage?: ReactNode;
  /** Shown when subscribing failed. */
  failureMessage?: ReactNode;
  messages?: FormMessages;
  /** Extra hidden inputs the service wants. */
  hiddenFields?: Readonly<Record<string, string>>;
  honeypotName?: string;
  honeypotLabel?: string;
  /** Send with fetch and replace the block with the success message. Set false to let the browser post. Default true. */
  ajax?: boolean;
}

/**
 * An email signup block with double opt-in in mind: no pre-ticked boxes, one field, one button.
 * The email input is `required` for native validation; behaviors/form-validation adds the custom messages.
 */
export function Newsletter({
  action,
  id = 'newsletter',
  eyebrow,
  heading,
  children,
  label = 'Email',
  placeholder,
  submitLabel = 'Subscribe',
  successMessage = 'Check your inbox to confirm.',
  failureMessage = 'Something went wrong and you were not subscribed. Please try again.',
  messages,
  hiddenFields,
  honeypotName = '_gotcha',
  honeypotLabel,
  ajax,
  className,
  style,
}: NewsletterProps) {
  return (
    <form
      className={cx('sg-newsletter', className)}
      action={action}
      method="post"
      aria-labelledby={`${id}-heading`}
      style={style}
      {...formAttrs({ messages, ajax, honeypotName })}
    >
      {eyebrow ? <p className="sg-label">{eyebrow}</p> : null}
      <h2 id={`${id}-heading`}>{heading}</h2>
      {children ? <p>{children}</p> : null}
      <div className="sg-inline">
        <Field id={`${id}-mail`} label={label}>
          <input
            className="sg-input"
            id={`${id}-mail`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={placeholder}
            required
          />
        </Field>
        <button className="sg-btn sg-btn-primary" type="submit">
          {submitLabel}
        </button>
      </div>
      {Object.entries(hiddenFields ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <Honeypot name={honeypotName} label={honeypotLabel} />
      <FormFeedback success={successMessage} failure={failureMessage} />
    </form>
  );
}
