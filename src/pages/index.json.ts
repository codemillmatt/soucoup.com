import type { APIRoute } from 'astro';
import { getPosts, isoDate, plainText, postUrl, summary } from '../lib/posts';

// Search index read by /js/search.js. Same shape as the old Hugo index.json.
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const entries = posts.map((post) => ({
    title: post.data.title,
    permalink: postUrl(post),
    summary: summary(post),
    content: plainText(post.body ?? ''),
    date: isoDate(post.data.date),
    tags: post.data.tags,
  }));
  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
