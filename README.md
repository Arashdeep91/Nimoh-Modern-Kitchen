# Nimoh – Modern Indian Kitchen & Providore

React + TypeScript + Vite + Framer Motion landing page.

```bash
npm install
npm run dev      # local dev
npm run build    # typecheck + production build
```

## Editing content
- `src/data/content.ts` – business info, hours, social links, dishes, prices, dietary tags, gallery, reviews.
- Photos: put files in `public/images/` (`hero.jpg`, `story.jpg`, `dishes/<dish-id>.jpg`). Missing photos show a branded fallback tile.
- Business details, hours, socials, story, menu, prices and allergen codes are sourced from nimoh.com.au (menu PDF, 16 Dec 2026). Dishes with no printed description show none.
- The official site has no food photography, so dish photos are still to be supplied.

## Backend (planned)
`src/lib/repository.ts` is the only data boundary. Set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (see `.env.example`) to read dishes and reviews from Supabase; schema and RLS in `supabase/schema.sql`. Booking/ordering hooks are stubbed in `integrations`.

## Publishing (GitHub Pages)
Merge to `main`; `.github/workflows/deploy.yml` builds and deploys. One-time setup: repo **Settings → Pages → Source: GitHub Actions**. Live at `https://arashdeep91.github.io/Nimoh-Modern-Kitchen/`. For a custom domain build with `VITE_BASE=/`.
