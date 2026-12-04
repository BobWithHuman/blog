import type { Locale } from '../../lib/locale';
import { getPosts, tagCounts, tagSlug } from '../../lib/posts';

export async function getStaticPaths(locale: Locale) {
  const posts = await getPosts(locale);
  return tagCounts(posts).map(({ tag }) => ({
    params: { tag: tagSlug(tag) },
    props: { tag, posts: posts.filter((p) => p.data.tags.some((t) => tagSlug(t) === tagSlug(tag))) },
  }));
}
