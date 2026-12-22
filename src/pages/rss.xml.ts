import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => new Date(b.data.published_at).getTime() - new Date(a.data.published_at).getTime()
  );
  const site = context.site ?? new URL('https://londrinahackerclub.github.io');
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  return rss({
    title: 'Blog — Londrina Hacker Clube (LHC)',
    description: 'Artigos técnicos, hardware hacking, segurança, software livre e cultura hacker em Londrina/PR (043).',
    site: new URL(normalizedBase, site),
    customData: '<language>pt-BR</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.published_at),
      description: post.data.summary,
      link: `${normalizedBase}blog/${post.data.slug}/`,
      categories: post.data.tags,
    })),
  });
}
