# Optic Docs

Documentation site for [`product-repo`](../product-repo) (Optic by Infrasity). Companion to [`infrasity-docs`](../infrasity-docs), which documents the Content Hub product.

Next.js 16 (App Router) · Fumadocs 16 (`fumadocs-ui`, `fumadocs-mdx`) · Tailwind CSS v4 · Geist.

## Run it

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build (also type-checks the MDX)
pnpm typecheck
```

Node 20+.

## Layout

```
content/docs/          MDX source. One folder per top-level tab.
  index.mdx            /docs hub
  get-started/         what Optic is, quickstart, core concepts
  product/             dashboard pages (Monitor, Market, Settings)
  integrations/        GSC, GA4, Slack, CMS content sources
  mcp/                 MCP server: overview, connect, tool catalog
src/app/(home)/        landing page (/)
src/app/docs/          docs shell (Fumadocs docs layout, section tabs on top)
src/app/og/            per-page Open Graph images
src/app/llms*.{txt,mdx}  llms.txt, llms-full.txt and per-page raw markdown (`/docs/<page>.mdx`)
src/components/        MDX components, logo, home sections
src/lib/source.tsx     content loader, Lucide icon resolver, sidebar badges
```

## Writing pages

Every page starts with frontmatter:

```mdx
---
title: Clusters
description: One plain-text sentence, used as the page intro, meta description and search snippet.
icon: Boxes          # optional, a Lucide icon name
badge: Alpha         # optional: Alpha | Beta | New | Internal (shown in the sidebar and title)
---
```

Sidebar order and group labels live in each folder's `meta.json`. A folder with `"root": true` becomes a tab in the navbar; `"---Group---"` entries render as small uppercase group labels.

Components available in MDX (no imports needed):

| Component | Use |
| --- | --- |
| `<Callout type="info\|warn\|error\|success\|idea">` | Notes and gotchas |
| `<Steps><Step>### Title ...</Step></Steps>` | Numbered procedures |
| `<Tabs items={[...]}><Tab value="...">` | Alternatives (client, OS, package manager) |
| `<Cards><Card icon="Rocket" title href description /></Cards>` | Link grids; `icon` is a Lucide name |
| `<Accordions><Accordion title="...">` | FAQ and troubleshooting |
| `<Files><Folder name defaultOpen><File name /></Folder></Files>` | Directory trees |

In prose, wrap anything with `{ }` or `< >` in inline code, or MDX will try to parse it.

## Theme

Neutral black/white with one accent, in the style of Vercel, Resend and Anthropic docs: hairline borders, no glows or shadows, search at the top of the sidebar, a sticky section-tab bar, a "Copy page" split button on every page. Design tokens are CSS variables in `src/app/globals.css` (`--color-fd-*` are Fumadocs' own; the rest are ours). The accent is Optic blue (`#2f55e4` light / `#86a0ff` dark), used for active state and a few links only. Home page styles are in `src/app/(home)/home.css`.

## Search, LLM access

- Search is Fumadocs' built-in Orama search at `/api/search` (⌘K).
- Every page has *Copy Markdown* and *Open* actions backed by `/docs/<page>.mdx`.
- `/llms.txt` and `/llms-full.txt` expose the whole site as plain text.

## Deploy

Standard Next.js app. On Vercel: framework Next.js, root directory `.`, no required environment variables. Set `NEXT_PUBLIC_SITE_URL` to the public origin so Open Graph image URLs are absolute.

## Keeping docs honest

These docs describe what a customer sees in the product, checked against the `product-repo` code. Keep them user-facing: UI labels, what numbers mean, worked examples. No file paths, API routes or env vars.
