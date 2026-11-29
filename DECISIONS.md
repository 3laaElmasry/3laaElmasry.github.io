# Decisions log

Autonomous decisions made while building the portfolio, per CLAUDE.md section 0.

## Phase 0 — Setup

- Scaffolded the Vite + vanilla JS project manually (rather than `npm create vite@latest`) because the working directory already contains `CLAUDE.md`, `.claude/`, and `assets/`, and the exact folder structure is specified in section 8.
- `git init` run locally; git identity set to Alaa Elmasry / 3laaelmasry2005a@gmail.com for commit authorship.
- `vite.config.js` defaults to `base: '/'`; the deployer updates this in Phase 6 once the target repo (user site vs. `portfolio`) is known.
- **Blocker found early:** the GitHub CLI (`gh`) is not installed on this machine (not just unauthenticated). Phases 0–5 will proceed fully offline; Phase 6 (push/deploy) cannot run until `gh` is installed and authenticated. This is reported in the final summary with exact steps for the owner.

## Phase 3/5 — Grid overflow fix

- Found a horizontal-scroll bug via a self-review pass before handing off to QA: CSS Grid `fr` tracks default to a min-content floor, so multi-column grids with image content (`.featured-project__media`, `.hero__grid`, `.work__grid`) overflowed their container on narrow viewports (e.g. mobile body was 459px wide inside a 390px viewport). Fixed by switching those tracks to `minmax(0, Nfr)` and stacking the featured project's desktop/mobile screenshots into a single column below 560px (they sit side by side from 560px up, per the "side by side" spec, but two screenshots side-by-side at 360-390px would be too small to read). Also applied `minmax(0, 1fr)` defensively to the shared `.grid-2`/`.grid-4` utility classes in `layout.css`. Verified zero horizontal overflow at 360/390/768/1024/1440px in both EN and AR with a Playwright sweep.

## Phase 5 — QA audit fixes

The `qa-auditor` subagent found one Blocker and several High/Medium/Low issues. All were fixed by the Chief directly (small, precise changes to files already owned by the Chief):

- **Blocker — mobile nav unusable below 900px:** `#mobile-menu` was a DOM child of `<header class="navbar">`, and `.navbar`'s `backdrop-filter` created a new containing block for its `position: fixed` descendants (same rule as `transform`), so the full-screen menu rendered squashed into the navbar's own ~72px height instead of covering the viewport. Fixed by making `#mobile-menu` a sibling of `<header>` instead of a child (`src/components/Navbar.js`).
- **High — mobile menu had no focus trap and Escape stopped working once focus left the menu:** added the same trap-focus pattern already used in `ProjectModal.js`, and moved the Escape listener from the menu element to `document`.
- **Medium — `--ink-3` (`#7A7A85`) failed WCAG AA (4.5:1) on card surfaces** (as low as 4.00:1 on `--bg-elev`): lightened to `#8A8A93` (4.96:1 on the worst-case surface), verified with a contrast-ratio script.
- **Medium — project screenshots had no explicit width/height:** added representative `width`/`height` attributes in `BrowserFrame.js` (CSS `aspect-ratio` still governs final rendered size).
- **Low — OG/Twitter image URLs were root-relative:** made absolute (`https://3laaelmasry.github.io/og-image.jpg`) in `index.html`. Note for deploy: if the deployer ends up using the `portfolio` repo (`/portfolio/` base) instead of the `<user>.github.io` user site, this URL and the canonical tag need updating to match.
- **Low — StatsStrip's section `aria-label` reused the "Brands" stat label for the whole section:** added a dedicated `stats.sectionLabel` i18n key ("Key stats" / "أهم الأرقام").
- **Low — Rull's `mobileSecondary` product-page screenshot was captured but never rendered:** wired it into `ProjectModal.js`'s media grid alongside the other three shots.
- Verified after fixes: full build passes, mobile menu now fills 390×844 with a working Tab-focus trap and Escape-to-close, and the full 360/390/768/1024/1440 × EN/AR overflow sweep is still clean.
- Re-audit (second `qa-auditor` pass) confirmed all 7 fixes live and found no regressions. **Verdict: GO for Phase 6.**

## Phase 6 — Deploy: blocked on missing `gh` CLI

