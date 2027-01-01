# DESIGN-BINDING.md — TensAI Website

How this site uses the design system in `.claude/skills/tensai-design/`.

## Logo

Everything is generated from the vector files in the design system:

| File | Source | Used in |
|---|---|---|
| `public/brand/enso.webp` | `icon-black.svg`, trimmed | Homepage hero |
| `public/brand/enso-small.webp` | same | Header, footer |
| Letter outlines in `src/components/Logo.tsx` | `logo-lockup-black.svg` | Header, footer |
| `src/app/icon.svg`, `favicon.ico` | `enso.webp`, transparent. The SVG turns white in dark mode | Browser tabs |
| `src/app/apple-icon.png` | `icon-black.svg` on white, because iOS fills transparency with black | Home screens |
| `src/app/opengraph-image.png` | `logo-lockup-black.svg` | Link previews |

The images are used as CSS masks filled with `currentColor`, so one file covers
light and dark surfaces. The design system only ships a stacked lockup. The
horizontal version in the header puts the same mark and letters side by side.

## Tokens

Declared in `src/app/globals.css` and mapped to Tailwind utilities (`text-ink`,
`bg-surface`, `border-line`). Brand constants never change with the theme; only
semantic roles do.

Additions that are not in the design system:

- `--dur-reveal` (800ms) and `--dur-draw` (1600ms). The system caps UI motion at
  500ms and the enso at 1.2s. These two are slower, for scroll entrances and the
  brush only.
- White page, black logo and text, neutral greys. The owner chose these over the
  off-white and midnight in the system.
- Dark theme values. The system ships none.

## Type

Montserrat for display, Inter for text, JetBrains Mono for placeholders, all
through `next/font`. The letters in the logo are not Montserrat, which is why
the logo is never typed.

## Motion

| What | How |
|---|---|
| Enso draws itself once | Conic mask over a bitmap, CSS only |
| Hero text | `.rise`, CSS only, does not wait for JavaScript |
| Scroll entrances | `<Reveal>`, one shared IntersectionObserver |
| Stand-in product animations | `.demo-bar`, CSS only, plays once when in view |
| Product walkthrough | Sticky stage; one IntersectionObserver picks the active step |
| Product window lifts on hover | `transform` transition |
| Page changes | React `<ViewTransition>`; product names morph into page titles |
| Theme change | View transition crossfade |

All of it is off under `prefers-reduced-motion: reduce`.
