# Decisions log

Infra and process decisions for amanixlabs.com, newest first. Add an entry
whenever hosting, deploys, domains or the repo setup change.

## 2026-12-08 — Repo renamed, Vercel removed, deploys stay manual

- **Repo renamed** from `amanullah8225/amanixlabs` to
  `amanullah8225/amanixlabs-website`. GitHub redirects the old URLs, but
  update any local remotes:
  `git remote set-url origin https://github.com/amanullah8225/amanixlabs-website.git`.
  The repo's "website" link now points to https://amanixlabs.com.
- **Old Vercel project `amanixlabs` deleted** by Aman. It was no longer
  serving traffic, and its GitHub integration marked every commit with a
  failing "Account is blocked" check. Commits from before the deletion
  keep that red status; new commits don't get it.
- **Deploys stay manual**, run by Aman from his Mac:
  `pnpm build && npx wrangler deploy`. Aman chose not to set up auto-deploy
  on push to `main` (Workers Builds or a GitHub Action).
- Docs (README, CHECKLIST, ROADMAP, WEBSITE_PROMPT) updated from Vercel to
  Cloudflare in #1.

## 2026-11-21 — Moved hosting from Vercel to Cloudflare Workers

- The site is a Next.js static export (`output: "export"` → `out/`), served
  by the static-assets-only Cloudflare Worker `amanixlabs` (see
  `wrangler.jsonc`). No Worker code runs.
- `amanixlabs.com` and `www.amanixlabs.com` are Worker custom domains.
  Cloudflare manages their DNS records in the zone. The old Vercel CNAMEs
  were deleted.
- This matches how nestmarks.com and goalzen.app are hosted.
