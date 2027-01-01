# Templates

Minimal starter scaffolds for new TensAI projects. Pick the one that matches your stack — Claude Code will copy and extend it.

| Folder | What you get | Best for |
|---|---|---|
| `vanilla/` | Single self-contained `.html` file with brand tokens linked, nav + hero + footer skeleton, no build step. | Quick prototypes, single-page sites, landing pages, microsites. Easy to migrate to any framework later. |
| `react/` | Vite + React 18 + Tailwind-free CSS modules using the brand tokens. Includes nav + hero + footer. | Production marketing sites, Next.js precursor, apps that will grow. |

## How to use

When asking Claude Code to build something new, point at the template you want:

> Build a marketing landing page for TensAI's enterprise tier. Start from `templates/vanilla/landing-page.html` and extend it. Keep the brand rules in `SKILL.md`.

Or:

> Build a product marketing site using `templates/react/`. Add a pricing page, a features page, and a contact form. Use the components in `references/website/` as patterns.

Templates are intentionally **minimal** — a few hundred lines max. They're meant to be a starting point, not a finished product.
