// Site-wide settings: the single place for names, URLs and links.
export const SITE = {
  url: 'https://adrian.chojnicki.pl',
  name: 'Adrian Chojnicki',
  tagline: 'Find the signal in the noise.',
  /** Google Analytics 4 measurement ID. */
  analyticsId: 'G-9GVB6MZHRJ',
  author: {
    name: 'Adrian Chojnicki',
    url: 'https://adrian.chojnicki.pl/',
    sameAs: ['https://github.com/choinek', 'https://www.linkedin.com/in/adrian-chojnicki/'],
  },
  defaultLocale: 'en',
  locales: ['en', 'pl'],
  localeNames: { en: 'English', pl: 'Polski' },
} as const;

export type Locale = (typeof SITE.locales)[number];

/** Path prefix for a locale: '' for the default locale, '/pl' for Polish. */
export const localePrefix = (lang: Locale) => (lang === SITE.defaultLocale ? '' : `/${lang}`);
