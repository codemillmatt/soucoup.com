import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts show up in `astro dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.PROD ? data.draft !== true : true,
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Turns Markdown into plain text, good enough for summaries and search. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/\*\*|__|\*|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** The text before `<!--more-->`, or the first 70 words, as Hugo did. */
export function summary(post: Post): string {
  const body = post.body ?? '';
  const marker = body.indexOf('<!--more-->');
  if (marker >= 0) return plainText(body.slice(0, marker));
  const words = plainText(body).split(' ');
  return words.length > 70 ? `${words.slice(0, 70).join(' ')}…` : words.join(' ');
}

export function hasMore(post: Post): boolean {
  const body = post.body ?? '';
  return body.includes('<!--more-->') || plainText(body).split(' ').length > 70;
}

/** Minutes to read at about 213 words a minute, Hugo's rate. */
export function readingTime(post: Post): number {
  const words = plainText(post.body ?? '').split(' ').filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 213));
}

export function postUrl(post: Post): string {
  return `/posts/${post.id}/`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
