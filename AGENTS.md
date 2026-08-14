<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# restaurant-temp

Reusable **restaurant marketing template** (Next.js App Router). Goal: communicate brand, menu preview, location/hours, and a clear reservation/contact path — not a booking SaaS or admin dashboard unless explicitly asked.

## Master plan

Follow **`docs/MASTER_PLAN.md`** for product scope, architecture, homepage composition, and phased delivery. When the user asks to build something, use that plan as the source of truth (next incomplete phase unless they name a phase or pack).

## Current stack (installed)

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`@import "tailwindcss"` in `src/app/globals.css`)
- Fonts: Geist + Geist Mono via `next/font` in `src/app/layout.tsx` (change only when establishing brand fonts)
- Lucide React for icons

Do not add libraries (animation, form libs, CMS clients) unless the task clearly needs them.

## Current layout

```
src/app/
  layout.tsx
  page.tsx
  globals.css
public/
```

When building features, grow into:

```
src/app/            # menu/, about/, contact/ as needed
src/components/
  layout/           # Navbar, Footer
  sections/         # homepage sections
  ui/               # shared primitives (Button, etc.)
src/lib/            # site config, helpers
src/types/
public/images/
```

Create folders only when adding real files. Prefer a single `src/lib/site.ts` (name, city, cuisine, hours, nav, phone, address) over scattering hardcoding across components.

## Product scope (MVP)

Pages: Home, Menu, About, Contact. Reservations stub on `/contact` (`#reserve`) until a real API exists.

Homepage core (one job per section):

1. Header
2. Hero (brand-first, full-bleed visual)
3. Story / about teaser
4. Signature / featured dishes
5. Menu preview
6. Proof (reviews or awards) only when enabled + content exists
7. Visit — hours + location CTA
8. Footer

Do **not** add gallery, chef, events, Instagram, or newsletter unless requested (Phase 3 packs; flags default off).

## Coding rules

- TypeScript, functional components, Server Components by default; `"use client"` only for real interactivity.
- Use `next/link` for internal navigation, `next/image` for images, metadata API for SEO.
- Reuse existing components and tokens before inventing new ones.
- No drive-by refactors; no architecture changes without asking.
- Avoid `any`; never hardcode secrets; never commit `.env*` files.
- Keep changes focused on the requested feature; preserve existing behavior.

## Design system

Define color/font tokens in `globals.css`. For layout width and horizontal padding, edit **`src/components/layout/Container.tsx`** (`containerClassName`) — do not scatter `px-*` gutters.

Direction: premium, calm, food-forward, mobile-first. First viewport = brand + one headline + one short line + one CTA group + one dominant image.

Avoid: dashboard density, card-heavy heroes, purple/glow defaults, generic AI cream+terracotta+serif clichés unless the brand explicitly chooses that look. Prefer subtle, purposeful motion (2–3 intentional moments); respect `prefers-reduced-motion`.

## Images & accessibility

- Prefer real restaurant/dish imagery; meaningful `alt` text always.
- Semantic HTML, labeled form controls, keyboard-friendly nav, sufficient contrast.

## Forms & data

Stub reservation/contact UI with validation, loading, success/error states, and duplicate-submit prevention. Do not invent backends, fake APIs, or third-party booking integrations unless asked.

## SEO

Each important page: unique title + description, sensible heading hierarchy, Open Graph when relevant. Use restaurant/city keywords naturally — no stuffing.

## Commands

- `npm run dev` — development
- `npm run build` — production build
- `npm run lint` — ESLint

## Definition of done

Works correctly, responsive (mobile-first), accessible basics met, no TypeScript/ESLint errors, no unnecessary dependencies, existing functionality still works.
