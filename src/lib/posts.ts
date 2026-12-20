import { getCollection, type CollectionEntry } from 'astro:content';
import { localePrefix, type Locale } from '../site';

export type Post = CollectionEntry<'posts'>;

/** "pl/some-post" → { lang: 'pl', slug: 'some-post' } */
export function parseId(id: string): { lang: Locale; slug: string } {
  const [lang, slug] = id.split('/') as [Locale, string];
  return { lang, slug };
}

export const postUrl = (post: Post) => {
  const { lang, slug } = parseId(post.id);
  return `${localePrefix(lang)}/blog/${slug}/`;
};

/** Published posts, newest first. Drafts show only in `astro dev`. */
export async function getPosts(lang?: Locale): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => (import.meta.env.PROD ? !p.data.draft : true));
  return posts
    .filter((p) => !lang || parseId(p.id).lang === lang)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The same post in each language it exists in (same slug): { en: '/blog/x/', pl: '/pl/blog/x/' }. */
export const postAlternates = (post: Post, all: Post[]): Partial<Record<Locale, string>> =>
  Object.fromEntries(all.filter((p) => parseId(p.id).slug === parseId(post.id).slug).map((p) => [parseId(p.id).lang, postUrl(p)]));

/** Rough reading time at 220 words per minute. */
export function readingMinutes(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}
