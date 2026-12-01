# Saif Shaon Portfolio — Progress

_Last updated: 2026-12-01 (v7.8)_

## Stack
Next.js 16.3.6 (App Router, Turbopack) · React 19.2 · TypeScript · Tailwind v4 · next-themes · motion 14 · lucide-react · pnpm 11.9

## Current design (v7 · Cinevo-X layout) — chosen 2026-10-23
- **What:** layout, spacing, type and colour rebuilt to match https://cinevo-x.webflow.io/, measured from its CSS and computed styles at 1440 and 390px. The template's copy is used as **placeholders** (client's choice). Its images and Cinevo branding are **not** used.
- **Client changes vs template:** light + dark mode (`next-themes`, follows the system setting, toggle in the nav); clean hero and footer with no video or background image; "Meet our team" → **video testimonials** (same fanned cards, YouTube in a dialog); new **"Community Feature and Podcast"** section (featured + 2 podcast videos, 3 media-coverage cards).
- **Tokens (`globals.css`):** dark bg `#080705`, surface `#100f0d` / `#1f1d1d`, text `#ebefea`, muted `#aba9a9`; light bg `#f7f6f3`, surface `#fff` / `#efede9`, text `#14110f`, muted `#5f5a55` (the light palette is derived, since the template is dark-only). Accent `#cc1200`. Fonts: Manrope 500 (headings, −0.06em), Geist (body 18/1.4). Breakpoints: `md` 768, `lg` 992 (Webflow).
- **Sections:** floating nav (800px wide, widens on scroll; mobile menu) → **hero (v7.2, Volta layout)** → client marquee → Services (3) → Work carousel (6, scroll-snap) → **About (v7.5)** → Video testimonials → Pricing (3) → **Features (v7.3, Clipse-style bento)** → Community Feature and Podcast → FAQ (2-col) → Insights (3) → **Contact (v7.4)** → **footer (v7.4, Cliplab structure)**. Separate **`/contact` page**.

