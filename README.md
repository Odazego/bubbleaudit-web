# BubbleAudit Landing

Public marketing site for [BubbleAudit](https://bubbleaudit.com) — the AI-powered audit tool for Bubble.io apps.

Static Next.js 16 site, deployed to Cloudflare Pages.

## Quick start

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # writes static export to ./out
```

Other scripts: `pnpm typecheck`, `pnpm lint`.

## Deploying to Cloudflare Pages

1. Push this repo to GitHub.
2. In Cloudflare Pages, create a new project connected to the repo.
3. Build settings:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `pnpm build`
   - Output directory: `out`
   - Node version: 20+
4. Environment variables (currently unused placeholders — set them empty or with real values once backend ships):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Custom domain: point `bubbleaudit.com` at the Pages project.

## Routes

Public:

- `/` — home
- `/pricing`
- `/how-it-works`
- `/privacy` — rendered from `privacy.md`
- `/terms` — rendered from `terms.md`

Shells (decorative until backend ships):

- `/auth/callback` — magic-link landing
- `/success` — post-checkout landing

Reserved for the future (placeholder READMEs only):

- `/app/*` — authenticated Pro dashboard
- `/r/<id>` — report viewer

The waitlist form on `/` and `/pricing` is decorative — submissions don't go anywhere yet.

## Stack notes

- Next.js 16, App Router, static export (`output: 'export'`)
- TypeScript strict
- Tailwind CSS v4 (brand tokens via CSS `@theme` in `app/globals.css`)
- shadcn/ui primitives under `components/ui/`
- Inter font self-hosted via `@fontsource/inter` (no Google Fonts CDN)
- Zero third-party JavaScript — no analytics, no tracking, no PostHog

## Brand assets

Logos and icons are copied (not symlinked) from the extension repo at `bubbleaudit-extension/files/`. If the brand changes there, re-copy. They live under `public/` and `public/icons/`.
