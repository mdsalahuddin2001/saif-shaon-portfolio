# Saif Shaon Portfolio — Progress

_Last updated: 2026-10-23 (v7.1)_

## Stack
Next.js 16.3.6 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind v4 · next-themes · motion 14 · lucide-react · pnpm 11.9

## Current design (v7 · Cinevo-X layout) — chosen 2026-10-23
- **What:** layout, spacing, type and colour rebuilt to match https://cinevo-x.webflow.io/, measured from its CSS and computed styles at 1440 and 390px. The template's copy is used as **placeholders** (client's choice). Its images and Cinevo branding are **not** used.
- **Client changes vs template:** light + dark mode (`next-themes`, follows the system setting, toggle in the nav); clean hero and footer with no video or background image; "Meet our team" → **video testimonials** (same fanned cards, YouTube in a dialog); new **"Community Feature and Podcast"** section (featured + 2 podcast videos, 3 media-coverage cards).
- **Tokens (`globals.css`):** dark bg `#080705`, surface `#100f0d` / `#1f1d1d`, text `#ebefea`, muted `#aba9a9`; light bg `#f7f6f3`, surface `#fff` / `#efede9`, text `#14110f`, muted `#5f5a55` (the light palette is derived, since the template is dark-only). Accent `#cc1200`. Fonts: Manrope 500 (headings, −0.06em), Geist (body 18/1.4). Breakpoints: `md` 768, `lg` 992 (Webflow).
- **Sections:** floating nav (800px wide, widens on scroll; mobile menu) → hero + client marquee → Services (3) → Work carousel (6, scroll-snap) → How it works (sticky tilted stack + 48h card) → Video testimonials → Pricing (3) → Success stories slider → Community Feature and Podcast → FAQ (2-col) → Insights (3) → CTA card (email → mailto) + footer.

## Motion (v7.1, `motion` package)
- Global `MotionConfig reducedMotion="user"` in `theme-provider.tsx`: transform animations drop out when the OS asks for reduced motion.
- `Reveal`: spring fade, rise and de-blur when scrolled into view, once.
- Video testimonials: the fan (rotate/y/x) is tied to scroll and smoothed with a spring. The cards flatten by the time the row is centred in the viewport. Desktop (≥992) only; mobile is a flat 2×2 grid.
- How it works: each sticky card tilts back (−5°/−3°) and shrinks to 0.94 as the next card covers it. The orbit in the 48h card rotates with scroll.
- Video modal (`video-trigger.tsx`): portalled to `<body>`. Backdrop fades in; the panel springs in from 0.92 scale and leaves with an exit animation. The thumbnail shows as a poster and the iframe mounts once the panel settles. Closes on Esc or a click outside; locks page scroll; returns focus to the trigger.
- Quote slider: slides in the direction of travel with a blur crossfade; the monogram animates; the active dot stretches.
- FAQ: height animates to its natural size; the + rotates into a red ×.

## Files
- `src/content/home.ts` — all homepage copy/media, `placeholder = true`. `src/content/site.ts` — Saif's real data (contact, socials, clients, YouTube IDs, project types). home.ts pulls from it.
- `src/components/sections/*` — one file per section. `primitives.tsx` (Container, Section, Button, Pill, SectionHead, Logo, SocialIcon, type scales), `reveal.tsx`, `nav.tsx`, `theme-toggle.tsx`, `video-trigger.tsx` (thumbnail → `<dialog>` YouTube player), `accordion.tsx`.
- Removed in v7: all Cliplab sections and helpers, `components/site/*`, `public/media/*` (17 MB of Cliplab assets).

## Placeholders to replace (all in `src/content/home.ts`)
1. **Video testimonials:** 4 client YouTube links + name/role. They currently reuse Saif's own uploads.
2. **Podcast:** 3 YouTube links + episode title + show name.
3. **Media coverage:** 3 posts (outlet, headline, date, URL; optional image).
4. All template copy: hero, services, work titles/tags, process, pricing, text testimonials, FAQ answers 2–4, insights posts, CTA.
5. Text-testimonial portraits: a monogram panel stands in, since no stranger's portrait is used.
6. Logo mark: "SS" monogram until Saif supplies a logo.

