import { describe, expect, test } from 'vitest';
import { dom } from '../../test/render.js';
import { CookieConsent } from '../components/CookieConsent/CookieConsent.js';
import { CONSENT_EVENT, CONSENT_KEY, init } from './consent.js';

const page = (
  <div>
    <a href="#cookie-consent">Cookie settings</a>
    <CookieConsent title="Cookies" text="Analytics." acceptLabel="Accept" rejectLabel="Reject" />
  </div>
);

describe('consent', () => {
  test('asks, stores and announces the answer, and can be reopened', () => {
    const d = dom(page);
    const win = d.defaultView!;
    win.localStorage.clear();
    const banner = d.querySelector<HTMLElement>('.sg-consent')!;
    const answers: unknown[] = [];
    d.addEventListener(CONSENT_EVENT, (e) => answers.push((e as CustomEvent).detail));
    expect(banner.hidden).toBe(true);

    init(d);
    init(d);
    expect(banner.hidden).toBe(false);

    d.querySelector<HTMLButtonElement>('[data-consent="denied"]')!.click();
    expect(banner.hidden).toBe(true);
    expect(win.localStorage.getItem(CONSENT_KEY)).toBe('denied');
    expect(answers).toEqual(['denied']);

    d.querySelector<HTMLAnchorElement>('a')!.click();
    expect(banner.hidden).toBe(false);
  });
});
