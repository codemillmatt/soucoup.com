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

/** URL-safe topic slug: ".NET" -> "dotnet", "C#" -> "csharp". */
export function topicSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/#/g, 'sharp')
    .replace(/\./g, 'dot')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function topicUrl(tag: string): string {
  return `/topics/${topicSlug(tag)}/`;
}

/** Every tag on a published post, with how many posts use it, most used first. */
export async function getTopics(): Promise<{ name: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const post of await getPosts()) {
    for (const tag of post.data.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** The post's deck: its description, or its summary when it has none. */
export function deck(post: Post): string {
  return post.data.description ?? summary(post);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
