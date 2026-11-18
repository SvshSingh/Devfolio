# Sourav Singh — Portfolio

A fast, accessible developer portfolio built with **Next.js 14 (App Router)**, TypeScript, and `next-themes`. Dark by default with a light-mode toggle, scroll-reveal animations, a cursor spotlight, and a hero "signal" panel — no heavy UI libraries.

## Tech

- Next.js 14 · React 18 · TypeScript
- `next-themes` for the dark/light toggle (dark is the default)
- Plain CSS design system (`app/globals.css`) — CSS custom properties, no Tailwind build step
- Google Fonts: Sora (display), Inter (body), JetBrains Mono (mono)

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

## Make it yours

Everything you'll likely want to edit lives in a few obvious places:

| What | Where |
| --- | --- |
| Hero terminal card | **`app/components/HeroVisual.tsx`** — the command output and the three headline metrics shown beside the intro. |
| Social preview image | **`public/og.png`** (1200×630) — update the numbers on it whenever the metrics above change. |
| Résumé PDF | Replace **`public/resume.pdf`** (already contains your CV). |
| Text / links / projects | **`app/page.tsx`** — email, GitHub, LinkedIn, LeetCode are constants at the top. |
| Colors & fonts | **`app/globals.css`** `:root` (dark) and `:root[data-theme="light"]` (light). |
| Site URL / SEO | **`app/layout.tsx`** — update the `SITE` constant after you pick a domain. |

## Deploy to Vercel (2 minutes)

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/SvshSingh/portfolio.git
   git push -u origin main
   ```
2. Go to **vercel.com → New Project → Import** your repo.
3. Framework preset is auto-detected as **Next.js** — no settings to change. Click **Deploy**.
4. (Optional) Add a custom domain under **Project → Settings → Domains**, then update `SITE` in `app/layout.tsx`.

That's it — Vercel builds and hosts it, and every `git push` redeploys.
