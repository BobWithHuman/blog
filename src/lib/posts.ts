import { getCollection, type CollectionEntry } from 'astro:content';

import { href, type Locale } from './locale';
import { englishPosts } from './english-posts';

export { href };

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts show up in `astro dev` only; hidden posts nowhere. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => !data.hidden && (import.meta.env.DEV || !data.draft));
  return posts.map((post) => {
    const translation = locale === 'en' ? englishPosts[post.id] : undefined;
    return translation ? { ...post, data: { ...post.data, ...translation, decisions: translation.decisions ?? [] } } : post;
  }).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const postHref = (post: Post, locale: Locale) => href(`posts/${post.id}/`, locale);

export const authorHref = (id: string, locale: Locale) => href(`authors/${id}/`, locale);

export const tagSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, '-');

export const tagHref = (tag: string, locale: Locale) => href(`tags/${tagSlug(tag)}/`, locale);

export function formatDate(date: Date, locale: Locale): string {
  if (locale === 'en') {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'Asia/Seoul' }).format(date);
  }
  const parts = new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Seoul',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get('year')}. ${get('month')}. ${get('day')}.`;
}

/** Rough minutes to read: Korean prose runs about 500 characters a minute. */
export function readingMinutes(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, '').replace(/<[^>]+>/g, '');
  return Math.max(1, Math.round(text.length / 500));
}

export function tagCounts(posts: Post[]): { tag: string; count: number }[] {
  const counts = new Map<string, { tag: string; count: number }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const key = tagSlug(tag);
      const entry = counts.get(key) ?? { tag, count: 0 };
      entry.count += 1;
      counts.set(key, entry);
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
