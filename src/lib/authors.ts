import { getCollection, type CollectionEntry } from 'astro:content';
import raw from '../content/authors.json';

export type Author = CollectionEntry<'authors'>;

const order = new Map(raw.map((a, i) => [a.id, i]));

/** Team members in the order they appear in authors.json. */
export async function getTeam(): Promise<Author[]> {
  const authors = await getCollection('authors', ({ data }) => data.team);
  return authors.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}
