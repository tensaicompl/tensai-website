@AGENTS.md

# CLAUDE.md — TensAI Website

## Project Overview
Company website of TensAI, an AI startup that made AgentVan, qAgent Platform and No-Merger. Built with Next.js 16 App Router, TypeScript, Tailwind CSS 4.

The earlier "framework" site (AI Map, Spine, Groundwork, Operating Model, Craft, Reusables and all diagrams) was removed on purpose. Do not bring it back. Six of its articles live on as blog posts.

## Local only
This repo has no git remote on purpose. Do not add one, push, or deploy unless the owner asks.

## Key Commands
- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run lint` — ESLint
- `npx tsc --noEmit` — Type check

## Content Rules
- Never invent product descriptions, metrics, customers, quotes or team facts. If something is unknown, use `<Placeholder>`.
- Product content lives only in `src/lib/products.ts`. Empty fields render as placeholders.
- Main message (the owner's wording): "We help enterprises unlock the value of AI". We are practitioners and builders, and we focus on outcomes. Never use the word "hype" in site copy.
- Voice: warm and confident, like a person talking to a client. Avoid both flat, literal sentences and buzzwords. British spelling. No em dashes in page copy.
- Site URL and contact email live in `src/lib/site.ts`.
- Blog posts are MDX in `content/blog/` (`title`, `excerpt`, `date`). Link every outside fact to a source that was checked. Do not mention the old framework. New posts are professional and impersonal in tone, and passive forms are welcome. Launch topics and open questions are in `content/blog-plan.md`.
- Legal text is MDX in `content/privacy.mdx` and `content/terms.mdx`.

## Brand Rules (MUST follow)
1. White pages (`#FFFFFF`), black logo and black headlines. The owner chose this over the off-white and midnight in the design skill.
2. Buttons are black (`.btn-solid`) or outlined (`.btn-outline`). Violet (#6D28D9) is only the focus ring.
3. Enso is the only ornament: no gradients, blobs, illustrations
4. No emoji, no exclamation marks, no hype ("Unleash", "Supercharge")
5. Brand name always "TensAI" — capital T, lowercase ens, capital AI
6. Logo only through `src/components/Logo.tsx`. Never set the logo in live text.

## Route Structure

| Route | File |
|---|---|
| `/` | `src/app/page.tsx` |
| `/products` | `src/app/products/page.tsx` |
| `/products/[slug]` | `src/app/products/[slug]/page.tsx` |
| `/blog`, `/blog/[slug]` | `src/app/blog/` (reads `src/lib/blog.ts`) |
| `/about` | `src/app/about/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| `/legal/privacy`, `/legal/terms` | `src/app/legal/*/page.tsx` |
| `/api/contact` | `src/app/api/contact/route.ts` (sends through Resend) |

Old framework URLs redirect in `next.config.ts`: to the matching blog post if there is one, otherwise to `/`.

## Important Patterns
- `SiteNav` and `SiteFooter` are in the root layout. Each page wraps its content in `<Page>`, which provides the page transition.
- Keep pages quiet: three type sizes (`.title`, `.heading`, `.lead`) plus `.display` for the homepage headline only, hairlines, and `.split` for a label beside a list.
- Every hairline list uses `.rows` and `.row`: equal row heights, content centred vertically, one shared first-column width. Do not set row sizes per list.
- Product animations are stand-ins for now: `<DemoPlaceholder>` inside `<Window>`. The product page uses `<Walkthrough>`, which keeps one animation in place while the steps scroll. Real animations replace the `demo` of each step.
- Tokens, shared classes and all motion are in `src/app/globals.css`. See `DESIGN-BINDING.md`.
- Animate only `opacity` and `transform`, inside `prefers-reduced-motion: no-preference`. Use `<Reveal>` for scroll entrances, but never on text lists.
- Theme is `data-theme` on `<html>`, set by the inline script in `layout.tsx` before first paint.
- `params` is a Promise — always `await params` in dynamic routes.
- Server components by default; "use client" only where interactivity is needed.
