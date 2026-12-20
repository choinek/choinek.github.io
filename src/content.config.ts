import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in src/content/posts/<lang>/<slug>/index.{md,mdx}, with images beside them.
 * The language and URL slug come from the folder path, so they are never repeated in front matter.
 */
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '{en,pl}/*/index.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        /** Shown as the h1 and the <title>. Keep it under ~60 characters for search results. */
        title: z.string().min(3).max(90),
        /** Meta and Open Graph description. Required: every page needs one. */
        description: z.string().min(50).max(170),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        /** Site section: switches the accent colour (see the brand book). */
        section: z.enum(['me', 'tech', 'thoughts', 'creative']),
        tags: z.array(z.string()).default([]),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** Old URLs that should 301 to this post. */
        redirectFrom: z.array(z.string().startsWith('/')).default([]),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.cover || d.coverAlt !== undefined, {
        message: 'coverAlt is required when cover is set (use "" only for a purely decorative image)',
        path: ['coverAlt'],
      }),
});

/**
 * App pages live in src/content/apps/<lang>/<slug>/index.md, authored like posts: the screenshot beside the Markdown,
 * h2 sections feeding the table of contents. The slug (folder name) is shared by the languages.
 */
const apps = defineCollection({
  loader: glob({ base: './src/content/apps', pattern: '{en,pl}/*/index.md' }),
  schema: ({ image }) =>
    z.object({
      /** The app's name: the h1 and the link text. */
      name: z.string().min(2).max(60),
      /** Where the app lives. */
      url: z.url(),
      /** Mono eyebrow: what kind of app it is. */
      label: z.string().min(2).max(30),
      /** Meta description and card text. */
      description: z.string().min(50).max(170),
      /** A screenshot of the start screen, 1280x800. */
      cover: image(),
      /** What the screenshot shows. */
      coverAlt: z.string().min(10),
      /** Position in the showcase, the pager and the switcher. The first one is the lead. */
      order: z.number().int(),
    }),
});

export const collections = { posts, apps };
