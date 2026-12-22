import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export function comparePostsNewestFirst(a: BlogEntry, b: BlogEntry): number {
  const pubDiff = Date.parse(b.data.published_at) - Date.parse(a.data.published_at);
  if (pubDiff !== 0) return pubDiff;

  const updA = Date.parse(a.data.updated_at ?? a.data.published_at);
  const updB = Date.parse(b.data.updated_at ?? b.data.published_at);
  const updDiff = updB - updA;
  if (updDiff !== 0) return updDiff;

  return a.data.slug.localeCompare(b.data.slug);
}

export function isTemplateSlug(slug: string): boolean {
  return slug.startsWith('_') || /(?:^|-)template(?:-|$)/i.test(slug);
}

export async function getPublishedPosts(): Promise<BlogEntry[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft && !isTemplateSlug(data.slug));
  return posts.sort(comparePostsNewestFirst);
}
