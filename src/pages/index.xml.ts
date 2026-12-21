import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postUrl, summary } from '../lib/posts';

// Kept at /index.xml, the address Hugo used, so existing RSS subscribers keep working.
export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Matt Soucoup',
    description:
      "Matt Soucoup on the developer's place in an agentic coding future, with practical .NET and C#.",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description ?? summary(post),
      link: postUrl(post),
      categories: post.data.tags,
    })),
    customData: '<language>en-us</language>',
  });
}
