import { SITE } from '../site';
import { getPosts, postUrl } from '../lib/posts';
import { getApps, appUrl, appHost } from '../lib/apps';

// https://llmstxt.org: a Markdown index for language models, linking the raw Markdown of each post.
export async function GET() {
  const posts = await getPosts();
  const apps = await getApps('en');
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.tagline} Software architect building private, local AI systems; writing about AI, music, markets and life design.`,
    '',
    '## Posts',
    '',
    ...posts.map((p) => `- [${p.data.title}](${new URL(`${postUrl(p)}index.md`, SITE.url).href}): ${p.data.description}`),
    '',
    '## Apps',
    '',
    ...apps.map((a) => `- [${a.data.name}](${new URL(appUrl(a), SITE.url).href}): ${a.data.description} (the app: ${a.data.url}, ${appHost(a)})`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
