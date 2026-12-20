import type { ReactNode } from 'react';
import { FieldError, SuccessMessage } from './FormControls.js';

/** Validation texts used by behaviors/form-validation. `{label}` is replaced by the field's label text. */
export interface FormMessages {
  /** Default "{label} is required." */
  required?: string;
  /** Default "Enter a full email address, like name@company.com." */
  email?: string;
  /** Lead line of the error summary. Default "Please fix the following before sending:" */
  summary?: string;
}

/** data-* attributes that configure behaviors/form-validation on a <form>. */
export function formAttrs(opts: { messages?: FormMessages; ajax?: boolean; honeypotName?: string }) {
  const m = opts.messages ?? {};
  return {
    'data-sg-form': '',
    'data-msg-required': m.required,
    'data-msg-email': m.email,
    'data-msg-summary': m.summary,
    'data-ajax': opts.ajax === false ? 'false' : undefined,
    'data-honeypot': opts.honeypotName,
  } as const;
}

export interface HoneypotProps {
  /** Field name the form service treats as the spam trap. Default "_gotcha" (Formspree). */
  name?: string;
  /** Label for people who reach the field anyway. */
  label?: string;
}

/** Hidden spam trap: off-screen, out of the tab order and hidden from assistive technology. Humans leave it empty. */
export function Honeypot({ name = '_gotcha', label = 'Leave this field empty' }: HoneypotProps) {
  return (
    <div className="sg-hp" aria-hidden="true">
      <label>
        {label}
        <input type="text" name={name} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export interface FormFeedbackProps {
  /** Shown in a role="status" region after a successful send. */
  success: ReactNode;
  /** Shown when sending failed. */
  failure: ReactNode;
  /** Render the role="alert" error summary (for forms with several fields). */
  summary?: boolean;
}

/**
 * The live regions and templates behaviors/form-validation needs: an optional error summary (role="alert"),
 * an empty role="status" region, and <template>s holding the success, failure and error markup.
 */
export function FormFeedback({ success, failure, summary }: FormFeedbackProps) {
  return (
    <>
      {summary ? <div className="full sg-error-summary" role="alert" data-sg-summary /> : null}
      <div className="full sg-form-status" role="status" tabIndex={-1} data-sg-status />
      <template data-sg-success>
        <SuccessMessage>{success}</SuccessMessage>
      </template>
      <template data-sg-failure>
        <FieldError>{failure}</FieldError>
      </template>
      <template data-sg-error>
        <FieldError />
      </template>
    </>
  );
}
