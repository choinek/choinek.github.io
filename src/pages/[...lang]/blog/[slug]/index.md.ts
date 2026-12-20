import type { APIContext, GetStaticPaths } from 'astro';
import { getPosts, parseId, type Post } from '../../../../lib/posts';
import { SITE } from '../../../../site';

// The raw Markdown of every post at <post-url>index.md, for AI agents and llms.txt.
export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return posts.map((post) => {
    const { lang, slug } = parseId(post.id);
    return { params: { lang: lang === SITE.defaultLocale ? undefined : lang, slug }, props: { post } };
  });
}) satisfies GetStaticPaths;

export function GET({ props }: APIContext<{ post: Post }>) {
  const { post } = props;
  const head = `# ${post.data.title}\n\n> ${post.data.description}\n\n`;
  // MDX import/export lines are build-time code, not content.
  const body = (post.body ?? '').replace(/^(import|export) .*$/gm, '').trim();
  return new Response(`${head}${body}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
