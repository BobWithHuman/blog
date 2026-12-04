import type { Locale } from '../../lib/locale';
import { getPosts, type Post } from '../../lib/posts';

export async function getStaticPaths(locale: Locale) {
  const all = await getPosts(locale);
  // Dev log posts page through each other by week; the rest through each other by date
  const logs = all.filter((p) => p.data.week != null).sort((a, b) => b.data.week! - a.data.week!);
  const rest = all.filter((p) => p.data.week == null);
  const pages = (list: Post[]) =>
    list.map((post, i) => ({ params: { id: post.id }, props: { post, newer: list[i - 1], older: list[i + 1] } }));
  return [...pages(logs), ...pages(rest)];
}
