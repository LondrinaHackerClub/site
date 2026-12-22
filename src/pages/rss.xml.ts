import { getRssString } from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../utils/blog';
import { normalizeBasePath } from '../utils/events';

function stripXmlInvalid(value: string): string {
  return String(value ?? '').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

function escapeXml(value: string): string {
  return stripXmlInvalid(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  const siteOrigin = new URL(context.site ?? 'https://londrinahackerclub.github.io').origin;
  const normalizedBase = normalizeBasePath(import.meta.env.BASE_URL || '/');
  const siteUrl = new URL(normalizedBase, siteOrigin).href;
  const feedUrl = new URL(`${normalizedBase}rss.xml`, siteOrigin).href;

  const latestTs = posts.reduce((max, p) => {
    const ts = Date.parse(p.data.updated_at ?? p.data.published_at);
    return ts > max ? ts : max;
  }, 0);
  const lastBuildDate = (latestTs > 0 ? new Date(latestTs) : new Date()).toUTCString();

  const xml = await getRssString({
    title: 'Blog — Londrina Hacker Clube (LHC)',
    description:
      'Artigos técnicos, hardware hacking, segurança, software livre e cultura hacker em Londrina/PR (043).',
    site: siteUrl,
    trailingSlash: true,
    stylesheet: `${normalizedBase}rss.xsl`,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      dc: 'http://purl.org/dc/elements/1.1/',
    },
    customData: [
      '<language>pt-BR</language>',
      `<lastBuildDate>${lastBuildDate}</lastBuildDate>`,
      `<atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
      '<docs>https://www.rssboard.org/rss-specification</docs>',
      '<generator>Astro / Londrina Hacker Clube</generator>',
    ].join(''),
    items: posts.map((post) => {
      const creator = post.data.authors.map((a) => a.name).join(', ');
      return {
        title: stripXmlInvalid(post.data.title),
        pubDate: new Date(post.data.published_at),
        description: stripXmlInvalid(post.data.summary),
        link: new URL(`${normalizedBase}blog/${post.data.slug}/`, siteOrigin).href,
        categories: post.data.tags.map(stripXmlInvalid),
        customData: `<dc:creator>${escapeXml(creator)}</dc:creator>`,
      };
    }),
  });

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