- `gh` is not installed on this machine (confirmed twice, before and after Phase 5). This blocks repo creation, push, and Pages enablement, all of which the `deployer` subagent needs `gh` for.
- What was still done without `gh`, using the public GitHub API (no auth needed for public data): confirmed the GitHub account `3laaElmasry` exists, and that neither `3laaElmasry.github.io` nor a `portfolio` repo exist yet under it. Per CLAUDE.md's rule ("`<user>.github.io` if it doesn't exist → base '/'"), the target is the **user site**, `3laaElmasry.github.io`. `vite.config.js` already defaults to `base: '/'`, which matches.
- Added `.github/workflows/deploy.yml` (Node 20, `npm ci` → `npm run build` → `actions/configure-pages` → `actions/upload-pages-artifact` → `actions/deploy-pages`, triggered on push to `main`), so the only remaining steps are: install/authenticate `gh`, create the repo, and push.
- **What the owner needs to do:** install the GitHub CLI and run `gh auth login`, then either re-run this session (the `deployer` subagent can take it from there) or run manually from `D:\Portfolio`:
  ```
  gh repo create 3laaElmasry.github.io --public --source=. --remote=origin --push
  gh api -X POST repos/3laaElmasry/3laaElmasry.github.io/pages -f build_type=workflow
  gh run watch
  ```
  The live URL will be `https://3laaelmasry.github.io/`.

## Post-launch restyle (owner request, 2026-09-26)

The owner (Alaa) asked for three changes after seeing the live site:

1. **Hero photo first.** Swapped the DOM order of the portrait and the text content in `Hero.js` so the photo is the first thing rendered — this puts it at the top of the stack on mobile, and (since CSS Grid places track 1 at the inline-start side, which is the *right* in RTL) it now sits on the right in Arabic and the left in English. Flipped the grid's column-width ratio (`0.9fr`/`1.1fr`) to match, so the text column keeps the same visual weight it had before, just mirrored.
2. **Project order.** Owner wanted: Al Mosaad → Alrajhi → Rull Clothes → Naila → Fakhmestaa. This conflicts with the original CLAUDE.md spec, which made Rull Clothes the "featured" full-width card specifically because it has the flashiest number (×5 sales). Asked the owner directly whether the new first project (Al Mosaad, which has no hard metric, only a qualitative "Official EMTOP importer" highlight) should inherit the featured treatment, or whether all 5 should become equal-sized grid cards. **Owner chose: Al Mosaad keeps the featured full-width card.** Moved `featured: true` to Al Mosaad in `projects.js`, reordered the array, and updated `FeaturedProject.js` to render a `highlight`-only fallback (large mono text instead of a big accent number) for projects without a hard metric — mirroring the pattern `ProjectCard.js` already used for Al Mosaad/Alrajhi in the regular grid.
3. **Services as a carousel.** Converted `Services.js` from a static grid to a horizontally scrollable, `scroll-snap` carousel with prev/next buttons, to shorten the page. Verified the prev/next buttons scroll in the correct logical direction in both LTR and RTL (Chromium reports negative `scrollLeft` deltas for "forward" in RTL, which the component accounts for). With only 4 service cards and ~3 visible at once on desktop, the total scrollable range is small by design — one "next" click reveals the remaining card.

All three changes verified with a full 360/390/768/1024/1440 × EN/AR horizontal-overflow sweep (clean) after implementation.

## Second post-launch restyle (owner request, 2026-09-26)

1. **Hero mobile spacing.** Owner felt the photo-then-text stack on mobile had too much gap and sat too low. Reduced `.hero`'s top padding on mobile (`--space-9` → `--space-6`, restored to `--space-9` at ≥900px) and the `.hero__grid` gap on mobile (`--space-8` → `--space-4`), so the portrait sits higher and the headline follows immediately under it.

