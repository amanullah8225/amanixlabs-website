# amanixlabs.com

Public website for **Amanix Labs**, an independent product studio building
GoalZen, NestMarks, SiteChek and NeelGhuri.

- [`ROADMAP.md`](ROADMAP.md) — the 2026 → 2031 studio plan
- [`CHECKLIST.md`](CHECKLIST.md) — launch checklist for this site
- [`docs/WEBSITE_PROMPT.md`](docs/WEBSITE_PROMPT.md) — reusable prompt for
  iterating on the site with Claude
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — log of hosting, deploy and repo
  decisions

## Stack

Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · Cloudflare Workers

## Develop

```bash
pnpm install
pnpm dev
```

Content lives in [`lib/products.ts`](lib/products.ts) and
[`app/page.tsx`](app/page.tsx). Design tokens are in
[`app/globals.css`](app/globals.css).

## Deploy

The site is a static export (`out/`) served by the static-assets-only
Cloudflare Worker `amanixlabs` (see [`wrangler.jsonc`](wrangler.jsonc)), with
`amanixlabs.com` and `www.amanixlabs.com` as custom domains. Deploys are
manual for now:

```bash
pnpm build && npx wrangler deploy
```

Repo: [github.com/amanullah8225/amanixlabs-website](https://github.com/amanullah8225/amanixlabs-website)
