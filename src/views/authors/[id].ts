import type { Locale } from '../../lib/locale';
import { getTeam } from '../../lib/authors';
import { getPosts } from '../../lib/posts';

export async function getStaticPaths(locale: Locale) {
  const posts = await getPosts(locale);
  const team = await getTeam();
  return team.map((author) => ({
    params: { id: author.id },
    props: { author, posts: posts.filter((p) => p.data.week == null && p.data.authors.some((a) => a.id === author.id)) },
  }));
}
