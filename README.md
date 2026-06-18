# Damien Gasparina

Personal website and blog built with Astro. The site is intentionally simple: static pages, MDX blog posts, and deployment on Cloudflare.

## Stack

- [Astro](https://astro.build/) for the website
- [MDX](https://mdxjs.com/) for blog posts
- [Cloudflare adapter](https://docs.astro.build/en/guides/integrations-guide/cloudflare/) for deployment
- Cloudflare Workers for hosting static output

## Project Structure

```text
src/
├── assets/              Static assets imported by Astro/MDX
├── blogs/
│   ├── index.astro      Blog listing
│   └── posts/           Blog posts in MDX
├── components/          Page-level components
├── layouts/
│   └── Layout.astro     Shared layout, navigation, and background scene
└── pages/               Astro routes
```

## Development

Install dependencies:

```sh
npm install
```

Start the dev server:

```sh
npm run dev
```

Build the static site:

```sh
npm run build
```

Preview a production build locally:

```sh
npm run preview
```

## Blog Posts

Blog entries live in the Astro content collection at `src/content/blog/*.mdx`.

Each post uses frontmatter:

```mdx
---
title: "Building This Website"
description: "How this website is designed with Astro, MDX blog posts, and static deployment on Cloudflare."
pubDate: 2026-06-18
tags:
  - Astro
  - MDX
  - Cloudflare
---

Post content starts here.
```

Routes are generated automatically from the file name. For example:

```text
src/content/blog/building-this-website.mdx
```

is published at:

```text
/blogs/building-this-website/
```

## Deployment

The project builds static output with Astro and deploys through Wrangler:

```sh
npm run deploy
```