2. **Work section → chat interface.** The owner wanted the project showcase to work like a real chat: the "bot" (Alaa) sends the first project as a card + story, the visitor clicks "Next project" to see another, and a persistent "Contact me" (WhatsApp) button is always visible. Confirmed via direct questions: real chat bubbles with an avatar (not a re-skinned grid), strictly sequential "Next project" navigation (plus always-visible View Site / Contact Me buttons — the owner's own wording), and this **fully replaces** the old featured-card + grid layout (no old view kept alongside).
   - Rewrote `Work.js` as a chat shell (header with avatar/status, a scrollable message log, a docked action bar) driven by a small state machine (`nextIndex`, `closed`) in the same file.
   - New `ChatMessage.js` holds pure render functions for the four bubble types (greeting, user echo, typing indicator, project card, project story, closing).
   - Each "Next project" click appends a user bubble echoing the click, shows a brief typing indicator (skipped under `prefers-reduced-motion`), then reveals the next project's two bot bubbles (card, then story + tags + "View site" link). After all 5 projects, the Next button hides and a closing bot message appears with just the Contact Me button.
   - The hero's quick-jump chips ("×5 Rull Clothes" etc.) previously scrolled to and highlighted a static project card; since that DOM no longer exists, `Hero.js` now calls an exported `revealProjectInChat(id)` from `Work.js` directly (not a `window` custom event — a global listener would have been re-registered on every language toggle and stacked, since `window` persists across the app's full `innerHTML` re-renders while everything else gets discarded and rebuilt). It fast-forwards the chat (no delay) to the requested project if not yet shown, then scrolls it into view and applies a temporary highlight ring.
   - Deleted `FeaturedProject.js`, `ProjectCard.js`, `ProjectModal.js` and their CSS (`project-card.css`, `modal.css`) since the chat fully replaces what they did; removed their imports from `app.js` and `main.css`. Repointed `browser-frame.css`'s hover-scroll rule from `.project-card:hover` to `.chat__bubble--card:hover`.
   - Verified: no console/page errors, the closing state correctly hides "Next project", the hero-chip jump correctly fast-forwards and highlights the target project, and the full 360/390/768/1024/1440 × EN/AR overflow sweep stayed clean (including RTL, where the chat's flex layout mirrors correctly with no extra logical-property overrides needed since flex `row` already follows `dir`).

3. **Services images.** Owner asked to stop using any Shopify logo in the Services cards and use real Shopify theme screenshots instead. `asset-worker` captured real desktop screenshots of 4 distinct free Shopify Theme Store demos (Dawn, Craft, Sense, Origin — via each theme's underlying `theme-<slug>-demo.myshopify.com` demo store, so no Theme Store chrome/logo in the shots). The Chief then cropped each from a full-page ~2500px shot down to the top 900px (the hero/nav area only, since these only ever render as small card thumbnails) and re-encoded at quality 78, shrinking each from 130-310KB to 43-70KB.
   - Added `getThemeImage()` to `utils/images.js` (a second `import.meta.glob` over `assets/images/themes/`, mirroring the existing project-image loader) and a `themeImage` field per entry in `data/services.js`.
   - Deliberately did **not** reuse the `BrowserFrame` browser-chrome-plus-domain treatment for these — that chrome is specifically established elsewhere on the site as "here's a real store I built for a client," and reusing it for generic theme demos risked implying false client work. Instead each service card gets a plain top image with a bottom mask-fade blending into the card, no fake domain bar.

## Chat interface reverted; more carousels added (owner request, 2026-09-26)

The owner tried the chat interface live and didn't like it: "بصراحه الشات بوت مش حلو خالص" (honestly the chatbot isn't nice at all). Reverted the Work section back to the card-based layout (featured card + 2×2 grid + story modal) from before the chat experiment, and separately shortened the page further by converting two more grids into carousels, since the owner explicitly asked for "any section that can be a carousel" to reduce the portfolio's length — specifically calling out the engineering/dev-projects and skills sections.

- **Work section revert:** restored `FeaturedProject.js`, `ProjectCard.js`, `ProjectModal.js`, `project-card.css`, `modal.css`, and the card version of `Work.js`/`work.css` from commit `89cce49` (the state right before the chat rewrite). Restored `Hero.js`'s quick-jump chips to their original scroll-to-and-highlight-a-card behavior. Deleted `ChatMessage.js`. Restored the `work.*`/`modal.*` i18n keys and removed the now-unused `work.chat.*` keys. Kept the mobile hero spacing fix from the chat commit (unrelated to the chat complaint, still wanted).
- **New shared carousel infrastructure:** rather than copy Services' carousel JS a third time, extracted `utils/carousel.js` (`initCarousel(trackId)` — generic scroll-snap prev/next wiring, RTL-aware) and `components/CarouselNav.js` (the prev/next button markup), plus a shared `styles/components/carousel.css` (`.carousel-track`, `.carousel-nav`, `.carousel-head`). Refactored `Services.js` to use these instead of its bespoke implementation.
- **Skills and Dev Projects are now carousels** inside the Engineering section, using the same shared infrastructure: `SkillsGroups.js` now returns just the group markup (the carousel track wrapper moved into `Engineering.js`), and `dev-project-grid`/`skills-groups` became `.carousel-track` children with percentage-based item widths (matching the peek-of-the-next-item pattern already established by Services) instead of CSS grids.
- Verified: card system fully functional again (story modal opens/closes, Escape works, hero quick-chip jump-and-highlight works), both new carousels scroll correctly, and the full 360/390/768/1024/1440 × EN/AR overflow sweep stayed clean.

## All sections converted to carousels except Work (owner request, 2026-09-26)

Owner: "خلي كل الاقسام كاروسيل ... عدا الاستورز سكشن" (make all sections carousels, except the Work/stores section). Also asked to change the nav logo from "Alaa." to "Elmasry." (`data/site.js`).

Converted every remaining static grid into a carousel using the shared `utils/carousel.js` / `CarouselNav.js` / `carousel.css` infrastructure: StatsStrip (4 stats), Process (4 steps), Engineering's proof row (3 stats), Skills groups and Dev Projects (already done in the previous round), About's Timeline (rewritten from a vertical connected-line list into horizontal numbered cards — the vertical "journey" metaphor didn't survive the conversion, but the owner's instruction was explicit and unqualified) and its Markets/Education meta pair, and Contact's 3 contact cards. Left untouched: Work (explicitly excluded), Hero/Navbar/Footer (not card grids), BrandsMarquee (already a continuous scroll, effectively a carousel already), and the single-item Experience Card (nothing to paginate with just one card).

**Bug found and fixed during this pass:** `.about__grid`'s single-column mobile track was a bare `1fr`, and now that `.about__main` (the grid item) contains carousel tracks with wide flex content, the grid's min-content floor forced the whole page to overflow horizontally at 360-1024px (up to 767px wide inside a 390px viewport). This is the same class of bug fixed earlier in `work.css`/`hero.css`/`layout.css` — switched to `minmax(0, 1fr)` (and `minmax(0, 1fr) 300px` at the 900px+ two-column breakpoint). Re-verified the full 360/390/768/1024/1440 × EN/AR overflow sweep is clean after the fix.


## 2026-11-15 — Redesign, motion, new service (owner request)

> **Final state of the palette and fonts (later the same day):** the owner dropped the dark theme entirely and asked for a simple white site with good fonts, no Cairo. Live tokens: white ground, `#0e0e12` ink, violet `#6d28d9` accent. Fonts: Instrument Serif + Geist (EN), Alexandria + IBM Plex Sans Arabic (AR). The palette and type bullets below describe the dark rounds that led here and are kept as history; the header, motion, copy and service notes still apply.

- **Palette went through three rounds in one day.** Bottle-green with brass, then midnight sapphire, were both rejected. The owner then shared the magenta-purple backdrop of his videos, and the palette was rebuilt from it: aubergine black `#0a0612`, cool white ink, violet-magenta accent `#c44dff`. The ground stays dark and the violet lives in glows, buttons and numbers, because a fully saturated purple page would bury the store screenshots.
- **Type:** Bodoni Moda (EN) and El Messiri (AR) for display, Jost (EN) and IBM Plex Sans Arabic (AR) for body. Numerals use Bodoni at a low optical size (`'opsz' 11`), because the display cut made `+`, `×` and `<` nearly invisible.
- **Portrait frame removed** (owner disliked the hairline arch). The portrait is a soft rounded rectangle that fades into the ground.
- **Radii tightened** (24/16/10px to 10/6/4px); buttons are near-square except inside the header.
- **Floating glass header** replaces the full-width sticky bar: detached from the top and sides, pill-shaped, blurred, with a border, narrowing slightly on scroll. Active-section highlighting and the progress bar live in `utils/navScroll.js`, which also tears down its listeners on re-render (the old inline scroll listener leaked one per language switch).
- **Mobile menu** animates open (circle from the burger corner, staggered links). `hidden` is still set after the close transition so focus trapping and screen readers behave as before; the 320ms in `Navbar.js` must match the CSS.
- **Project motion** lives in `project-motion.css`: alternating-side entrances, scroll-linked screenshot zoom behind `@supports (animation-timeline: view())`, pointer spotlight.
- **Project copy rewritten** in both languages (one-liners, challenge, what I built, result). Facts and numbers are unchanged from CLAUDE.md section 3.
- **Stats strip** lost its card boxes (hairline dividers) and hides its arrows from 640px up, where all four fit.
- **Bidi fix:** project metric values (`×5`, `< 3 days`) are isolated LTR; they were rendering reversed in Arabic.
- **New service "Theme Design from Scratch"** (`id: 'theme'`), placed second. `DesignToTheme.js` draws a wireframe-to-Liquid illustration instead of borrowing another theme demo.
- Fonts still load from Google Fonts; no new dependencies were added.

## 2026-11-28 — Black theme in his video magenta, preloader, cutout portrait, Ninja (owner request)

- **Accent measured, not guessed.** Sampled the wall behind Alaa in frames of KFAW7259 (4K) and CRO: hue ≈297° in both, wall `#B417B9` / `#C517C9`, falloff `#720079`, shadow `#48004A`. The old `#6d28d9` was ~263° (bluer) and did not match. `#B417B9` became `--accent`; `#e07ae4` is the text tint because `#B417B9` itself is only ~3.6:1 on black.
- **Black ground.** Owner asked for a black site. Tokens rewritten for dark; hard-coded light-only values fixed (featured card wash, design-to-theme blocks, navbar shadows, browser-frame dots, modal scrim, background orb). Background orbs dimmed to 0.22 so the hero glow stays the only strong magenta.
- **Portrait.** 60 frames pulled from KFAW7259's 4K cut segments (the full videos were too big to copy from his PC), scored for face sharpness, 24 best saved to `assets/face-frames/`. Owner chose the cutout style. Frame 06 (mouth closed, hands together, looking at camera). `birefnet-portrait` was killed by the 8 GB memory limit; `isnet-general-use` gave clean hair edges. The chair stays in the cutout (it is part of his on-camera look and reads as a dark silhouette).
- **Preloader.** Photo + name + a bar that fills in 2s, then the same `<img>` is translated/scaled onto the hero portrait's rect (WAAPI, 950ms) while the preloader ground fades to transparent; hero text, badges and reveals are held (`html.is-preloading`) until it lands. Lives outside `#app` so a language switch never re-runs it. Scroll is locked and reset to top during it.
- **Screenshots.** Re-captured all sites with Playwright on 2026-11-28 (desktop full page ≤3000px, mobile viewport). Al Mosaad's page overflows to 1630px wide on desktop, so its shot was scaled to 1440. **Fakhmestaa is down** ("This store is currently unavailable") → kept the old screenshots and did not overwrite them; `screenshot-projects.mjs` now keeps an existing file instead of writing a placeholder when a site fails, and accepts slugs as arguments.
- **Ninja** added after Alrajhi with the owner's numbers: delivery rate 39% → 83% (headline metric), 220000 sales (written "220K in sales"; the owner did not say the currency), online-payment funnel with free shipping, payment gateway activated, size chart rebuilt + size recommendation system. Added to the marquee. With 5 grid cards the odd last card is centred under the pairs.
- **Portrait replaced the same night.** The owner didn't like the video-frame cutout and sent three photos of himself (a close selfie, a walking shot, a standing shot). Picked **IMG_1216** (standing, looking at the camera, sharp, hand in pocket); the walking shot was softer and smaller, the selfie too close for a waist-up cutout. Alpha matting was turned off because it left a white fuzz on the shirt edge. Hero portrait narrowed to 340px max (preloader 230px) because the new crop is much taller than the old one.
- **2026-11-29: portrait replaced again + bar 1.5s.** Owner picked his mirror photo IMG_0620 over IMG_1216 (night flash beach photos were judged unsuitable: flash-flattened face, head tilted back). Bar shortened to 1.5s on his request. Hero back to 400px max because the new crop is wider.

## 2026-11-29 — Project pages, structure and motion (owner picked S1 S2 S3 S5 S7, A1 A2 A3 A4 A5 A6 A8 A9 A12)

- Researched portfolio structure/animation practice and gave the owner 7 structure + 12 animation ideas; he chose the set above and asked for maximum performance.
- **Project pages as real HTML files** (Vite multi-page), not hash routes: shareable links, indexable, and cross-document View Transitions only work between real documents. Pages are generated from `projects.js` so data stays in one place.
- **Modal removed** in favour of the pages (less JS on the home page, one way to read a story).
- **Intro video:** none of his reels is a pure self-introduction, so the CRO reel (most on-brand: "Conversion Rate: the number nobody can promise you") is used, labelled honestly as a clip from his channel, in Arabic. Poster = a frame of him, not the motion-graphic cover. Loaded on click only.
- **Timeline rail:** the journey is a horizontal carousel (owner rule), so the rail draws with vertical scroll and the carousel follows the step that just lit, unless the visitor is swiping it.
- **A2 bug avoided:** clipping the `<img>` with `clip-path` stopped Chrome from lazy-loading it (it counts as not visible); the reveal now wipes a cover off instead.
- Lighthouse aria-prohibited-attr: animated numbers/words had `aria-label` on spans; replaced with a visually-hidden copy of the text.
- Old files no longer used (can be deleted): `src/components/ProjectModal.js`, `src/components/Process.js`, `src/styles/components/modal.css`, `src/assets/images/portrait/alaa-674.webp|alaa-800.*|alaa-1100.webp`, `src/assets/images/hero/*` (only `assets/hero.JPG` must stay).
- `HANDOFF.md` added for the local Claude Code session: delete the unused files, build, commit, push, verify the live site, and three open questions for the owner. `assets/face-frames/` is now git-ignored (raw material, 21 MB).

## 2026-11-29 (later) — Owner answers: EGP, remove Fakhmestaa, no mirroring; Bahary added

- Ninja's 220,000 is **EGP revenue** → copy now says "220K EGP in sales" / "مبيعاته 220 ألف جنيه".
- **Fakhmestaa removed** (store down). Its two numbers left the site with it: the stats strip `1000+ Orders` became `83%` Delivery rate (Ninja, labelled as such), and the hero chip became "83% delivery rate" → scrolls to Ninja. Marquee reordered to match the Work order.
- Hero photo is **not** mirrored in Arabic (owner: no).
- **Bahary (bahary.shop) added after Ninja**, UAE oversized-menswear label. No number from the owner, so it is highlight-only ("UAE market · Oversized menswear") with no Challenge/Result, and "What I built" only describes what the live store shows. Screenshots captured 2026-11-29; the desktop capture is 900px tall because the store scrolls inside its own container.

## 2026-11-29 (night) — Stores shown on phones instead of desktop

- Owner noticed the stores were shown in desktop mode and wanted mobile. Agreed: his clients sell mostly through phones, his visitors come from TikTok/Instagram on phones, and a desktop screenshot shrunk onto a phone is unreadable. Swapping the image alone would have made very tall cards, so the cards were rebuilt: one row each, phone beside the story, alternating sides; Al Mosaad gets a fan of three phones (home, best sellers, product page); project pages put the phone next to the title and keep the desktop shot further down.
- New full-height mobile captures for every store (`scripts/screenshot-mobile.mjs`). Naila and Bahary, which only gave 900px on desktop, capture fully on mobile.
- The inside of each phone auto-scrolls while on screen (CSS, `100cqh` container units) and plays the "builds itself" reveal first. A9 (phone peeking from behind the desktop shot) was dropped as redundant.
- Performance: the first version let the browser fetch all eight tall phone images during the preloader (Lighthouse home 80, LCP 4.5s). They now load from `data-src` only near the viewport → home 91–97, project pages ~97–100.
- Contrast: highlight lines ("Official EMTOP importer", "UAE market…") used `--accent` (#b417b9, ~3.6:1 on black) → now `--accent-light`.

## 2026-11-29 — Phase A: put the black/magenta site live (merge -s ours)

- `origin/main` had three commits from 2026-11-15 (`1dc9a92`, `357d4e3`, `463d883`: a white redesign, a Supabase admin, a page without carousels) that this folder never received. The owner chose the black/magenta design, so `git merge -s ours origin/main` (commit `fd5e950`) keeps their history without taking any of their file changes and without a force-push. The scratch folder `Claude outputs/` was deleted; nothing referenced it. Live and verified: `/` plus all six `/work/<id>/` pages.

## 2026-11-29 — Phase B: admin dashboard back, connected to the new site (commit `4e17f35`)

- Restored from `463d883`: `admin.html`, `src/admin/`, `src/config/supabase.js`, `src/content/`, `supabase/`, `scripts/build-seed.mjs`, `vercel.json`, and `@supabase/supabase-js` at the same pinned `2.119.0`. Rules kept: the public site never loads supabase-js, it renders from the bundle or cache first and survives Supabase being down, an empty database means "not set up", RLS with public read and admin-only writes.
- **Data model:** `projects.screenshots` (jsonb) already holds every image key the phone-first site uses (`mobileFull`, `mobileGallery`, `desktop`, `mobile`, `desktopSecondary`, `mobileSecondary`), so no new image columns; `migrations/2026-11-29-phone-first.sql` makes sure the columns exist on an older database, allows no challenge/result, and enforces a single featured project (partial unique index). The form edits all of these keys, including a multi-file "More phone pages" gallery.
- **Content sync:** `migrations/2026-11-29-sync-content.sql` makes the table match `src/data/projects.js` (upserts the six, deletes `fakhmestaa`, order by position) and leaves projects added in the dashboard alone. It is generated by `npm run build-sync` and was **not run by Claude**: the owner pastes it into the Supabase SQL editor.
- **Re-render safety:** the store compares live content to what is on screen ignoring key order and null/missing, so a database equal to the bundle never re-renders; a real change re-renders after the preloader finishes (so the portrait fly-in is not cut).
- **Cache key bumped to `alaa-portfolio-content-v2`** so a browser holding the Nov 15 shape (with Fakhmestaa) ignores it.
- **Project pages for dashboard-only projects:** a generic `work/index.html` (`noindex`, not in the sitemap) renders `?id=<id>` from the store; "View story" links to `/work/<id>/` only for ids built into the site (`__PROJECT_PAGES__`). The optional "Publish" button was skipped: it would need a GitHub token in the browser.
- A new UI string `caseStudy.notFound` (EN + AR) for an unknown project id; no existing copy or number changed. `brandNames` in `src/data/stats.js` was removed (the marquee reads project names from the store).
- Dashboard restyled with the black/magenta tokens; still English and left-to-right, `noindex`.

## 2026-11-29 (afternoon) — Less space under the hero and at the end

- Owner: the stats under the hero took too much height, and the end of the page wasted space.
- Stats: 252px → 128px on desktop, 314px → 112px on phones. One row of four at every width (the numbers are short enough), so the carousel and its arrows went away. Smaller numbers, smaller labels.
- Contact: 1124px placeholder → ~350px desktop / ~470px phones. Smaller title, cards as one row (desktop) or compact rows with the icon beside the text (phones), no carousel, no second row of social icons (the footer directly below has them). Phone numbers and email are wrapped in `<bdi dir="ltr">` so they don't flip in Arabic.
- Footer: one slim line (socials on top on phones). The phone WhatsApp bar now hides over the footer too, so the footer no longer needs a tall bottom padding.
- About: bottom padding trimmed so the gap before Contact is smaller.
- Second pass the same afternoon (owner: the brand-name marquee is too big, save space wherever possible): marquee 114 → 54px; section padding 112/64 → 80/48px; section-head margin 48 → 32px; card phones on phones 250 → 210px; hero portrait on phones 76vw → 66vw; intro video 260 → 220px; featured card padding 32 → 24px. Whole page: desktop 9238 → 8839px, phones 12445 → 11189px (−10%). Nothing removed, only spacing and sizes.

## 2026-11-29 — New link-preview (Open Graph) images

Owner: when he sends the portfolio link, the preview card still shows the old white design.
- New `scripts/make-og-images.mjs` (`npm run og`) renders 1200×630 JPGs with Playwright into `public/og/`: `home.jpg` (cutout portrait, name, title, 30+ / 5x / 83%, black + #B417B9) and one per project (`<id>.jpg`: the store inside a phone, name, metric or highlight).
- `index.html` and the generated `work/<id>/index.html` pages point to them (with width/height/alt); `work/index.html` uses `home.jpg`.
- New file paths on purpose: WhatsApp / Facebook / LinkedIn cache previews by image URL, so a new URL forces a fresh fetch for new shares. Old `public/og-image.jpg` is no longer referenced (kept, harmless).
- Re-run `npm run og` after changing a project's screenshot, metric or the portrait.
