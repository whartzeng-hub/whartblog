# HelloWhart

A bilingual personal space built with Astro, TypeScript, and MDX.

## Sections

- **Home** — an editorial overview of current interests and recent writing.
- **Blog** — public long-form posts stored as Markdown/MDX in `src/content/posts`.
- **Projects** — selected software, game, and research experiments.
- **Notes** — a private notebook entry point. Private content is not part of the public build; cross-device GitHub sync is not connected yet.
- **About** — profile and current interests.
- **Search** — client-side search over public posts only.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Content

Add a Markdown or MDX file under `src/content/posts/zh/` or `src/content/posts/en/`.

Required frontmatter:

```yaml
title: Example
description: A short summary.
pubDate: 2026-12-27
slug: example
lang: zh
category: NOTE
tags: [learning, ideas]
draft: false
```

## Deployment

The project is configured for GitHub Pages:

https://whartzeng-hub.github.io/whartblog/

GitHub Actions builds and deploys the site when changes are pushed to `main`.
