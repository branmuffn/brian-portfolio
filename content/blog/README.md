# Project write-ups

One file per project, shown at /blog/<file name>. `app/blog/posts.ts` reads these at build time (no markdown library).

## Front matter

```
---
title: Post title
subtitle: One sentence under the title.
project: Exact project title from app/content.ts
date: 2026-12-10
readMinutes: 8
hero: /projects/file.jpg | alt text | caption
links: Try it=https://... ; GitHub=https://...
stack: Next.js, Supabase, Vercel
---
```

## Body

- `## Heading`, `### Subheading`, paragraphs, `- ` lists, `1. ` lists, `> ` callouts (can hold lists).
- Inline: `**bold**`, `*italic*`, `` `code` ``, `[text](url)`. Links to other sites open in a new tab.
- Figures on their own line: `![alt](/blog/<slug>/file.jpg "caption")`. Images and diagrams live in
  `public/blog/<slug>/`. A `.mp4` plays as a muted loop and needs a `-poster.jpg` beside it (same name).
- Numbers: a `:::stats` block with one `value | label` per line, closed by `:::`.
- Tables: pipe tables. Code: fenced blocks with a language name.
- `[NEEDS BRIAN: question]` marks a gap only Brian can fill. It shows highlighted; fill it in before publishing.

Rules from CLAUDE.md apply: facts only, no em dashes, sample or mock data labelled as such.
