# CLAUDE.md — Alaa Elmasry · Shopify Developer Portfolio

You are building a personal portfolio website for **Alaa Elmasry**, a Shopify developer and conversion (CRO) specialist. Read this whole file before writing any code. It is the single source of truth for content, design, structure, and workflow.

---

## Status: live

The site is built and deployed at **https://3laaelmasry.github.io/** (repo: `3laaElmasry/3laaElmasry.github.io`). Phases 0–7 below are complete.


This file is kept up to date as the **current** source of truth, not just the original brief — sections 3 and 4 in particular reflect owner-requested changes made after the initial launch (project order, the navbar logo, and which sections are carousels vs. static cards). `DECISIONS.md` has the full chronological history, including approaches that were tried and then reverted (e.g. a chat-interface redesign of the Work section, reverted back to cards because the owner didn't like it).

---

## 0. Operating mode: work autonomously, end to end

- The owner has pre-approved this whole task. **Do not stop to ask for confirmation** between phases. Make sensible decisions, note them in `DECISIONS.md`, and keep going.
- Only stop if something is truly blocking (e.g. `gh` is not authenticated and you cannot push). In that case, finish everything else first, then explain exactly what the owner must do.
- Follow the phases in section 9 in order. Commit after every phase.
- When you finish, push to GitHub, deploy to GitHub Pages, and report the live URL.

---

## 1. Skills to use (installed globally)

Use these skills at the stages below. Load each one before the work it covers.

| Skill | When to use it |
|---|---|
| `frontend-design` | Phase 2–3. Overall visual direction, layout, motion, making it look distinctive and not "template-like". |
| `ui-design` | Phase 3. Components: project cards, browser mockups, buttons, stats, nav, spacing, and the type scale. |
| `copywriting` | Phase 4. Write and polish all EN + AR copy (hero, project stories, services, CTAs). |
| `personal-brand-video` | Phase 4. **Only as a source of Alaa's voice, story, and positioning.** Do not write video scripts. Use its "Who he is" and "Voice" sections to keep the copy consistent with his personal brand. |
| `web-design-guidelines` | Phase 5. Audit the finished site (accessibility, UX, performance, responsiveness) and fix every issue it finds. |

---

## 1b. Team setup: you are the Chief Agent

You (the main session) are the **Chief Agent**. You own the vision, the design decisions, and the quality bar. You delegate routine, well-specified work to the subagents in `.claude/agents/` so the work runs on cheaper models and your own context stays clean.

### The team

| Subagent | Model | Owns |
|---|---|---|
| `asset-worker` | sonnet | Phase 1: the hero crop script, project screenshots, and image optimization. Returns the file paths and a short visual check. |
| `component-builder` | sonnet | Phase 3: the **simple** sections (StatsStrip, BrandsMarquee, Services, Engineering pieces, Timeline, About, Contact, Footer, WhatsAppFab) and their CSS files, following the tokens and patterns you already built. |
| `copy-writer` | sonnet | Phase 4: fills `src/i18n/en.js`, `src/i18n/ar.js`, and the copy fields in `src/data/*.js` using the `copywriting` + `personal-brand-video` skills. |
| `qa-auditor` | sonnet | Phase 5: runs the build, takes Playwright screenshots (EN/AR, desktop/mobile), and runs the `web-design-guidelines` audit. It **reports** issues and does not fix them. |
| `deployer` | haiku | Phase 6: the git remote, the GitHub repo, the Pages workflow, the push, and watching the run. Returns the live URL or the exact error. |

### What the Chief does itself (don't delegate these)

- Phase 0 setup and Phase 2 (design system: tokens, base, layout, i18n core, and the first reference component) using `frontend-design` + `ui-design`. Everything else copies from this, so it must be right.
- The **signature pieces**: Navbar, Hero, Preloader, Work, FeaturedProject, ProjectCard, BrowserFrame, CaseStudy.
- Reviewing every subagent's output, fixing what QA reports, and making the final decisions.

### Delegation rules (to save tokens without losing quality)

- **Give a complete brief.** Subagents start with a blank context. Each delegation includes the exact files to create or edit, the relevant CLAUDE.md sections by number (tell them to read only those), the files to use as a pattern (e.g. "match `src/components/Hero.js` and `src/styles/components/hero.css`"), and the done criteria.
- **Batch.** Send one `component-builder` call with a group of related sections, not one call per tiny file. Don't spawn a subagent for something you can do in one or two edits yourself.
- **Parallelize independent work.** For example, run `asset-worker` while you build the design system. Launch parallel subagents in the same message.
- **Keep returns short.** Subagents return a short summary (files changed, issues, anything unsure), not full file contents.
- **Review cheaply.** Check results with `npm run build`, targeted reads, and screenshots. Don't re-read every file.
- **Escalate.** If a subagent's output is below the bar twice on the same task, do it yourself.

---

## 2. Owner profile (source of truth: never invent beyond this)

- **Name:** EN **Alaa Elmasry**, AR **علاء المصري**. Use only this name everywhere on the site. His CV says "Alaa Saeed"; do **not** use that name.
- **Role:** Shopify Developer & Conversion (CRO) Specialist, with a back-end engineering (.NET / C#) background. He builds custom Liquid, Online Store 2.0 theme sections, and conversion-focused stores.
- **Markets:** Egypt, Saudi Arabia, UAE / Gulf, US.
- **Story:** He started programming at 18, with a software engineering base (OOP, DSA, .NET backend). He studies BIS at Benha University (graduating 2027). Companies rejected him because he's a student, so he went freelance, found Shopify, and was working with 20+ brands in under 5 months.
- **Differentiator:** He has engineering depth, so he builds custom, fast solutions instead of stacking apps. He also understands the customer journey, so the stores he builds are designed to convert.
- **Proof numbers (use exactly these):**
  - `30+` brands built (updated by the owner 2026-11-29; was 20+. The timeline's "< 5 months: 20+ brands" stays, because that is what he reached in his first 5 months)
  - `20K+` followers
  - `5x` sales (Rull Clothes)
  - ~~`1000+` orders in under 3 months (Fakhmestaa)~~ — Fakhmestaa was **removed from the site** on 2026-11-29 (store down, owner's call); don't use this number on the site.
  - `39% → 83%` delivery rate and `220K EGP` in sales (Ninja)
  - `99%` client satisfaction
  - `< 3 days`: full store delivery (Naila)
  - `300+` algorithmic problems solved (LeetCode, Codewars, Codeforces)
- **Voice:** Direct, honest, and focused on results. No hype, no guru clichés. The Arabic copy is simple, friendly Egyptian colloquial with short sentences. The English copy is confident and concise.

### Contact & socials

| Channel | Value |
|---|---|
| WhatsApp / Phone | `+20 108 085 0238` → `https://wa.me/201080850238` |
| Email | `3laaelmasry2005a@gmail.com` |
| Instagram | https://www.instagram.com/3laa_elmasry0 |
| TikTok | https://www.tiktok.com/@elmasryshopify |
| Facebook | https://www.facebook.com/laalmsry.427007 |
| LinkedIn | https://www.linkedin.com/in/alaaelmasry |
| GitHub | https://github.com/3laaElmasry |

WhatsApp CTA links must include a prefilled message:
- AR: `أهلاً علاء، شفت البورتفوليو بتاعك وعايز أتكلم معاك عن مشروع Shopify`
- EN: `Hi Alaa, I saw your portfolio and I'd like to talk about a Shopify project`

(URL-encode the text with `encodeURIComponent`.)

### Engineering background (from his CV)

This is Alaa's **differentiator**: he is a real software engineer who builds Shopify stores, not only a theme installer. Use it to support the Shopify work. It must not compete with the Shopify projects. It goes in `src/data/experience.js`, `src/data/skills.js`, and `src/data/devProjects.js`.

#### Experience

**Back-End Developer (Full-Time), Weja Company** · Mar 2024 – Dec 2024. This was e-commerce platform work.
- Improved related-product matching logic: **+25% relevance** and **−15% search errors**.
- Fixed critical bugs in product display and search accuracy: **−30% error reports**.
- Built a proof-of-concept **fake-review detection** system to protect review integrity and customer trust.
- Worked in Agile sprints with cross-functional teams and delivered features ahead of schedule.

AR summary: اشتغل Back-End Developer في شركة Weja على منصة e-commerce. حسّن ترشيح المنتجات المرتبطة بنسبة ٢٥٪، وقلّل أخطاء البحث ١٥٪ وبلاغات الأخطاء ٣٠٪، وبنى نظام لكشف الريفيوهات المزيفة.

#### Problem solving

**300+** algorithmic problems solved across **LeetCode, Codewars, and Codeforces** (DSA, C++ / C#). Mention it as proof of engineering depth. Example angle: "The same thinking that solves 300+ algorithm problems is what makes your store fast and clean." Don't invent rankings, ratings, or badges.

#### Skills (group them like this)

| Group | Skills |
|---|---|
| Shopify | Liquid, Online Store 2.0 sections & blocks, custom theme development, CRO, sales funnels, store setup & launch |
| Front-end | HTML, CSS, JavaScript, responsive/mobile-first UI |
| Back-end | C#, ASP.NET Core (Web API & MVC), Entity Framework Core, REST APIs, JWT auth, role-based authorization |
| Databases | SQL Server, query optimization, stored procedures, indexing |
| Engineering | OOP, SOLID, Clean / N-Tier Architecture, Dependency Injection, Repository & Unit of Work, DSA, C++, unit testing (xUnit / NUnit) |
| Tools | Git, GitHub, Postman, Swagger, Visual Studio |

Show the skills as grouped chips. **No percentage bars or proficiency dots** (they look made up).

#### Dev projects (secondary, smaller cards; no screenshots needed)

| Project | Stack / what it does | Links |
|---|---|---|
| **Bulky Book**: full-stack bookstore | ASP.NET Core MVC, N-Tier, Repository/Unit of Work, role-based access, Facebook login, order-management dashboard | [GitHub](https://github.com/3laaElmasry/Bulky) · [Live](https://bulkybookstore.runasp.net) |
| **Learnava**: course platform | ASP.NET Core MVC, EF Core, Razor Pages, auth, AJAX DataTables, responsive UI | [GitHub](https://github.com/3laaElmasry/Learnava) · [Live](https://learnavaacademy.runasp.net) |
| **Clinic Manager**: REST API | ASP.NET Core, 3-Tier, JWT, role-based authorization, patients/doctors/appointments, Swagger | [GitHub](https://github.com/3laaElmasry/ClinicManager) |
| **Threads**: microblogging API | ASP.NET Core, Clean Architecture, JWT, posts/comments/users, Swagger | [GitHub](https://github.com/3laaElmasry/Threads) |

Put Bulky Book first because it's e-commerce, which is the most relevant to Shopify clients.

#### Education

B.Sc. Business Information Systems, **Benha University** (expected 2027). AR: بكالوريوس نظم معلومات إدارية، جامعة بنها (متوقع ٢٠٢٧).

#### Journey timeline (for the About section)

1. **Age 18**: started programming (C++, DSA, then C# / .NET).
2. **2024**: Back-End Developer at Weja (e-commerce).
3. **Companies rejected him for being a student**, so he went freelance and found Shopify.
4. **< 5 months**: 20+ brands across Egypt, Saudi Arabia & the Gulf, with 99% satisfaction.
5. **Now**: building conversion-focused Shopify stores while finishing his degree (2027).

---

## 3. Projects: the heart of the portfolio

**The whole site exists to sell these projects.** Each project is a mini case study: Brand → Challenge → What I built → Result. The result/metric is always the most prominent element on the card.

**Rules**

- Never invent numbers, testimonials, or client quotes. Projects without a hard metric get a *qualitative highlight* instead (given below).
- Show a **real screenshot** of each live site (see phase 1) inside a browser-frame mockup.
- Every card links to the live site (`target="_blank" rel="noopener"`).

### Display order and layout

**Current (owner-requested; Ninja added 2026-11-28, Bahary added and Fakhmestaa removed 2026-11-29):**

1. **Al Mosaad (EMTOP)**: *featured*. It gets a full-width, large card with desktop and mobile screenshots side by side. It has no hard metric, so the card shows its qualitative highlight ("Official EMTOP importer") in the large accent slot instead of a number.
2. **Alrajhi Industry**
3. **Ninja** (placed after Alrajhi by the owner)
4. **Bahary** (UAE brand, placed after Ninja by the owner)
5. **Rull Clothes**
6. **Naila**

Projects 2–6 go in a 2-column grid on desktop (the odd last card sits centred under the pairs, same width) and 1 column on mobile.

> **Fakhmestaa was removed** (2026-11-29): fakhmestaa.com shows "This store is currently unavailable" and the owner chose to remove it. Its data, screenshots and page are gone; the stats strip's `1000+ orders` became `83%` delivery rate (Ninja) and the hero chip `1000+ orders` became `83% delivery rate`. Its old entry below is kept for history only.

> Originally Rull Clothes was featured first (it has the flashiest number, ×5 sales) and the order was Rull → Fakhmestaa → Naila → Al Mosaad → Alrajhi. The owner explicitly asked for the order above instead, and confirmed Al Mosaad should keep the featured full-width treatment despite having no hard number. If the order changes again, remember the featured slot's component (`FeaturedProject.js`) must handle both the "has a `metric`" and "highlight-only" cases — see `ProjectCard.js`'s same ternary for the pattern.

### Project data

Put this in `src/data/projects.js` as structured data with `en` and `ar` fields. The copywriting skill may polish the wording, but it must not change facts.

---

#### 1. Rull Clothes (featured)
- **URL:** https://www.rullclothes.com/products/premium-essential-tee-38 (screenshot the homepage `https://www.rullclothes.com` + this product page)
- **Category:** Egyptian clothing brand · Fashion
- **Metric:** `5x` sales / `×5` المبيعات
- **Services tags:** Redesign · Sales Funnel · CRO · Trust System
- **Challenge (EN):** The brand had traffic, but visitors weren't turning into buyers, and the old store didn't build enough trust to compete.
- **What I built (EN):** A full redesign and a complete customer funnel built around trust: a clear product page with a size guide, related-product upsells, visible shipping and 14-day return policies, a free-shipping threshold, and a direct WhatsApp line.
- **Result (EN):** The brand stayed competitive and **grew sales 5x**, turning far more visits into paying customers.
- **AR:** براند ملابس مصري. بعد ريديزاين كامل للموقع وبناء سيستم وفانل كاملة للعميل بتخليه يثق في البراند، حوّلنا أكبر عدد من الزيارات لعملاء. البراند قدر يكمل في السوق و**ضاعف مبيعاته ٥ أضعاف**.

#### 2. Fakhmestaa (REMOVED from the site 2026-11-29, kept for history)
- **URL:** https://fakhmestaa.com/
- **Category:** Egyptian footwear brand · Sneakers & accessories
- **Metric:** `1000+` orders in `< 3 months` / `+١٠٠٠ أوردر في أقل من ٣ شهور`
- **Services tags:** Store Build · Sales Funnel · Mass-market targeting
- **Challenge (EN):** Reaching a broad, mass-market Egyptian audience that buys with confidence only when the experience feels familiar and simple.
- **What I built (EN):** A full funnel written and designed to speak the language of the mass-market customer: clear offers and discounts, WhatsApp order confirmation, local payment (InstaPay), and fast-delivery messaging.
- **Result (EN):** **1000+ orders in under 3 months.**
- **AR:** براند أحذية مصري شعبي. بنينا فانل كاملة بتخاطب الفئة الشعبية بلغتها. في أقل من ٣ شهور البراند وصل لأكتر من **١٠٠٠ أوردر**.

#### 3. Naila
- **URL:** https://naila-eg.com
- **Category:** Egyptian womenswear brand · Fashion
- **Metric:** `< 3 days` full store / `أقل من ٣ أيام`
- **Services tags:** Full Store Build · Fast Launch
- **Challenge (EN):** The owner wanted to launch immediately, with no time for a long build cycle.
- **What I built (EN):** A complete, elegant store with collections, best sellers, video product showcases, and seasonal campaign sections, delivered from zero to live.
- **Result (EN):** **Fully live in under 3 days.**
- **AR:** براند ملابس حريمي مصري. الموقع اتبنى بالكامل في **أقل من ٣ أيام** علشان المالك كان عايز يبدأ بسرعة.

#### 4. Al Mosaad × EMTOP
- **URL:** https://almosad-emtop.com/
- **Category:** Power tools · Sole official importer of EMTOP in Egypt
- **Highlight (no hard metric):** `Official EMTOP importer` / `المستورد الرسمي الوحيد لـ EMTOP`
- **Services tags:** Large Catalog · Arabic RTL Store · B2B/B2C
- **What I built (EN):** An Arabic-first store for the sole official importer of the global EMTOP brand. It has a large multi-category catalog (cordless, electric, air tools, hand tools, measuring, safety), warranty and cash-on-delivery trust signals, and easy browsing for professionals.
- **AR:** شركة المسعد، المستورد الوحيد والرسمي لماركة EMTOP العالمية للصناعات الكهربائية. متجر عربي بكتالوج كبير متقسم بشكل يسهّل على المحترفين يوصلوا للي محتاجينه.

#### 6. Ninja (added 2026-11-28)
- **URL:** https://ninjawear-store.myshopify.com/
- **Category:** Egyptian streetwear brand · Fashion (hoodies, zip sets, wide pants; EGP, cash on delivery, 14-day exchange)
- **Metric:** `39% → 83%` delivery rate / نسبة التسليم. Owner's facts: the store had **220,000 EGP in sales** (owner confirmed pounds, 2026-11-29; written "220K EGP in sales" / "مبيعاته 220 ألف جنيه"), but only **39%** of orders were delivered; raised to **83%**.
- **Services tags:** Sales Funnel · Online Payment · Size Recommendation · CRO
- **What I built (owner's words):** a full funnel that encourages the customer to pay online and get free shipping; activated the online payment gateway; the size chart was causing returns, so it was redone and a size-recommendation system was built.

#### 7. Bahary (added 2026-11-29)
- **URL:** https://bahary.shop
- **Category:** UAE menswear brand · Fashion (oversized sets, sweatpants, sweatshirts, T-shirts; English, AED, WhatsApp +971)
- **Highlight (no hard metric yet):** `UAE market · Oversized menswear` / `السوق الإماراتي · ملابس رجالي أوفرسايز`
- **Services tags:** Store Build · UAE Store · AED Pricing · Shop the Look
- **What I built (EN):** written from what the live store shows (shop by category, best sellers, new arrivals, every piece in every colourway, "Shop the Look" to the full set, WhatsApp line). The owner gave no challenge, result or number; it has no Challenge/Result steps until he does. **Do not invent a metric.**
- The desktop capture is only 900px tall (the store scrolls inside its own container, like Naila), so the hover-scroll on its card has nothing to scroll.

#### 5. Alrajhi Industry
- **URL:** https://alrajhiindustry.com
- **Category:** Doors & décor · Saudi Arabia 🇸🇦
- **Highlight (no hard metric):** `Saudi market · Al Rajhi group` / `السوق السعودي · مجموعة الراجحي`
- **Services tags:** KSA Store · Arabic RTL · Tabby/Tamara · Quote requests
- **What I built (EN):** A store for one of the Al Rajhi group companies, specialized in luxury doors, windows, and décor. It includes Tabby/Tamara installments, price-quote requests, and a premium Arabic experience for Saudi customers.
- **AR:** أحد أفرع سلسلة شركات الراجحي بالسعودية، متخصص في الديكورات والأبواب الفاخرة. متجر عربي بتجربة فخمة للعميل السعودي، مع تقسيط تابي وتمارا وطلب عروض أسعار.
- ⚠️ **Do NOT mention Al Rajhi Bank anywhere.** Say only "one of the Al Rajhi group of companies".

### Project card anatomy — PHONE FIRST (owner request, 2026-11-29)

> **Current:** stores are shown **on a phone**, the way their customers shop them (owner: "I want them in mobile mode"). Each card is one row: a phone mockup (`components/PhoneFrame.js`, `phone.css`) with the store's full-height mobile capture inside, beside the story; the phone side alternates card by card on desktop, and sits on top on phones. The page inside the phone auto-scrolls slowly while it is on screen (faster on hover) and first "builds itself" (wireframe → wipe). The featured project (Al Mosaad) is a fan of three phones: home in front, best-sellers and a product page behind. Project pages put the phone beside the title and show the desktop screenshot lower down as a secondary view. Full-height mobile captures come from `scripts/screenshot-mobile.mjs` (390px at 2x, capped at 2600 CSS px, saved 600px wide as `<slug>-mobile-full.webp`); extra pages per project are listed in `screenshots.mobileGallery`. Phone images are only requested when the phone is ~400px from the screen (`data-src`, `utils/phonePlay.js`). The diagram below is the original desktop-frame card, kept for history.

### Project card anatomy (original, inspired by the reference)

```
┌───────────────────────────────────────────┐
│  [browser mockup: ● ● ●  rullclothes.com ]│  ← real screenshot inside, slow scroll on hover
│  [          screenshot                   ]│
├───────────────────────────────────────────┤
│  FASHION · EGYPT               (mono, dim)│
│  Rull Clothes                     (title) │
│  ×5  Sales                 (huge, accent) │
│  One-line story…                          │
│  [Redesign] [Funnel] [CRO]        (chips) │
│  Visit live store ↗        View story →   │
└───────────────────────────────────────────┘
```

- **Hover:** the card lifts 4px, the border turns accent, and the screenshot inside the browser frame slowly scrolls down (a tall full-page screenshot with `object-position` animated on hover). This is the signature interaction.
- **"View story →"** opens the project's own page `/work/<id>/` (2026-11-29; it used to open a modal, which was removed). The page shows the result, Challenge / What I built / Result, the desktop and mobile screenshots, the tags, the live link, a WhatsApp CTA and the next project.
- Under every card: "Want results like this for your store?" → WhatsApp with the project named (`ProjectCta.js`).

---

## 4. Site structure (sections in order)

> **Carousels (owner-requested, 2026-09-26):** every section below that lists multiple repeated cards is a horizontally scrollable carousel (scroll-snap track + prev/next buttons, via the shared `utils/carousel.js` / `components/CarouselNav.js` / `styles/components/carousel.css`), **except Selected Work (`#work`)**, which the owner explicitly wants to stay as static cards (featured card + grid; each card links to its own project page, see 4b) — it is the one deliberate exception. This applies to: Stats strip, Services, Engineering's proof row / Skills / Dev Projects, About's Timeline and its Markets/Education pair, and Contact's 3 cards. (Process stopped being a carousel on 2026-11-29: it is now a static strip under Services.)

1. **Navbar** (sticky, blurred dark glass). Logo "Elmasry." (changed from "Alaa." per owner request) · links: Work · Services · Engineering · About · Contact · language toggle `ع / EN` · WhatsApp button. Mobile: hamburger with a full-screen menu.
2. **Hero**
   - The portrait renders *first* in the markup (owner request: "photo at the beginning"), with the text content after it. Because CSS Grid places track 1 at the inline-start side, this puts the portrait at the top on mobile (single column) and on the reading-start side per language on desktop — right in Arabic, left in English. The column-width ratio is flipped to match (text column keeps the larger share either way).
   - Availability pill with a pulsing green dot: "Available for new projects" / "متاح لمشاريع جديدة"
   - Headline:
     - EN: **"I build Shopify stores that sell."**
     - AR: **"ببني متاجر Shopify بتبيع… مش بس شكلها حلو."**
   - Sub (EN): "Custom-coded, conversion-focused stores for brands across Egypt, Saudi Arabia & the Gulf."
   - Sub (AR): "متاجر مبرمجة مخصوص ومبنية على الكونفرجن، لبراندات في مصر والسعودية والخليج."
   - CTAs: primary "Start your project on WhatsApp" / "ابدأ مشروعك على واتساب", secondary "See my work" / "شوف شغلي" (scrolls to #work).
   - Quick-jump chips under the CTAs (idea from the reference's quick replies): `×5 Rull Clothes` · `83% delivery rate` (Ninja) · `Built in 3 days`. Each one scrolls to and highlights that project's card (`Hero.js`'s `initHero` looks up `[data-project-id="..."]` and toggles `.project-card--highlight`).
   - The hero portrait (section 5) with a soft accent glow behind it and 2 floating mini "stat badges" (`30+ Brands`, `99% Satisfaction`).
   - **Preloader (owner request, 2026-11-28):** on first load a full-screen black preloader shows the same cutout portrait over a magenta glow, his name, and a thin bar that fills in **1.5 seconds** (owner changed it from 2s on 2026-11-29; `FILL_MS` in `Preloader.js` and `--preload-duration` in `preloader.css` must match); then the photo flies down into its place in the hero (FLIP with the Web Animations API) while the preloader background clears, and only then do the headline words, reveals and badges play. Code: `components/Preloader.js` (`runPreloader`, called once from `main.js`, never re-run on language switch) + `styles/components/preloader.css`; `index.html` starts with `class="is-preloading"` on `<html>`. The preloader image and the hero image MUST stay the same file and the same bottom mask, or the hand-off shows a jump. Reduced motion: no bar, no flight, it just clears after ~0.4s.
> **2026-11-29 (afternoon), owner: "the numbers under the hero take too much of the screen", "the end of the portfolio takes space":** the Stats strip is now a slim single row of four (no carousel, ~128px tall on desktop, ~112px on phones instead of 252/314). Contact is shorter: smaller title, the three contact cards are one row on desktop and compact icon-beside-text rows on phones (no carousel), and the social icons are no longer repeated there (they stay in the footer right below). The footer is one slim line. The phone WhatsApp bar also hides while the footer is on screen. So Stats and Contact are no longer carousels; the other carousels stay. Same day, second pass: the brand-name marquee is a slim ticker (~54px instead of 114px: smaller italic names, less padding), sections use 80px vertical padding (48px on phones) instead of 112/64, section heads have less space under them, phones on the project cards are 210px max on phones (was 250), the hero portrait on phones is 66vw (was 76vw), and the intro video is 220px wide. Page height: desktop 9238 → 8839px, phones 12445 → 11189px.

3. **Stats strip**: 4 counters that animate once when visible: `30+` Brands · `20K+` Followers · `5x` Sales growth · `83%` Delivery rate (Ninja). Now a carousel (see note above); the counter animation still works because `initCounters()` observes `[data-counter]` elements regardless of the scroll container.
4. **Brands marquee**: an infinite, slow scrolling row of the 6 brand names in stylized text (no fake logos). It pauses on hover and is disabled with `prefers-reduced-motion`. (Not a carousel — it's already a continuous scroll.)
5. **Selected Work (`#work`)**: section 3. Title: "Selected Work" / "شغل مختار". Subtitle: "Real brands. Real numbers." / "براندات حقيقية. أرقام حقيقية." **Stays as static cards — the one section excluded from the carousel conversion.** (A chat-bot redesign of this section was tried and explicitly rejected by the owner; see `DECISIONS.md`. Do not re-attempt it without being asked.)
6. **Services (`#services`)**: 5 cards, now a carousel. Each card shows a real screenshot of a free Shopify Theme Store demo (Dawn, Craft, Sense, Origin) above the icon/title/description — **never a Shopify logo**. The image uses a plain top-fade treatment, deliberately not the `BrowserFrame` browser-chrome-plus-domain treatment used for real client projects, so visitors don't mistake a generic theme demo for client work.
   - Custom Shopify Store Build / بناء متجر Shopify من الصفر
   - Theme Design from Scratch / تصميم ثيم Shopify من الصفر (added 2026-11-15): a design made for the brand, then coded into a full Shopify theme. Its card has no theme screenshot; it renders the `DesignToTheme.js` design-to-code illustration instead.
   - Redesign & Rebrand / ريديزاين للمتجر
   - Sales Funnel & CRO / فانل وتحسين التحويل
   - Custom Liquid Sections (no app bloat) / سكشنز Liquid مخصوصة من غير تطبيقات تقيلة
7. **Process**: no longer its own section (2026-11-29). Its 4 numbered steps are a compact strip at the bottom of Services ("How I work" / "إزاي بشتغل").
8. **Engineering Edge (`#engineering`)**. Title: "Engineer first. Shopify developer second." / "مهندس برمجيات قبل ما أكون مطوّر Shopify." Sub: "Why my stores are faster and cleaner than app-stacked templates." / "ليه متاجري أسرع وأنضف من التمبلتس المليانة تطبيقات." Contents, in this order:
   - **Proof row** of 3 mini stats: `300+` problems solved (LeetCode · Codewars · Codeforces) · `+25%` product-match relevance at Weja · `−30%` error reports at Weja. Now a carousel.
   - **Experience card**: Weja Company with the 4 bullets. Stays a single static card (nothing to paginate with one item).
   - **Skills** and **Dev projects** (below) are folded inside a `<details>` "Tech stack & side projects" / "الأدوات والمشاريع الجانبية" (2026-11-29), so the section reads in one glance.
   - **Skills**: grouped chips (see "Skills" in section 2). Now a carousel (one group per slide).
   - **Dev projects**: 4 compact code-style cards (dark card, mono font, a small `</>` or terminal header). Each card has the name, a one-line description, stack chips, and GitHub ↗ / Live ↗ links. These must look clearly *secondary* to the Shopify project cards. Now a carousel.
9. **About (`#about`)**: the intro video (his CRO reel, see 4b), the journey timeline (section 2) with the scroll-drawn rail, the engineering-depth differentiator, the markets served, and education. The side photo is IMG_1216 (`src/assets/images/about/`), deliberately a different photo from the hero.
   - The **Timeline** is now a carousel of horizontal numbered cards (year + text), not the original vertical connected-line list — the "journey" metaphor changed shape, but the owner's carousel request was explicit and unqualified.
   - The **Markets served / Education** pair is also a small 2-item carousel.
10. **Final CTA + Contact (`#contact`)**: big line: "Your store should be selling more. Let's fix that." / "متجرك المفروض يبيع أكتر. يلا نصلّح ده." Contact cards for WhatsApp (#25D366 icon), Email, and Phone — now a carousel — plus a social icons row (Instagram, TikTok, Facebook, LinkedIn, GitHub), which stays a plain row.
11. **Footer**: © year, "Alaa Elmasry / علاء المصري", socials, "Built by Alaa".
12. **Floating WhatsApp button** (bottom corner; it mirrors in RTL).

---

## 4b. Update 2026-11-29: project pages, structure and motion (owner-chosen from a list of ideas)

The owner picked these from a numbered list (S = structure, A = animation). All are live in code:

- **S1 — a page per project:** `work/<id>/index.html` (generated by `scripts/gen-project-pages.mjs`, run automatically by `npm run build` via `prebuild`; never edit the generated HTML) → `src/project.js` → `components/CaseStudy.js` + `styles/components/case-study.css`. Result first, then Challenge → What I built → Result as numbered steps, extra screenshots, a WhatsApp CTA, and a "Next project" card. The story **modal was removed**; "View story" links to the page. `vite.config.js` builds every `work/*/index.html` as its own entry. The sitemap is regenerated by the same script. Navbar links on project pages point back to `/#section` (`Navbar(lang, { onHome: false })`).
- **S2 — intro video:** `components/IntroVideo.js` in About shows `src/assets/video/intro.mp4` (his CRO reel, 720p, ~3 MB) with `intro-poster.jpg`; the file is only requested when the visitor presses play. Swap the clip by replacing those two files.
- **S3 — CTA after every project:** `components/ProjectCta.js`; the WhatsApp message is the required prefilled message plus "(something like <project>)" (`site.whatsappProjectSuffix`).
- **S5 — shorter page:** Process is no longer its own section: its 4 steps are a compact numbered strip under the Services carousel (`process-strip` in `Services.js` / `process.css`). Engineering shows the proof row + Weja card; Skills and Dev Projects sit inside a `<details>` "Tech stack & side projects".
- **S7 — phones:** a WhatsApp bar fixed to the bottom (`components/MobileCta.js`, `mobile-cta.css`) appears after the hero and hides at the contact section; the round FAB is hidden below 768px.
- **A1** hero badges spring out from behind the portrait after the preloader and their numbers count up (`Hero.js`, `utils/preloaded.js` → `preloader:done` event). **A2** project screenshots (now inside the phones) "build themselves": wireframe first, then a cover wipes off (`utils/buildReveal.js`, `build-reveal.css`; the image itself is never clipped, because a clipped lazy image never loads). **A3** result numbers count up, the arrow in "39% → 83%" draws (`utils/metricCount.js`). **A4** a rail under the journey cards draws with scroll and lights each step (`utils/scrollFx.js`, `TimelineRail`). **A5** the contact line lights up word by word (`data-light-words`). **A6** a magenta light follows the pointer, drifting on touch (`utils/cursorLight.js`). **A8** card ↔ project page screenshot morph (cross-document View Transitions, `view-transitions.css`, `--vt-name: shot-<id>`). **A9** (phone sliding out from behind the desktop screenshot) was **removed** when the cards became phone-first; the phone itself is now the main view. **A12** language switch cross-fades (`utils/langSwap.js`; `applyDocumentLang` is called inside the transition, not in `setLang`).
- All motion is off under `prefers-reduced-motion`. The preloader shows once per visit (sessionStorage), so returning from a project page doesn't replay it.
- **Performance:** cards load 720px screenshot twins (`-720.webp`, `scripts/make-card-images.mjs`, re-run after new screenshots) with `srcset`; Google Fonts load non-blocking; the portrait is preloaded; far sections use `content-visibility: auto`. Lighthouse mobile (local preview, 2026-11-29): home 95 / 96–100 / 100 / 100 (LCP is held by the 1.5s preloader on purpose), project page 100 / 100 / 100 / 100.
- About now uses IMG_1216 (`src/assets/images/about/`), so it doesn't repeat the hero photo.

---

## 4c. Admin dashboard (owner-requested, restored 2026-11-29)

- **Where:** `https://3laaelmasry.github.io/admin.html` (`admin.html` + `src/admin/`, a second Vite entry, `noindex`, English and left-to-right, black/magenta tokens). It is the only place `@supabase/supabase-js` (pinned `2.119.0`) is loaded; `grep supabase dist/assets/main-*.js` must find nothing.
- **What it edits:** projects (text in EN + AR, number or highlight, optional challenge/result, tags, featured, visible, order, and every image: full-height phone capture, desktop, mobile, second page, extra phone pages), skill groups, social links, and contact details. Services, process, stats, hero copy and the rest stay in code.
- **Content store:** `src/content/store.js` (`getProjects()`, `getSkillGroups()`, `getSocials()`, `getSite()`, `refreshContent()`). Components read from it, never from `src/data/*` directly, for those four kinds of content. It starts from the browser cache (`alaa-portfolio-content-v2`) or the bundled `src/data/*.js`, then `src/content/remote.js` (plain `fetch`) refreshes from Supabase. The page re-renders only when the live content really differs (key order and null-vs-missing are ignored), and on the home page only after the preloader finishes. If Supabase is down or its tables are empty, the bundled content stays. Both entries (`src/main.js`, `src/project.js`) call `refreshContent()`.
- **Images:** uploads go to the public `project-images` bucket and are stored as full URLs inside `projects.screenshots` (jsonb). `getProjectImage()` passes a URL through and resolves a bundled file name as before; `getCardImage()` picks the 720px twin only for bundled files. Phone captures should be about 600px wide and full page height (like `scripts/screenshot-mobile.mjs`).
- **Project pages:** `/work/<id>/` pages are generated at build time from `src/data/projects.js`. A project added only in the dashboard has no such page, so `routes.js` links it to the generic `/work/?id=<id>` (`work/index.html`, `noindex`, rendered from the store). Vite's `define` (`__PROJECT_PAGES__`) tells `routes.js` which ids have a built page. To give a dashboard project its own indexable page, add it to `src/data/projects.js` too and rebuild. (No in-dashboard "Publish" button: triggering the workflow needs a GitHub token, which must not live in the browser.)
- **Database:** `supabase/schema.sql` (tables, row-level security, storage, owner as admin, one featured project), `seed.sql` (generated, `on conflict do nothing`), `setup.sql` (schema + seed), `migrations/2026-11-29-phone-first.sql`, and `migrations/2026-11-29-sync-content.sql` (overwrites the six bundled projects, removes `fakhmestaa`). `npm run build-seed` regenerates seed + setup; `npm run build-sync` also regenerates the sync migration. Public read, writes only for users in `public.admins`; only the publishable key is in the repo.
- **To add a project:** dashboard → Projects → New project, fill the fields, upload the phone capture, Save. It shows on the site on the next load.

## 5. Hero image: find it and crop it

> **Current hero image (2026-11-29):** a background-removed cutout of Alaa's own mirror photo **IMG_0620** (blue leaf-print shirt over a black tank, backpack, phone in hand, looking at the phone), chosen by the owner after rejecting a video-frame cutout and then IMG_1216. Cut out with `rembg` `isnet-general-use` without alpha matting, exported to `src/assets/images/portrait/alaa-480.webp`, `alaa-896.webp` (native width, do not upscale) + `alaa-480.png` fallback. Aspect ≈ 1 : 1.45; hero max 400px wide, preloader max 300px. No retouching of the face. Original cutout: `assets/portrait-cutout.png`. 24 sharp 4K face frames from his videos stay in `assets/face-frames/`. Any other file in the portrait folder is a leftover and is not imported.

- Search the project for the image: `find . -iname "hero.jpg" -not -path "*/node_modules/*"`. It lives in a folder named `assets`.
- **Never modify the original.** Write processed files to `src/assets/images/hero/`.
- **Crop to the upper half of the body only** (head, shoulders, chest, roughly down to the waist). Remove the legs and lower body.
- Use `sharp` in `scripts/crop-hero.mjs`:
  1. Read the metadata (width and height).
  2. Crop from the top. Start with `height * 0.55`, and adjust so the head is not cut and there is a little headroom.
  3. Export `hero-800.webp`, `hero-1200.webp`, and a `hero-1200.jpg` fallback.
- **Verify visually:** open the cropped output with your image-reading tool and look at it. If the face or top of the head is cut, or the crop includes legs, change the ratio and re-run. Repeat until it's a clean waist-up portrait.
- Style it in the page: rounded corners or an arch shape, a subtle accent glow behind it, and a soft gradient fade at the bottom so it blends into the dark background.
- Use `<picture>` with WebP and a JPG fallback, explicit `width`/`height`, `alt="Alaa Elmasry"`, and `fetchpriority="high"`.

---

## 6. Design system

### Direction: Black + the magenta of his videos (owner-requested, 2026-11-28)

Black ground, near-white ink, and ONE accent measured from the wall behind Alaa in his own videos (frames of KFAW7259 and CRO, hue ≈297°): wall `#B417B9`, falloff `#720079`, shadow `#48004A`. The owner asked for exactly this ("the main colour from the background of my videos" + "the website background black"). This replaces the white 2026-11-15 direction (white ground, violet `#6d28d9`), which was itself chosen after three earlier dark palettes were rejected — those were different colours; the owner now explicitly wants black. Simple and clean first; the one loud moment is the preloader → hero photo flight.

> The token block below is the **original** lime-on-black system and is kept for history only. The live values are in `src/styles/tokens.css`: `--bg #050406`, `--bg-card #110e15`, `--bg-elev #19141f`, `--ink #f6f2f8`, `--ink-2 #c4bacb`, `--ink-3 #958b9e`, `--accent #b417b9` (white text on it = 5.6:1), `--accent-light #e07ae4` for small accent text on the dark ground (plain `#b417b9` text is only ~3.6:1 on black, too low for small text), `--accent-deep #720079`, `--accent-shadow #48004a`, `--accent-gradient` light→wall→deep for numerals and the primary button. **Fonts:** display **Instrument Serif** (EN) / **Alexandria** (AR), body **Geist** (EN) / **IBM Plex Sans Arabic** (AR), mono **JetBrains Mono** only for browser bars and dev cards. The owner explicitly does not want Cairo for Arabic. Alexandria is wide, so Arabic headings run a size smaller than English (see the `html[lang='ar']` overrides). Radii are small (4–10px); chips, tags and everything inside the header are pills.
>
> **Header:** a floating glass pill, detached from the top and both sides, that narrows slightly on scroll and highlights the link of the section on screen (`utils/navScroll.js`). The mobile menu opens as a circle growing from the burger's corner, then its links rise in one by one.
>
> **Motion added 2026-11-15:** hero headline rises in word by word; project cards enter from alternating sides; screenshots settle from a slight zoom as they scroll into view (CSS scroll timelines, progressive enhancement); a pointer-following light on project and service cards (`utils/spotlight.js`); a thin page-progress bar. All of it is switched off under `prefers-reduced-motion`.

### Tokens (`src/styles/tokens.css`)

```css
:root {
  --bg: #0A0A0B;
  --bg-2: #111114;
  --bg-card: #16161A;
  --bg-elev: #1C1C22;
  --ink: #F5F5F7;
  --ink-2: #B8B8C0;
  --ink-3: #7A7A85;
  --line: rgba(255,255,255,0.08);
  --line-strong: rgba(255,255,255,0.16);
  --accent: #C6F432;          /* lime: numbers, primary CTA, highlights */
  --accent-ink: #0A0A0B;      /* text on accent */
  --accent-glow: rgba(198,244,50,0.18);
  --whatsapp: #25D366;
  --radius-lg: 24px; --radius: 16px; --radius-sm: 10px; --radius-pill: 999px;
  --font-display: "Space Grotesk", "IBM Plex Sans Arabic", sans-serif;
  --font-body: "Inter", "IBM Plex Sans Arabic", sans-serif;
  --font-ar: "IBM Plex Sans Arabic", sans-serif;
  --font-mono: "JetBrains Mono", monospace;
  --ease: cubic-bezier(.2,.8,.2,1);
  --container: 1200px;
}
```

- **Fonts:** load them from Google Fonts with `display=swap` and preconnect. When `html[lang="ar"]`, switch the display and body fonts to IBM Plex Sans Arabic.
- **Type scale:** use a fluid scale with `clamp()`. Hero h1 ≈ `clamp(2.6rem, 6vw, 5.2rem)` with tight letter-spacing in EN (no negative letter-spacing in AR).
- **Ideas taken from the reference** (amrmahmoud-shopify.github.io), adapted rather than copied:
  - near-black layered backgrounds
  - hairline borders
  - mono uppercase meta labels
  - browser-chrome mockups with ● ● ● dots and the domain
  - pill quick-chips
  - a pulsing availability dot
  - WhatsApp-first CTAs
  - a bilingual toggle

  Do **not** clone its chat interface. Our site is a scroll-based case-study portfolio.
- **Background texture:** a subtle grain/noise overlay plus 1–2 large blurred accent orbs drifting slowly.
- **Motion:**
  - fade-up reveals on scroll (IntersectionObserver, 500–700ms, stagger 80ms)
  - counter animation
  - card hover lift
  - the screenshot scroll-on-hover
  - the marquee

  Wrap all of it in a `prefers-reduced-motion` check.

---

## 7. Bilingual (EN / AR) & RTL

- All UI strings go in `src/i18n/en.js` and `src/i18n/ar.js`. Project copy goes in `src/data/projects.js` (with `en`/`ar` per field). **No hard-coded text inside components.**
- The toggle sets `<html lang="ar" dir="rtl">` or `<html lang="en" dir="ltr">`, re-renders the text, and saves the choice in `localStorage` (wrapped in try/catch).
- Default language: `navigator.language` starting with `ar` → Arabic. Otherwise use English.
- **Use CSS logical properties everywhere** (`margin-inline-start`, `padding-inline`, `inset-inline-end`, `text-align: start`) so RTL works without a separate stylesheet. Directional icons (arrows) flip in RTL.
- Numbers: keep Western digits (5x, 30+, 83%) in both languages for impact and consistency.

---

## 8. Tech stack & code organization

**Stack:** Vite + Vanilla JS (ES modules) + plain CSS. No frameworks. Allowed dev deps: `vite`, `sharp`, `playwright` (screenshots only).

### ⚠️ Code organization rules (strict)

- **Never put everything in one file.** One component per file and one concern per file.
- JS files stay under ~150 lines. If one grows beyond that, split it.
- Data (projects, stats, services, socials) is separated from markup.
- CSS is split by layer and by component. No giant `style.css`. No inline styles in JS except dynamic values set through CSS custom properties.
- Components are functions that return an HTML string or element and receive data plus the current language.

### Folder structure

```
/
├── CLAUDE.md
├── .claude/
│   ├── settings.json            # permissions (provided, don't edit)
│   └── agents/                  # subagent definitions (provided, don't edit)
├── DECISIONS.md                 # log of autonomous decisions
├── README.md
├── index.html                   # shell + meta/SEO only; content is rendered by components
├── package.json
├── vite.config.js               # set `base` correctly for GitHub Pages
├── .gitignore
├── .github/workflows/deploy.yml # GitHub Pages deploy via Actions
├── assets/hero.jpg              # ORIGINAL (do not modify)
├── assets/portrait-cutout.png   # full-size cutout of IMG_0620 (hero + preloader source)
├── assets/face-frames/          # 24 sharp 4K frames of his face from his videos (raw material)
├── work/<id>/index.html         # GENERATED project pages, one per project (do not edit by hand)
├── scripts/
│   ├── crop-hero.mjs
│   ├── screenshot-projects.mjs  # `node scripts/screenshot-projects.mjs ninja naila` = only those
│   ├── screenshot-mobile.mjs    # full-height mobile captures for the phone mockups
│   ├── make-card-images.mjs     # 720px twins of the desktop screenshots (project pages, next-project card)
│   ├── gen-project-pages.mjs    # work/<id>/index.html + public/sitemap.xml (runs on prebuild)
│   └── screenshot-themes.mjs    # captures Shopify Theme Store demo screenshots for Services
├── public/
│   ├── favicon.svg
│   ├── og/                      # 1200×630 link previews: home.jpg + <project-id>.jpg (npm run og)
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── main.js                  # home entry: i18n → render → preloader → cursor light
    ├── app.js                   # composes the home sections in order
    ├── project.js               # project-page entry (work/<id>/)
    ├── data/
    │   ├── site.js              # name, title, logoText ("Elmasry."), contact, WhatsApp messages
    │   ├── projects.js
    │   ├── stats.js
    │   ├── services.js
    │   ├── process.js
    │   ├── experience.js        # Weja + journey timeline + education
    │   ├── skills.js
    │   ├── devProjects.js
    │   └── socials.js
    ├── i18n/
    │   ├── index.js             # getLang, setLang, t()
    │   ├── en.js
    │   └── ar.js
    ├── components/
    │   ├── Navbar.js
    │   ├── Hero.js
    │   ├── StatsStrip.js
    │   ├── BrandsMarquee.js
    │   ├── Work.js
    │   ├── ProjectCard.js
    │   ├── FeaturedProject.js
    │   ├── ProjectMetric.js     # result number, count-up hook
    │   ├── ProjectCta.js        # "want results like this?" WhatsApp CTA
    │   ├── CaseStudy.js         # the project page
    │   ├── PhoneFrame.js        # phone mockup: auto-scroll, build-up, view-transition name
    │   ├── BrowserFrame.js      # desktop screenshot frame (project pages)
    │   ├── Preloader.js
    │   ├── Services.js          # carousel + the process strip
    │   ├── IntroVideo.js
    │   ├── MobileCta.js         # phone WhatsApp bar
    │   ├── Engineering.js       # composes the pieces below
    │   ├── ExperienceCard.js
    │   ├── SkillsGroups.js
    │   ├── DevProjectCard.js
    │   ├── Timeline.js
    │   ├── About.js
    │   ├── Contact.js
    │   ├── Footer.js
    │   ├── WhatsAppFab.js
    │   └── CarouselNav.js       # shared prev/next button markup for every carousel
    ├── utils/
    │   ├── dom.js
    │   ├── reveal.js            # IntersectionObserver reveals
    │   ├── counter.js
    │   ├── carousel.js          # shared scroll-snap prev/next wiring, RTL-aware
    │   ├── images.js            # import.meta.glob loaders for project + theme screenshots
    │   ├── whatsapp.js          # builds wa.me links per language (+ project name)
    │   ├── routes.js            # homeUrl / projectUrl
    │   ├── preloaded.js         # onPreloaded(), reducedMotion()
    │   ├── phonePlay.js         # lazy-load phone screenshots + auto-scroll only on screen
    │   ├── metricCount.js  buildReveal.js  scrollFx.js  cursorLight.js  langSwap.js  navScroll.js  spotlight.js
    │   └── icons.js             # inline SVG icons (socials, arrows, WhatsApp, play)
    ├── styles/
    │   ├── main.css             # @imports only
    │   ├── tokens.css
    │   ├── reset.css
    │   ├── base.css             # typography, body, grain, links
    │   ├── layout.css           # container, section spacing, grids
    │   ├── utilities.css
    │   ├── animations.css
    │   └── components/
    │       ├── navbar.css  hero.css  stats.css  marquee.css  carousel.css
    │       ├── work.css  project-card.css  phone.css  browser-frame.css  case-study.css  project-cta.css
    │       ├── preloader.css  build-reveal.css  view-transitions.css  cursor-light.css  intro-video.css  mobile-cta.css
    │       ├── services.css  process.css  engineering.css  dev-project-card.css
    │       ├── timeline.css  about.css  contact.css
    │       └── footer.css  buttons.css  chips.css  whatsapp-fab.css
    └── assets/
        └── images/
            ├── portrait/        # hero + preloader cutout (alaa-480/896.webp, alaa-480.png)
            ├── about/           # IMG_1216 crops for About
            ├── hero/            # old mirror-selfie crops (no longer used)
            ├── projects/        # screenshots (desktop + mobile per brand, + -720 card twins)
            └── themes/          # Shopify Theme Store demo screenshots (Services cards)
        └── video/               # intro.mp4 + intro-poster.jpg (About)
```

**Shared carousel pattern:** every carousel on the site (Stats, Services, Engineering's proof/Skills/Dev-Projects, About's Timeline/meta, Contact) is built from the same three pieces — `utils/carousel.js`'s `initCarousel(trackId)`, `components/CarouselNav.js`'s prev/next button markup, and `styles/components/carousel.css`'s `.carousel-track` / `.carousel-nav` / `.carousel-head` classes. When adding a new carousel, reuse these rather than writing another bespoke implementation. A CSS Grid or Flex container whose single/first track is a bare `1fr` (not `minmax(0, 1fr)`) will let a carousel's wide content force the whole page to overflow horizontally — this bit twice during development (see `DECISIONS.md`); always use `minmax(0, ...)` for any track that contains a `.carousel-track`.

---

## 9. Workflow phases

Commit after each phase with a clear message.

### Phase 0: Setup (Chief)

- `git init` (if needed), `npm create vite@latest` (vanilla) or scaffold manually to match the structure above, then `npm i -D sharp playwright`.
- Create `DECISIONS.md`.

### Phase 1: Assets (→ `asset-worker`, in parallel with Phase 2)

- Hero crop (section 5). Verify it visually.
- `scripts/screenshot-projects.mjs`: use Playwright (Chromium) to capture every project URL:
  - **desktop** at 1440×900, full page, capped to ~3000px tall (for the scroll-on-hover effect)
  - **mobile** at 390×844, viewport only
- Wait for network idle plus ~2s, and try to dismiss popups or cookie banners. Save as WebP (quality ~80) through `sharp`.
- If a site fails to load or is blocked, retry once. If it still fails, fall back to a styled placeholder mockup (brand name + category on a gradient) and log it in `DECISIONS.md`.
- Look at every screenshot yourself. If one shows a popup covering the page, redo it.

### Phase 2: Scaffold & design system (Chief)

- Load `frontend-design` and `ui-design`.
- Build tokens, reset, base, layout, and the i18n system.

### Phase 3: Components (Chief builds the signature pieces, then `component-builder` builds the simple sections in 1–2 batched calls)

- Build every section in order, with the projects section and project pages first-class.
- Load `ui-design` for card and mockup details.

### Phase 4: Copy (→ `copy-writer`, Chief reviews the hero and project copy)

- Load `copywriting` + `personal-brand-video` (voice only).
- Polish all EN and AR strings. Keep the facts from sections 2–3 unchanged. The AR copy must read as natural Egyptian, not a translation.

### Phase 5: QA (→ `qa-auditor` reports, Chief fixes or delegates the fixes, then one re-audit)

Load `web-design-guidelines` and audit + fix:
- Responsive at 360, 390, 768, 1024, 1440. No horizontal scroll.
- Both languages: RTL layout mirrored correctly and nothing overflowing.
- Accessibility:
  - semantic landmarks and a single h1
  - alt text
  - visible focus states
  - keyboard-operable menu
  - contrast AA
  - `aria-label` on icon links
- Performance:
  - WebP images
  - lazy-load below the fold
  - explicit image sizes
  - fonts with swap
  - no unused JS
  - target Lighthouse ≥ 90 on all four categories
- SEO:
  - title "Alaa Elmasry — Shopify Developer & CRO Specialist"
  - meta description
  - Open Graph + Twitter card with `og/home.jpg` (project pages: `og/<id>.jpg`; regenerate with `npm run og`)
  - JSON-LD `Person` (name "Alaa Elmasry", alternateName "علاء المصري", jobTitle, sameAs socials incl. GitHub, email, alumniOf Benha University)
  - canonical
- `npm run build` must succeed with zero errors. Run `npx vite preview` and take Playwright screenshots of the full page in EN and AR (desktop + mobile), then review them yourself and fix anything off.

### Phase 6: Push & deploy (→ `deployer`)

1. `gh auth status`. If not logged in, stop here and tell the owner to run `gh auth login`.
2. `USER=$(gh api user -q .login)`. The expected account is `3laaElmasry`, so the site would be `https://3laaelmasry.github.io`.
3. Repo: if `$USER.github.io` doesn't exist, create it as a public user-site repo (`vite base: '/'`). If it already exists and is used for something else, create `portfolio` instead (`base: '/portfolio/'`). Record the choice in `DECISIONS.md`.
4. Add `.github/workflows/deploy.yml` using the official actions (`actions/checkout`, `actions/setup-node` with Node 20, `npm ci`, `npm run build`, `actions/configure-pages`, `actions/upload-pages-artifact` with `dist`, `actions/deploy-pages`). Trigger on push to `main`.
5. `gh repo create … --public --source=. --remote=origin --push` (or `git push -u origin main`).
6. Enable Pages with Actions as the source: `gh api -X POST repos/$USER/<repo>/pages -f build_type=workflow` (ignore the error if it's already enabled).
7. Watch the run: `gh run watch`. If it fails, read the logs, fix, and push again.
8. Verify that the live URL loads.

### Phase 7: Final report (Chief)

Reply with:
- the live URL
- the repo URL
- what was built
- anything that fell back to placeholders
- a short list of next-step suggestions

---

## 10. Hard rules (checklist)

- [ ] No invented metrics, testimonials, client quotes, or logos.
- [ ] No mention of Al Rajhi **Bank**.
- [ ] The name is always "Alaa Elmasry" / "علاء المصري" (never "Alaa Saeed").
- [ ] Dev projects and engineering content stay visually secondary to the Shopify projects.
- [ ] No skill percentage bars or proficiency meters.
- [ ] No testimonials section (owner's decision).
- [ ] The original `assets/hero.jpg` is untouched. The hero shows the upper body only.
- [ ] Code is split into files and folders as in section 8. No monolithic files.
- [ ] Every string is available in both EN and AR. RTL is correct.
- [ ] Every WhatsApp link has the prefilled message.
- [ ] Every project links to its live site.
- [ ] Preloader and hero use the same portrait file and the same bottom mask.
- [ ] Every project in `projects.js` has a page (`npm run pages` / any build regenerates them).
- [ ] Every animation is off under `prefers-reduced-motion`.
- [ ] `prefers-reduced-motion` is respected.
- [ ] The build passes, the site is deployed, and the live URL is verified.
