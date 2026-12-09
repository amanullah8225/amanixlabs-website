# amanixlabs.com — Launch checklist

Owner key: **Aman** · **Claude** · **both**

Live dashboard: https://claude.ai/artifact/B45NhPtYJJTgwZy4Hg22UC

## Repo & infra
- [x] Scaffold Next.js 16 + Tailwind 4 site — Claude
- [x] Landing page v1 (hero, products, principles, founder, contact) — Claude
- [x] SEO basics: metadata, sitemap, robots — Claude
- [x] Services section: web, mobile, AI, data — Claude
- [x] Connect the Vercel project to the GitHub repo (pushes to `main` deploy) — Claude
- [x] Link iamanullah.com from the Founder section — Claude
- [x] Create GitHub org `AmanixLabs` — Aman
- [x] Create `amanullah8225/amanixlabs` (now `amanixlabs-website`) and push — both
- [x] Transfer goalzen, neelghuri, site-check, nest-marks, plan repo into the org — Claude
- [x] Create Vercel project `amanixlabs` — Claude
- [x] First production deploy (aliased to amanixlabs.com, waiting on DNS) — Aman
- [x] Install the Vercel GitHub app on the AmanixLabs org so pushes deploy — Aman
- [x] Add amanixlabs.com + www redirect to the Vercel project — Claude
- [x] Move hosting off Vercel to the Cloudflare Worker `amanixlabs` (custom domains own DNS) — Claude
- [x] Rename repo to `amanullah8225/amanixlabs-website` — Claude
- [ ] Auto-deploy to Cloudflare on push to `main` (Workers Builds or a GitHub Action) — both
- [ ] Delete the old Vercel project `amanixlabs` once Cloudflare is confirmed — Aman

## Content
- [ ] Confirm product taglines/descriptions in `lib/products.ts` — Aman
- [ ] Decide spelling: SiteCheck (repo) or SiteChek — Aman
- [x] Status badges: GoalZen and NestMarks shown as Live (Aman, 2026-12-09: fully live) — Aman
- [x] Founder paragraph: Aman Ullah — Aman
- [ ] Set up hello@amanixlabs.com mailbox — Aman
- [ ] OG image (1200×630) in `public/og.png` — Claude
- [ ] Favicon + logo SVG in `public/` and `brand/` — Claude

## Legal & trust
- [ ] Privacy policy page — Claude (draft), Aman (review)
- [ ] Legal entity name in footer once registered — Aman
- [ ] Cookie-free analytics (Plausible) — Claude

## Later
- [ ] Per-product pages (`/goalzen`, `/nestmarks`, `/sitecheck`, `/neelghuri`) — Claude
- [ ] Changelog / yearly letters section — both
- [ ] Studio status page link — Claude
