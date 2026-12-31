# TensAI Website 2

The company website of TensAI, a startup that helps enterprises unlock the value of AI. It introduces the company and its
three products (AgentVan, qAgent Platform and No-Merger), and has a blog.

This repo is local only for now. It has no remote and is not deployed.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 with the TensAI design tokens

## Getting started

```bash
npm install
npm run dev
```

## Filling in the placeholders

Missing content is shown on the site as small grey text that starts with
"Placeholder:". To replace it:

| Content | Where |
|---|---|
| Product description, link, screenshot, features | `src/lib/products.ts` |
| Main product animation | `src/components/ProductFrame.tsx` |
| Animation for each feature | `steps` in `src/app/products/[slug]/page.tsx` |
| Customer result and quote | "Results" in `src/app/page.tsx` |
| Public contact email | `CONTACT_EMAIL` in `src/lib/site.ts` |
| Company story, founding year, location, team | `src/app/about/page.tsx` |

Screenshots go in `public/`, ideally at 1600 x 1000. Once a product has a `url`,
the main button on its page changes to "Visit <product>".

## Writing a blog post

Add `content/blog/<slug>.mdx` with this frontmatter. The post appears on `/blog`,
and the three newest appear on the homepage.

```mdx
---
title: "Title"
excerpt: "One or two sentences."
date: "2026-05-24"
---
```

Markdown, tables and `<Callout title="...">` work in the text.

## Contact form

Messages are sent through [Resend](https://resend.com). Until these variables
are set, the form tells visitors that their message was not sent.

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Inbox that receives the messages |

Set `NEXT_PUBLIC_SITE_URL` when the site moves to its own domain. It is used for
the sitemap and link previews.
