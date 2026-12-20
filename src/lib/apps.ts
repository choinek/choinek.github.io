import { getCollection, type CollectionEntry } from 'astro:content';
import { localePrefix, type Locale } from '../site';

export type App = CollectionEntry<'apps'>;

/** "pl/statementlens" → { lang: 'pl', slug: 'statementlens' } */
export function parseAppId(id: string): { lang: Locale; slug: string } {
  const [lang, slug] = id.split('/') as [Locale, string];
  return { lang, slug };
}

export const appUrl = (app: App) => {
  const { lang, slug } = parseAppId(app.id);
  return `${localePrefix(lang)}/apps/${slug}/`;
};

export const appHost = (app: App) => new URL(app.data.url).host;

/** Apps of a language in showcase order. */
export async function getApps(lang: Locale): Promise<App[]> {
  const apps = await getCollection('apps', (a) => parseAppId(a.id).lang === lang);
  return apps.sort((a, b) => a.data.order - b.data.order);
}

/** The same app in each language: { en: '/apps/x/', pl: '/pl/apps/x/' }. */
export async function appAlternates(app: App): Promise<Partial<Record<Locale, string>>> {
  const all = await getCollection('apps');
  return Object.fromEntries(all.filter((a) => parseAppId(a.id).slug === parseAppId(app.id).slug).map((a) => [parseAppId(a.id).lang, appUrl(a)]));
}

export const appsIndexUrl = (lang: Locale) => `${localePrefix(lang)}/apps/`;
