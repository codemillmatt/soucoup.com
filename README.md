# Matt Soucoup

A personal blog built with [Astro](https://astro.build) and hosted on Cloudflare (Workers static assets, built by Workers Builds on every push to `main`).

## Local development

Needs Node.js 22.12 or newer.

```bash
git clone https://github.com/codemillmatt/soucoup.com.git
cd soucoup.com
npm install
npm run dev      # http://localhost:4321, drafts included
npm run build    # production build in ./dist, drafts left out
```

## Writing a post

Add a Markdown file to `src/content/posts/`. The file name becomes the address: `my-post.md` is published at `/posts/my-post/`.

```markdown
---
title: "Your post title"
date: 2027-01-05
description: "One sentence that shows under the title and in lists."
tags: ["Management"]
draft: true
---

The opening paragraph.

<!--more-->

The rest of the post.
```

- `draft: true` keeps a post off the live site. Remove it, or set it to `false`, to publish.
- Text before `<!--more-->` is the summary used in the RSS feed and search. Without it, the first 70 words are used.
- Each tag gets its own topic page and a filter pill on the home page.
- `headerSketch: "images/notebook-sketch.svg"` adds a decorative image under the title (optional).

## Where things live

- `src/styles/theme.css`: the whole look (colors, type, layout). Swap this file to change designs.
- `src/site.ts`: name, links, headshot and the Talks & courses tiles.
- `src/layouts/`, `src/components/`: page structure (header, hero, post list, bands, footer).
- `src/pages/`: routes. About text is in `src/pages/_about.md`; Talks & courses and Subscribe are Markdown pages.
- `src/pages/index.xml.ts`: the RSS feed, kept at `/index.xml` for existing subscribers.
- `src/pages/index.json.ts`: the search index read by `public/js/search.js`.
- `public/_redirects`: old Hugo addresses (`/talks/`, `/courses/`) sent to their new home.
- `wrangler.jsonc`: Cloudflare deploy settings.

## Deploying on Cloudflare

In the Cloudflare dashboard, Workers & Pages, create an application from this repository:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

Pull requests get their own preview address. Add `soucoup.com` as a custom domain on the Worker once the domain's DNS is on Cloudflare.
