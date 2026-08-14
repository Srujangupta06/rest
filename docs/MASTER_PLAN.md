# restaurant-temp Master Plan

Source of truth for product scope, architecture, and phased delivery. Agents must follow this when building features.

## Product lock

- **What:** Public restaurant marketing template (brand, menu, story, visit, book/contact).
- **Not:** Booking SaaS, POS, CMS admin, auth, online ordering platform.
- **Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4. Follow Next APIs via `node_modules/next/dist/docs/` (see root `AGENTS.md`).
- **Demo brand (placeholder until replaced):** Northpine Kitchen — contemporary American, Seattle. Accent: deep teal-green on cool stone (not purple, not cream/terracotta cliché). Body: Geist. Display: Fraunces via `next/font`.
- **Reservations:** Stub form on `/contact` (`#reserve`). No separate `/reservations` route. No real booking API until explicitly requested.

## Architecture

```mermaid
flowchart TB
  siteTs["lib/site.ts"] --> layoutComp["Header / Footer"]
  siteTs --> sections["Home sections"]
  menuTs["lib/menu.ts"] --> signature["SignatureDishes"]
  menuTs --> menuPreview["MenuPreview"]
  menuTs --> menuPage["/menu page"]
  siteTs --> aboutPage["/about"]
  siteTs --> contactPage["/contact + form"]
  flags["feature flags"] --> optional["Chef Gallery Events Reviews Instagram Newsletter"]
```

### Target tree

```
src/app/
  layout.tsx
  page.tsx                 # compose core sections only
  menu/page.tsx
  about/page.tsx
  contact/page.tsx
  globals.css              # CSS variables / tokens
src/components/
  layout/Header.tsx, Footer.tsx
  sections/                # Hero, StoryTeaser, SignatureDishes, MenuPreview, Proof, Visit
  ui/                      # Button, SectionHeading as needed
  forms/ContactForm.tsx    # client stub
src/lib/site.ts
src/lib/menu.ts
src/types/index.ts
public/images/
```

### Data

- `src/lib/site.ts` — identity, contact, hours, nav, CTAs, social, copy/image refs, feature flags (`showChef`, `showGallery`, `showEvents`, `showReviews`, `showInstagram`, `showNewsletter`, `showOrderOnline`). Optional packs **default false**.
- `src/lib/menu.ts` — categories + items (`name`, `description`, `price`, optional `image`, `featured`).
- Sections render only when required data exists; never fake reviews/Instagram/events.

## Homepage composition (locked)

Core (always):

1. Header — logo, Home, Menu, About, Contact, primary CTA Book a table
2. Hero — brand-first, full-bleed image, tagline, Book + View Menu (no cards/chips on media)
3. Story teaser — short philosophy + link to `/about`
4. Signature dishes — 3–4 `featured` items
5. Menu preview — category peek + link to `/menu`
6. Proof — reviews **or** awards strip only when `showReviews` and content exist (off by default)
7. Visit — hours, address, maps link, Book CTA
8. Footer — nav, contact, hours, legal placeholders

Optional packs (Phase 3, flag + content): Chef, Gallery/Experience, Private dining/Events (`/events` only if pack enabled), Instagram, Newsletter, Order Online link.

## Design rules

- Tokens only in `src/app/globals.css`; no one-off hex in components.
- Server Components by default; `"use client"` only for mobile nav, forms, motion that needs it.
- No new dependencies unless a phase task requires them.
- Mobile-first; max 2–3 intentional motions (Phase 4); respect `prefers-reduced-motion`.

## Phases

### Phase 0 — Foundation ✅

- CSS tokens + map Geist/Fraunces to `--font-body` / `--font-display`
- Types + `site.ts` (Northpine demo content) + empty `menu.ts` skeleton
- `Header` + `Footer`; wrap `src/app/layout.tsx`
- Route shells: `/`, `/menu`, `/about`, `/contact` with basic metadata
- Keep `AGENTS.md` homepage list aligned with this plan (preserve Next.js managed block)

**Exit:** Navigable shell, config, tokens; no full marketing sections yet. **Done.**

### Phase 1 — Core home + Visit ✅

- Sections: Hero, StoryTeaser, SignatureDishes, MenuPreview, Visit
- Seed `menu.ts` with demo categories + 3–4 featured dishes
- Compose in `src/app/page.tsx`; Book CTA → `/contact#reserve`

**Exit:** Credible marketing home on `/`. **Done.**

### Phase 2 — Menu, About, Contact MVP ✅

- Full `/menu` by category
- `/about` expanded story (chef block omitted while flag false)
- `/contact` Visit details + stub `ContactForm` (validate, loading, success/error, no duplicate submit)
- Per-page metadata

**Exit:** Complete MVP marketing site. **Done.**

### Phase 3 — Optional packs ✅

- Section components + flags: Chef, Gallery, Reviews/Awards, Events (+ `/events` if enabled), Instagram, Newsletter stub, Order Online nav/CTA
- Default flags remain false; enable only when asked for that pack

**Exit:** One template, multiple restaurant modes via config. **Done.**

### Phase 4 — Polish ✅

- Subtle motion, a11y pass, image/perf pass
- LocalBusiness JSON-LD from `site.ts`
- Document how to swap brand (README short section)

**Exit:** Clone-ready template. **Done.**

## How future requests map

| User says | Agent does |
|---|---|
| "Phase 0" / "start building" | Phase 0 only |
| "Hero" / "homepage sections" | Phase 1 |
| "menu page" / "contact form" | Phase 2 |
| "add gallery/chef/events" | That Phase 3 pack only |
| Unspecified feature | Next incomplete phase task; no packs unless named |

## Out of scope until asked

Auth, CMS, DB, payments, live Google reviews scraping, real booking providers, i18n, multi-location admin.
