import type { ReactNode } from 'react';
import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { RadioGroup, Select, TextInput, Textarea, type SelectOption } from '../FormControls/FormControls.js';
import { FormSection } from '../FormSection/FormSection.js';
import { FormFeedback, Honeypot, formAttrs, type FormMessages } from '../FormControls/FormSupport.js';

/** Visible labels of the fields. */
export interface ContactFormLabels {
  name?: string;
  email?: string;
  company?: string;
  topic?: string;
  message?: string;
  submit?: string;
  /** Heading of the first part (name, email, company). Default "About you". */
  sectionAbout?: string;
  /** Heading of the second part (the topic). Default "What do you need?". */
  sectionNeed?: string;
  /** Heading of the third part (the message). Default "Details". */
  sectionDetails?: string;
}

export interface ContactFormProps extends BaseProps {
  /** URL of the form service or serverless function the form posts to (for example Formspree or Basin). */
  action: string;
  /** Prefix of every id in the form. Default "contact". */
  id?: string;
  /** Mono eyebrow above the heading. */
  eyebrow?: ReactNode;
  /** Form heading (h2). Names the form with aria-labelledby. */
  heading: ReactNode;
  /** Sentence under the heading: when you reply and where the message goes. */
  intro?: ReactNode;
  /** Visible field labels. Defaults are plain English. */
  labels?: ContactFormLabels;
  /** Options of the topic question. With `topicStyle="cards"` an option's `description` shows under its title. */
  topics: ReadonlyArray<string | SelectOption>;
  /** `cards` (default): the topics are choice cards, the first one checked. `select`: a native select. */
  topicStyle?: 'cards' | 'select';
  /** Hint under the message label that helps people write a useful brief. */
  messageHint?: ReactNode;
  /** `mailto:` link for people who prefer email. Omit to hide the quiet link. */
  emailHref?: string;
  /** Text of the quiet link. Default "Or email me directly". */
  emailLabel?: ReactNode;
  /** The privacy line: how the message is stored, with a link to the policy. */
  privacy?: ReactNode;
  /** Shown instead of the form after sending. Default "Thank you. Your message was sent." */
  successMessage?: ReactNode;
  /** Shown when sending failed. */
  failureMessage?: ReactNode;
  /** Texts of the validation messages. */
  messages?: FormMessages;
  /** Extra hidden inputs the form service wants (for example `_subject`, `_next`). */
  hiddenFields?: Readonly<Record<string, string>>;
  /** Name of the honeypot input. Default "_gotcha". */
  honeypotName?: string;
  /** Label of the honeypot input. */
  honeypotLabel?: string;
  /** Words for a required field. Default "(required)". */
  requiredLabel?: string;
  /** Send with fetch and replace the form with the success message. Set false to let the browser post (for services without CORS). Default true. */
  ajax?: boolean;
}

/**
 * The consultation request form. Posts to `action`. Without JavaScript the browser validates natively
 * (required, type=email) and posts; behaviors/form-validation adds the error summary, focus-first-invalid
 * and the in-page success message.
 */
export function ContactForm({
  action,
  id = 'contact',
  eyebrow,
  heading,
  intro,
  labels,
  topics,
  topicStyle = 'cards',
  messageHint,
  emailHref,
  emailLabel = 'Or email me directly',
  privacy,
  successMessage = 'Thank you. Your message was sent.',
  failureMessage = 'Something went wrong and your message was not sent. Please try again.',
  messages,
  hiddenFields,
  honeypotName = '_gotcha',
  honeypotLabel,
  requiredLabel,
  ajax,
  className,
  style,
}: ContactFormProps) {
  const l = {
    name: 'Name',
    email: 'Email',
    company: 'Company',
    topic: 'Topic',
    message: 'Your message',
    submit: 'Send message',
    sectionAbout: 'About you',
    sectionNeed: 'What do you need?',
    sectionDetails: 'Details',
    ...labels,
  };
  const common = { requiredLabel };
  const topicOptions = topics.map((t) => (typeof t === 'string' ? { value: t, label: t } : { ...t, value: t.value ?? t.label }));
  return (
    <form
      className={cx('sg-form', className)}
      action={action}
      method="post"
      aria-labelledby={`${id}-heading`}
      style={style}
      {...formAttrs({ messages, ajax, honeypotName })}
    >
      <div className="sg-form-head">
        {eyebrow ? <p className="sg-label">{eyebrow}</p> : null}
        <h2 className="sg-form-title" id={`${id}-heading`}>
          {heading}
        </h2>
        {intro ? <p className="sg-hint sg-form-intro">{intro}</p> : null}
      </div>
      <FormFeedback summary success={successMessage} failure={failureMessage} />
      <FormSection id={`${id}-about`} number="01" level={3} heading={l.sectionAbout}>
        <TextInput {...common} id={`${id}-name`} name="name" label={l.name} autoComplete="name" icon="user" required />
        <TextInput {...common} id={`${id}-mail`} name="email" label={l.email} type="email" autoComplete="email" icon="mail" required />
        <TextInput {...common} id={`${id}-org`} name="company" label={l.company} autoComplete="organization" />
      </FormSection>
      <FormSection id={`${id}-need`} number="02" level={3} heading={l.sectionNeed}>
        {topicStyle === 'cards' ? (
          <RadioGroup
            id={`${id}-topic`}
            name="topic"
            legend={l.topic}
            legendHidden
            variant="cards"
            defaultValue={topicOptions[0]?.value}
            options={topicOptions.map((t) => ({ value: t.value, label: t.label, description: 'description' in t ? t.description : undefined }))}
          />
        ) : (
          <Select id={`${id}-topic`} name="topic" label={l.topic} options={topics} />
        )}
      </FormSection>
      <FormSection id={`${id}-details`} number="03" level={3} heading={l.sectionDetails}>
        <Textarea {...common} className="full" id={`${id}-msg`} name="message" label={l.message} hint={messageHint} required />
      </FormSection>
      {Object.entries(hiddenFields ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <Honeypot name={honeypotName} label={honeypotLabel} />
      <div className="sg-form-actions">
        <button className="sg-btn sg-btn-primary" type="submit">
          {l.submit}
        </button>
        {emailHref ? (
          <a className="sg-link" href={emailHref}>
            {emailLabel} <span aria-hidden="true">→</span>
          </a>
        ) : null}
      </div>
      {privacy ? <p className="sg-hint sg-form-privacy">{privacy}</p> : null}
    </form>
  );
}

