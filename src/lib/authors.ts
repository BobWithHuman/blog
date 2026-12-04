import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './locale';
import raw from '../content/authors.json';

export type Author = CollectionEntry<'authors'>;

const order = new Map(raw.map((a, i) => [a.id, i]));

/** Team members in the order they appear in authors.json. */
export async function getTeam(): Promise<Author[]> {
  const authors = await getCollection('authors', ({ data }) => data.team);
  return authors.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

export function authorName(author: Author, locale: Locale): string {
  return locale === 'en' && author.id === 'withhuman' ? 'WithHuman Team' : author.data.name;
}
