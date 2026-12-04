import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from './posts';
import { href, siteCopy, type Locale } from './locale';

export async function feed(context: APIContext, locale: Locale) {
  const posts = await getPosts(locale);
  return rss({
    title: siteCopy[locale].name,
    description: siteCopy[locale].description,
    site: new URL(href('', locale), context.site),
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post, locale),
      categories: post.data.tags,
    })),
    customData: `<language>${locale}</language>`,
  });
}
