# TensAI · React template

Vite + React 18 scaffold pre-wired with the TensAI brand tokens.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## What's pre-wired

- **Tokens** — `public/tokens.css` is a copy of `tokens/colors_and_type.css`. Imported in `src/styles.css` as `/tokens.css` so it's served at the root.
- **Brand assets** — `public/icon-black.svg` is a copy of the enso mark.
- **Components** — `Nav`, `Hero`, `Footer` in `src/components/` follow the **reserved-violet** rule out of the box: violet appears only on the primary CTA + brand mark.

## When tokens or assets change

If the design system updates upstream, re-copy:

```bash
cp ../../tokens/colors_and_type.css public/tokens.css
cp ../../assets/logos/icon-black.svg public/
# (and any other logos / assets you use)
```

For long-running projects, consider a small `scripts/sync-design-system.sh` that automates this.

## Adding sections

Reference `references/website/` (in the design-system root) for patterns:
- `FeatureGrid.jsx` — 3-column features
- `Showcase.jsx` — dark section with a product preview
- `Pricing.jsx` — three-tier pricing
- `CTA.jsx` — full-bleed black CTA with the enso watermark
- `Footer.jsx` — multi-column footer

Lift the structure, keep the tokens, follow the rules in the root `SKILL.md`.

## Tech choices

- **Vite** for the dev server and build. Fast and stack-portable — easy to migrate to Next.js, Astro, or Remix later.
- **React 18**, no TypeScript by default (add `@vitejs/plugin-react` works with `.tsx` if you want it).
- **No CSS framework** — inline styles + a small `styles.css` for buttons + tokens via `var(--…)`. This keeps the surface tiny and framework-portable. If you prefer Tailwind, CSS modules, or styled-components, swap in your preferred approach — the brand still lives in `tokens.css`.
