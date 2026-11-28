import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'WithHuman 기술 블로그',
    description: 'AI 코딩 에이전트의 의도하지 않은 도구 호출을 실행 전에 막는 보안 엔진, WithHuman 팀의 연구와 엔지니어링 기록',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post),
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>ko</language>',
  });
}
