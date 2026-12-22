import { SITE, type Locale } from './site';

/** Interface strings. Content itself lives in Markdown; only the site chrome is translated here. */
export const UI = {
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    nav: 'Main',
    blog: 'Blog',
    apps: 'Apps',
    breadcrumbs: 'Breadcrumb',
    about: 'About',
    onThisPage: 'On this page',
    table: 'Table (scrolls sideways)',
    by: 'By',
    minRead: (n: number) => `${n} min read`,
    latest: 'Latest posts',
    allPosts: 'All posts',
    notFound: 'Page not found',
    footerNote: 'Posts about markets are my personal view, not financial advice.',
    tagline: SITE.tagline,
    language: 'Language',
    consent: { title: 'Cookies', text: 'I use Google Analytics to see which posts and apps get opened. It stores cookies only if you accept.', accept: 'Accept', reject: 'Reject', settings: 'Cookie settings' },
    app: { goTo: 'Go to the app', opens: (host: string) => `opens ${host} in the same tab`, allApps: 'All apps', moreApps: 'More apps', previous: 'Previous app', next: 'Next app' },
    sections: { me: 'Me', tech: 'Tech', thoughts: 'Thoughts', creative: 'Creative' },
  },
  pl: {
    skip: 'Przejdź do treści',
    menu: 'Menu',
    nav: 'Główna',
    blog: 'Blog',
    apps: 'Aplikacje',
    breadcrumbs: 'Okruszki',
    about: 'O mnie',
    onThisPage: 'Na tej stronie',
    table: 'Tabela (przewijana w bok)',
    by: 'Autor:',
    minRead: (n: number) => `${n} min czytania`,
    latest: 'Najnowsze wpisy',
    allPosts: 'Wszystkie wpisy',
    notFound: 'Nie znaleziono strony',
    footerNote: 'Wpisy o rynkach to moja prywatna opinia, nie porada inwestycyjna.',
    tagline: 'Znajdź sygnał w szumie.',
    language: 'Język',
    consent: { title: 'Pliki cookie', text: 'Używam Google Analytics, żeby widzieć, które wpisy i aplikacje są otwierane. Pliki cookie zapisują się tylko po Twojej zgodzie.', accept: 'Akceptuję', reject: 'Odrzucam', settings: 'Ustawienia cookie' },
    app: { goTo: 'Przejdź do aplikacji', opens: (host: string) => `otwiera ${host} w tej samej karcie`, allApps: 'Wszystkie aplikacje', moreApps: 'Więcej aplikacji', previous: 'Poprzednia aplikacja', next: 'Następna aplikacja' },
    sections: { me: 'Ja', tech: 'Tech', thoughts: 'Myśli', creative: 'Twórczość' },
  },
} as const satisfies Record<Locale, Record<string, unknown>>;

export const formatDate = (d: Date, lang: Locale) =>
  d.toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
