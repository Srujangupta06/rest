# restaurant-temp

Public marketing website template for restaurants (Next.js App Router). Demo brand: **Northpine Kitchen** (Seattle).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run lint` — ESLint

## Swap the brand

Almost all restaurant-specific content lives in config files:

1. **`src/lib/site.ts`** — name, tagline, city, address, hours, CTAs, story, hero image, social links, optional pack content, and **feature flags**
2. **`src/lib/menu.ts`** — menu categories and dishes (`featured: true` for homepage signatures)
3. **`src/app/globals.css`** — design tokens (`--np-bg`, `--np-ink`, `--np-accent`, fonts)

### Feature flags

Optional homepage/nav packs default to **off**. Flip flags in `site.flags`:

| Flag | Effect |
|---|---|
| `showChef` | Chef section (home + about) |
| `showGallery` | Gallery / experience grid |
| `showReviews` | Reviews + awards strip |
| `showEvents` | Events teaser + `/events` route + nav link |
| `showInstagram` | Instagram strip |
| `showNewsletter` | Newsletter signup stub |
| `showOrderOnline` | Order Online CTA (needs `orderOnlineUrl`) |

### Images

Remote Unsplash URLs are allowed via `next.config.ts`. Replace with your own files under `public/images/` and point `src` paths there when ready.

## Architecture

See [`docs/MASTER_PLAN.md`](docs/MASTER_PLAN.md) for phases, homepage composition, and agent rules. Coding conventions live in `AGENTS.md`.

## Notes

- Reservation and newsletter forms are **stubs** (client-side validation only).
- `/events` returns 404 while `showEvents` is false.