## Hero (v7.2) — layout from https://volta-sunday.framer.media/
- "SAIF" (top right) and "SHAON" (bottom left) in Anton, 200px at 1440; an about blurb top-left (Saif's real summary); a red rule + "Video Editor — 10 years"; a "Latest work" card (`bg-invert`) that plays his 10 Minutes School video in the modal.
- Photo: `hero.photo` → `/public/media/saif-hero.png` (client-supplied transparent cut-out, 532×469 — slightly soft at hero size; swap in a larger one when available). Phones: it sits behind the name (top 28%, 44% tall). Tablet: shifted right and smaller so it doesn't sit under the about text. Desktop: centred, 88% tall.
- Motion: letters rise out of a mask with a stagger; the portrait fades/scales in and sinks on scroll; the name lifts on scroll; the card springs in.
- Our floating nav and red accent are kept (Volta's own nav and orange were not used).

## Features (v7.3) — replaces Success Stories; inspired by clipse.framer.website
- 6 cards in a 12-col bento (4·5·3 / 3·4·5) on desktop, 2 columns on tablet, 1 on phones. Copy comes only from Saif's real data: Story-First Editing, Every Platform Covered, Sound Design, Pro Toolkit (Pr/Ae/Ps), Motion Graphics & VFX, Brand Consulting.
- Coded illustrations that start when scrolled into view: the ring fills and the checklist ticks off, two rows of platform chips scroll in opposite directions, equalizer bars pulse, tool bars fill, the player playhead runs while the chips cycle, the "after" lines draw in.
- The text-testimonial slider and its 4 placeholder quotes were removed (the video testimonials stay).

## Masterclass page (v7.8) — `/masterclass`, layout from starconnect.com/webinar/17
- Content: `src/content/masterclass.ts`, the client's text verbatim (2026-12-01): "Live Editing Masterclass by Saif Shaon || Session 02", intro, ৳999 / 3 classes, 6 modules, audience, outcomes, software, format.
- Layout: Back link → wide poster slot → share button (native share sheet on phones, copies the link elsewhere) → title + "By Saif Shaon 🇧🇩 · Video Editor" + chips → **Description** (collapsed at 420px with a fade; animated Read more / Show less) holding fee, numbered module cards, audience and outcomes → **Good to know** (Format, Software) → sticky enrol card (fee, Enroll on WhatsApp, "Get help from Saif Shaon", contact link). Phones/tablet: the enrol card becomes a fixed bottom bar (with a spacer so the footer stays readable).
- Booking: WhatsApp with a pre-filled Bangla message (`masterclass.enroll.href`). Swap it for a payment/booking link later.
- **Placeholder:** `masterclass.poster` is `null`, so a typographic "Live Editing Masterclass / Session 02" panel fills the slot. Set it to the Session 02 poster path (wide, about 1280×470) and the page shows it with a blurred full-width backdrop like the reference.
- Not shown (not supplied): date, time, seats, duration, refund policy.
- SEO: page title, description and OG; `Course` JSON-LD (provider Saif, inLanguage bn, 6 `teaches`, Offer ৳999 BDT, online CourseInstance). No schedule is claimed.
- Nav and footer gained "Masterclass". The title's "||" is styled (red, spaced) so it doesn't read as a Roman "II"; the text is unchanged.

## Real videos (v7.7, from the client's content.txt, 2026-11-05)
- `src/content/videos.ts`: registry of all 16 supplied YouTube IDs with real title, channel, upload date and length (YouTube oEmbed + watch-page data, fetched 2026-11-05).
- **Video Solutions** (`#work`): 12 client videos in the client's order — Baap ka Beta ×4, Salman Muqtadir, Ayman Sadiq, Munzereen Shahid ×2, Neyon & on, Nazmul Amin, 2 Cents Podcast ×2. Each card shows the creator, the real title (2-line clamp) and the reach figures the client supplied as tags; the template's fake tags are gone. Cards are 4:5 on phones so the play button clears the text.
- **Podcast** (`#community`): Branding Bangladesh (featured), Victor, The H Stories. Real titles + show names. The featured caption sits below the image on phones/tablet. Media-coverage cards are still placeholders.
- **About**: the portrait card is now the intro Short (`pQMMC-tJ8oY`, 13 s, vertical) in a 9:16 card that plays in place on click (`InlineVideo`).
- **Performance**: no YouTube iframes on load. The work/podcast popups and the About player mount the embed (youtube-nocookie) only on click; thumbnails go through next/image lazy loading. Noto Sans Bengali is a non-preloaded fallback (unicode-range) for the Bangla titles.
- **SEO**: homepage JSON-LD (`src/lib/structured-data.ts`) — `Person` (Saif) + 16 `VideoObject`s with name, description, thumbnails, uploadDate, ISO duration, embedUrl, url and channel author; `<` escaped per the Next JSON-LD guide. Every play control is labelled "Play: <title> — <creator/show>". Metadata now has a fuller description + Open Graph (profile, portrait image).
- Not changed (not in content.txt): the hero "Latest work" card and the placeholder video testimonials.

## About (v7.5) — replaces "How it works"; layout from the client's reference screenshot
- (v7.7: the portrait card was replaced by the intro video — see above.) Originally: portrait card (shared `Portrait` component, `portrait` in `home.ts` → silhouette **placeholder** until a photo is set; the hero uses the same setting) beside "About Me", the name in red, two verbatim paragraphs from `site.bio`, round socials, and a "Get In Touch" button → `/contact`.
- "Creators Worked With": a scrolling strip of greyscale initials tiles for Saif's 6 real clients. They turn red on hover and the strip pauses. No client photos, so no stranger faces are used. Names are exposed to screen readers via a hidden list.
- "Numbers That Speak Volumes": 2,000+ projects · 10+ years editing · 50+ clients · 5+ years in the creative industry (all from site.ts/bio), counting up on scroll.
- The old process section, its tilted-stack animation and the `how` content were deleted.

## Contact + footer (v7.4)
- **Footer** (structure + style from cliplabstudio.framer.ai): faint gradient band. Left: real CTA heading ("Let's create something cool together"), Saif's title, Book a call, round social icons. Right: Navigation + Contact columns (Contact replaces Legal, since there are no legal pages). Divider with © + location, then a giant "saifshaon" wordmark (SVG text stretched to the container width) fading out and cut off by the page edge.
- **Homepage contact section** (`#contact`): two-part card. Left: pitch, channel cards (email / WhatsApp / location), socials. Right: `ContactForm`.
- **`/contact` page** (`src/app/contact/page.tsx`): spotlight header, channel cards + CTA card beside the form, then the FAQ and footer. Has its own metadata.
- **`ContactForm`** (`src/components/contact-form.tsx`): name, email, project type (Saif's 10 real types), budget (optional), message. Floating labels, native validation (`:user-invalid` highlight), a "Sending…" spinner, then an animated success alert, and the form resets. **No delivery** (client asked for an alert only, 2026-10-23); wire up a server action or form service later.
- Nav gained "Contact" → `/contact`; nav/footer section links are now `/#section` with `next/link`, so they work from `/contact`. The nav's starting width went from 800px to 900px to fit the extra link.

## Motion (v7.1, `motion` package)
- Global `MotionConfig reducedMotion="user"` in `theme-provider.tsx`: transform animations drop out when the OS asks for reduced motion.
- `Reveal`: spring fade, rise and de-blur when scrolled into view, once.
- Video testimonials: the fan (rotate/y/x) is tied to scroll and smoothed with a spring. The cards flatten by the time the row is centred in the viewport. Desktop (≥992) only; mobile is a flat 2×2 grid.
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
4. All template copy: services, work titles/tags, process, pricing, FAQ answers 2–4, insights posts, CTA.
5. **About-card portrait** (`portrait` in `home.ts`); silhouette placeholder until set. The hero already uses Saif's real photo. A larger hero photo (≥1200px tall) would also help.
6. Logo mark: "SS" monogram until Saif supplies a logo.

## QA (v7)
- ✅ `tsc`, `pnpm build` pass; `pnpm lint` has 0 errors (1 old warning in `postcss.config.mjs`).
- ✅ Headless Chrome at 1440 (dark + light) and 390: no horizontal overflow; theme toggle switches the bg (`#080705` ↔ `#f7f6f3`); video dialog opens and closes with the nocookie embed; FAQ expands; mobile menu opens; 0 broken images; every nav anchor target exists.
- ✅ v7.1: frames captured at several scroll positions confirm the fan goes from fanned to flat and the process cards tilt back; the modal was captured mid-entrance and settled, closes on Esc, restores scroll and focus; the slider and FAQ were captured mid-transition. 0 console errors or warnings.
- ⚠️ Not checked: tablet (768–991) pixel accuracy, and keyboard focus styles (browser defaults).
- ⚠️ YouTube tutorials 2 and 4 have pillarbox bars baked into their thumbnails, so placeholders skip them.
- ⚠️ The contact form has no backend; submitting only shows a confirmation.

## Version log
| Ver | Date | Change |
|---|---|---|
| v7.8 | 2026-12-01 | New `/masterclass` page (StarConnect webinar layout, our design system): verbatim class content, collapsible description, sticky enrol card / mobile bottom bar, WhatsApp enrolment, share button, Course JSON-LD; poster slot awaiting the client's image. Nav + footer links. |
| v7.7 | 2026-11-05 | Real videos from content.txt: 12 Video Solutions cards (creator, real title, reach), 3 podcasts, About intro Short (plays in place). VideoObject + Person JSON-LD, OG metadata, Bengali font fallback, click-to-load embeds. Mobile fixes for the work cards + featured podcast caption. |
| v7.6 | 2026-10-23 | Hero now uses Saif's real transparent photo (`hero.photo`); `Portrait` takes a `src` override; per-breakpoint placement (behind the name on phones, offset right on tablet). |
| v7.5 | 2026-10-23 | Replaced "How it works" with an About section (portrait card + real bio, socials, Get In Touch, creators strip, 4 count-up stats from real data). Portrait placeholder moved to the shared `Portrait` component. |
| v7.4 | 2026-10-23 | Footer rebuilt with the Cliplab structure (CTA + socials, link columns, divider, giant fading "saifshaon" wordmark). New homepage contact section + dedicated `/contact` page with a shared, validated form (confirmation only, no sending). Nav gets Contact; links are now `/#…` via `next/link`. |
| v7.3 | 2026-10-23 | Replaced the Success Stories slider with a Clipse-inspired 6-card animated feature bento (real content only). Fixed mobile grid overflow (marquee content forcing the column width). |
| v7.2 | 2026-10-23 | New hero from the Volta layout: SAIF/SHAON in Anton, about blurb, latest-work card, portrait placeholder, scroll parallax. Client marquee split out into `Clients`. All clickables get `cursor: pointer`. |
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
