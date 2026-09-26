# Saif Shaon Portfolio — Progress

_Last updated: 2026-09-26 (v5)_

## Stack
Next.js 16.3.6 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind v4 · shadcn/ui (`base-nova`, Base UI primitives — use `render` prop, not `asChild`) · pnpm 11.9

## Current design (v4 · Centered Glow) — chosen 2026-09-26
- **Look:** dark by default + light mode via toggle (`next-themes`, `enableSystem={false}`). Dark: navy `#03050C`, blue `#1E90FF`. Light: cool off-white `#F5F7FB`, blue `#1470DC` (darker for contrast). All colours are tokens in `globals.css` (`--brand`, `--brand-hover`, `--brand-glow`, `--glow` + shadcn tokens). Font: Sora + Hind Siliguri (Bengali).
- **Sections:** sticky glass nav (links in page order, theme toggle, mobile sheet menu) → centered hero (pill, title, summary, 2 CTAs) + large glowing video (10MS) → client names → Who I Am (bio + approach + stats) → Services (5 icon cards + Tools card) → Selected Work (6 videos) → Contact card → footer.
- **Not shown on the page (content still in `site.ts`):** Baap ka Beta featured project, achievements, project types.

## Content rules
- **Copy:** real content only (form verbatim + YouTube titles). No fake scarcity, ratings, testimonials.
- **Images:** placeholders allowed if flagged. None in use currently.
- **UI labels written by Claude** (approve or replace): "Get in Touch", "Trusted by creators, educators and brands", "Who I Am", "What I do", "Selected Work", "Portfolio", "More on YouTube".

## Files
- `src/app/page.tsx` — homepage sections (token-based classes).
- `src/components/site/site-header.tsx` — nav, theme toggle, mobile menu. `src/components/theme-provider.tsx`.
- `src/app/layout.tsx` — fonts, metadata, ThemeProvider (`defaultTheme="dark"`).
- `src/content/site.ts` — all copy + video refs.
- `src/components/site/video-card.tsx` — lazy YouTube embed; `data.ts` — `allWork`, `external`, `youtubeUrl`.

## QA (v4 promoted)
- ✅ `pnpm lint`, `pnpm build` pass; `/` renders v4; `/v1`–`/v4`, `/variants` removed (404).
- ⚠️ Not verified in real browser: click-to-play, anchor scrolling.

## Content still needed from Saif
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
| v4 | 2026-09-26 | Client chose **V4 · Centered Glow**. Promoted to `/`; removed other variants, variants index, theme toggle + `next-themes`, Satoshi font, placeholder images, unused site components. |

## Next steps
- Real-browser QA of interactions.
- Favicon + OG image.
- Swap placeholders as content arrives.
