# Saif Shaon Portfolio — Progress

_Last updated: 2026-09-28 (v6)_

## Stack
Next.js 16.3.6 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind v4 · shadcn/ui (`base-nova`, Base UI primitives — use `render` prop, not `asChild`) · pnpm 11.9

## Current design (v6 · Cliplab clone) — chosen 2026-09-28
- **What:** 1:1 rebuild of https://cliplabstudio.framer.ai/ (option B: its copy + media kept as **placeholders**). Values measured from the live site's computed styles at 1440 / 1000 / 390px.
- **Tokens (`globals.css`):** bg `#000103`, text `#fafafa`, muted `#a8a8a8`, blue `#0063BA` / `#007ABB`, lime `#D5FF00`, line `rgb(255 255 255/10%)`. Fonts: Inter + La Belle Aurore (signature). Breakpoints match Framer: `md` 810px, `lg` 1200px.
- **Sections:** fixed glass nav (mobile menu) → hero (pill, split-text title, CTA, avatars, video with play) + logo marquee → Who We Are (letter reveal + counters) → Why Chose Us (6 cards) → Curriculum (Join card + 6-module accordion) → Student Works (video marquee) → Pricing (2 plans) → Mentor card → Testimonials (6) → FAQ accordion → footer + "cliplab" wordmark.
- **Motion:** letter blur-in headings, blur/fade reveals, hover text-swap on buttons/nav/socials, counters, marquees, accordion height transitions. All disabled with `prefers-reduced-motion`.
- **Not cloned:** Framer's own "Made in Framer" / "Try Latest Template" promo badges. `/contact` and legal pages aren't built; those links point to `#contact` / `#`.

## Files
- `src/app/page.tsx` — composes the sections only. `src/content/home.ts` — all placeholder copy + media paths.
- `src/components/sections/` — one file per section (hero, about, why, curriculum, works, pricing, mentor, testimonials, faq, footer).
- `src/components/` — `primitives.tsx` (Icon, Button, Pill, SectionHead, Section, h2/h3/body styles), `socials.tsx`, `reveal.tsx` (Reveal, SplitText, Counter), `nav.tsx`, `hero-video.tsx`, `accordion.tsx`, `sprite.ts` (icons + logos copied from the site).
- `public/media/` — images + 5 videos downloaded from the site (17 MB).
- Unused, kept for later: `src/content/site.ts` (Saif's real content), `src/components/site/*`, `theme-provider.tsx`, `src/components/ui/*` (shadcn).

## QA (v6)
- ✅ `tsc`, `pnpm lint`, `pnpm build` pass.
- ✅ Page height vs reference: 10575 vs 10605px (1440), 12755 vs 12693px (390). Section tops within ~15px.
- ✅ Headless Chrome: FAQ + curriculum accordions toggle, hero video plays, anchor links land under the nav, mobile menu opens, no horizontal overflow at 390px, no console errors.
- ⚠️ Tablet (810–1199) is interpolated from one 1000px sample and not pixel-checked.
- ⚠️ Licensing: Cliplab is a paid Framer template. Its copy, photos, videos and wordmark must be replaced (or the template licensed) before this goes live.

## Content still needed from Saif (to replace Cliplab placeholders)
1. Showreel link (hero video).
2. Baap ka beta x GoodWE video + thumbnail.
3. More client work (Reels/Shorts).
4. Profile photo, testimonials, tagline, process, LinkedIn, logo.

## Version log
| Ver | Date | Change |
|---|---|---|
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
