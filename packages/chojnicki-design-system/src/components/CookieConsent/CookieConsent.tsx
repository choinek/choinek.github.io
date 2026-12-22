import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Button } from '../Button/Button.js';

export interface CookieConsentProps extends BaseProps {
  /** Id of the banner. A link to `#<id>` opens it again (see the `consent` behaviour). */
  id?: string;
  title: string;
  /** What is stored, by whom and why, in plain words. */
  text: string;
  acceptLabel: string;
  rejectLabel: string;
  /** Show without the behaviour (catalogue only). By default the banner is hidden until it is needed. */
  open?: boolean;
}

/**
 * A consent question stuck to the bottom of the window. Accept and reject look the same on purpose.
 * Hidden in the markup: without JavaScript nothing that needs consent runs, so there is nothing to ask.
 */
export function CookieConsent({ id = 'cookie-consent', title, text, acceptLabel, rejectLabel, open = false, className, style }: CookieConsentProps) {
  return (
    <section id={id} className={cx('sg-consent', className)} style={style} aria-labelledby={`${id}-title`} tabIndex={-1} hidden={!open}>
      <div>
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{text}</p>
      </div>
      <div className="sg-consent-actions">
        <Button variant="quiet" arrow={false} data-consent="granted">{acceptLabel}</Button>
        <Button variant="quiet" arrow={false} data-consent="denied">{rejectLabel}</Button>
      </div>
    </section>
  );
}