## QA (v7)
- ✅ `tsc`, `pnpm build` pass; `pnpm lint` has 0 errors (1 old warning in `postcss.config.mjs`).
- ✅ Headless Chrome at 1440 (dark + light) and 390: no horizontal overflow; theme toggle switches the bg (`#080705` ↔ `#f7f6f3`); video dialog opens and closes with the nocookie embed; FAQ expands; mobile menu opens; 0 broken images; every nav anchor target exists.
- ✅ v7.1: frames captured at several scroll positions confirm the fan goes from fanned to flat and the process cards tilt back; the modal was captured mid-entrance and settled, closes on Esc, restores scroll and focus; the slider and FAQ were captured mid-transition. 0 console errors or warnings.
- ⚠️ Not checked: tablet (768–991) pixel accuracy, and keyboard focus styles (browser defaults).
- ⚠️ YouTube tutorials 2 and 4 have pillarbox bars baked into their thumbnails, so placeholders skip them.
- ⚠️ The CTA email form has no backend; it opens a `mailto:` to Saif.

## Version log
| Ver | Date | Change |
|---|---|---|
| v7.1 | 2026-10-23 | Added `motion`: scroll-linked fan → flat on video testimonials, scroll-linked tilt on the process stack, animated video modal (portal, spring, poster, Esc/focus/scroll lock), directional quote slider, spring reveals, FAQ height animation. |
| v7 | 2026-10-23 | Replaced the Cliplab clone with a Cinevo-X layout match (Manrope/Geist, #080705/#cc1200). Added light/dark mode, clean hero + footer, video testimonials (replacing team), and the new Community Feature and Podcast section. Deleted Cliplab media/components. |
| v1 | 2026-09-24 | Scaffold + editorial/cinematic homepage (serif, timecode labels). **Rejected** by client. |
| v2 | 2026-09-24 | Full redesign to the reference sites' style (Satoshi, pill nav, split hero, bento, filterable work grid, marquee). Placeholder images added. **Rejected.** |
| v3 | 2026-09-24 | 4 homepage variants for client to choose: `/v1` Showreel (Anton+Inter, black/lime), `/v2` Clean Light (Bricolage+DM Sans, off-white/orange), `/v3` Bold Type (Space Grotesk+JetBrains Mono, paper/ink), `/v4` Centered Glow (Sora, navy/blue). Index at `/variants`. `/` still v2. |
| v5 | 2026-09-26 | Light mode + design fixes: nav order matches sections; About uses shared pill heading; mobile menu; removed fake-avatar proof row (tutorial thumbs as avatars) + duplicate stats in hero; side glows fade instead of hard edge; stats show "Years" suffix + fit on mobile; consistent button styles/hover states; icon arrow instead of text ↗; semantic `<main>`/`<ul>`; services grid no longer needs span hacks. |
| v6.2 | 2026-09-28 | Dropped `cliplab` from the project structure: `components/cliplab/*` → `components/*` (`ui.tsx` → `primitives.tsx`, avoids clash with shadcn `components/ui/`), `content/cliplab.ts` → `content/home.ts`, `public/cliplab` → `public/media`. No visual change. |
| v6.1 | 2026-09-28 | Moved every section out of `page.tsx` into `src/components/sections/*`; `Socials` → `components/socials.tsx`. No visual change. |
| v6 | 2026-09-28 | Replaced V4 with a 1:1 clone of cliplabstudio.framer.ai (Inter, #000103/#0063BA/#D5FF00). Template copy + media used as placeholders (option B). |
| v4 | 2026-09-26 | Client chose **V4 · Centered Glow**. Promoted to `/`; removed other variants, variants index, theme toggle + `next-themes`, Satoshi font, placeholder images, unused site components. |

## Next steps
- Real-browser QA of interactions.
- Favicon + OG image.
- Swap placeholders as content arrives.
