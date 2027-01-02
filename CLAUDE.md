# Iron & Oak Fitness

Premium, mobile-first **example** website for a fictional boutique gym. It showcases
scheduling + membership UX. All data is mock; there is **no real payments/auth/DB**.

## Goals

- Demonstrate a premium, mobile-first brand experience.
- Showcase the full product surface:
  - Group-class scheduling (timetable, capacity, waitlists)
  - 1-on-1 personal-training appointments
  - Trainer-specific availability calendars
  - Membership tiers (recurring subscriptions)
  - Class packs / drop-ins
  - A member portal

## Stack

- **Next.js 16 (App Router, `output: "export"` for GitHub Pages) + TypeScript**
- **Tailwind CSS v4** - design tokens defined in `app/globals.css` via `@theme`
- **lucide-react** (icons), **framer-motion** (light micro-interactions)
- Mock data lives in `lib/data/`; all flows (booking, checkout, login) are simulated
  in the UI with local state.

## Project structure

- `app/` - routes (App Router). One folder per route.
- `components/` - `ui/` primitives, plus `layout/`, `schedule/`, `trainers/`,
  `membership/`, `portal/`, `trial/`, `join/`, `auth/` feature components.
- `lib/site.ts` - studio details (address, hours), the nav (`NAV`), and
  `pageMetadata()`; use it for every page so canonicals stay per-page.
- `lib/data/` - typed mock data. `lib/utils.ts` - shared helpers.
  `lib/categories.ts` - per-category badge tone/accent.
- `types/` - shared TypeScript types.
- `public/` - static assets.

## Conventions

- **Design tokens are the source of truth.** Use the Tailwind classes generated from
  `@theme` (e.g. `bg-ink`, `text-bone`, `text-bronze`). Avoid ad-hoc hex values.
- **Mobile-first.** Build at 375px, enhance upward with `sm:`/`md:`/`lg:`. Keep tap
  targets ≥ 44px.
- **Server Components by default.** Add `"use client"` only to components that need
  interactivity (dialogs, booking flows, nav drawer).
- Brand voice: strong, grounded, premium. "Iron" (strength) + "Oak" (warmth).
- **Static export = no server at request time.** Anything depending on the
  current date/time or query string must render a neutral fallback first: use
  `useNow()` (`lib/useNow.ts`) and `useSearchParam()` (`lib/useSearchParam.ts`).
- **Reduced motion** is handled globally by `MotionProvider`; don't branch on
  `useReducedMotion()` in render (it causes hydration mismatches).
- Derive stats/prices shown in copy from `lib/data` rather than hard-coding.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

On Windows, `npm run` fails in this folder because cmd treats the `&` in
"Iron & Oak Fitness" as a command separator. Run the tools directly, e.g.
`node node_modules/next/dist/bin/next dev`, or rename the folder.

## Future (intentionally not implemented)

Real Stripe billing/checkout, authentication, a database, and a staff admin
dashboard. The codebase is structured so these can be added without rework.

## The opening video

`components/iron/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.

## Forms, chat and security

Asked for by Alec on January 1, 2027. These replace anything older in this file about FormSubmit or other form services.

- Every form ends in `sayThanks()` (`components/ThankYou.tsx`): a window that says "Thank you" and how to reach Alec. Nothing is sent or saved, and no form has an `action`.
- The chat opens from a plain text link on a tab at the bottom right, and from "Ask a question" in the footer (`data-ask`). `useAskTab.ts` keeps the tab on top of the phone bar (`data-action-bar`) and hides it while the footer link is on screen.
- `scripts/secure.mjs` runs after every build. It gives each page its own Content-Security-Policy and writes `out/_headers`. Inline event handlers and scripts from other sites will not run. Keep `npm audit` at 0.
- Accessibility target: WCAG 2.2 AA. Windows over the page use a native `<dialog>` or `useModal`.
