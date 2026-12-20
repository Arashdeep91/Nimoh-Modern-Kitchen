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
- Nothing is invented: unset prices, hours, reviews and founder details show neutral placeholders.

## Backend (planned)
`src/lib/repository.ts` is the only data boundary. Set `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` (see `.env.example`) to read dishes and reviews from Supabase; schema and RLS in `supabase/schema.sql`. Booking/ordering hooks are stubbed in `integrations`.
