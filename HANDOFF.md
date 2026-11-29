# HANDOFF — work for Claude Code (local, in D:\Portfolio)

Written 2026-11-29 by the cloud Claude session. That session wrote every source change into this folder,
but it could not run commands on this PC, delete files, or push. This is everything that is left.
Read `CLAUDE.md` first (it is up to date), then do these steps in order. Do not change the design,
the copy, or any number while doing this.

## 1. Delete files that are no longer used

None of these are imported anywhere any more:

```
src/components/ProjectModal.js
src/components/Process.js
src/styles/components/modal.css
src/assets/images/projects/fakhmestaa-desktop.webp
src/assets/images/projects/fakhmestaa-mobile.webp
src/assets/images/projects/fakhmestaa-desktop-720.webp   (if it exists)
src/assets/images/portrait/alaa-674.webp                 (if it exists)
src/assets/images/portrait/alaa-800.webp                 (if it exists)
src/assets/images/portrait/alaa-800.png                  (if it exists)
src/assets/images/portrait/alaa-1100.webp                (if it exists)
src/assets/images/hero/                                   (old mirror-selfie crops, not imported)
src/assets/images/projects/*-mobile.webp                  ONLY if nothing references them any more
                                                          (grep first; they are a fallback in the data)
work/fakhmestaa/                                          (the build also removes it)
dist/                                                     (old build output, regenerated)
```

Before deleting, prove each one is unused: `grep -rn "<file name without extension>" src index.html work scripts`
must return nothing except the file itself. If anything still imports one of them, stop and report it
instead of deleting.

**Never delete:** `assets/hero.JPG` (original photo, hard rule), `assets/portrait-cutout.png`,
`assets/face-frames/` (raw photos, git-ignored, kept on disk), anything under `.claude/`.

## 2. Build and check

```
npm ci
npm run build
```

- `prebuild` runs `scripts/gen-project-pages.mjs` → `work/<id>/index.html` for the 6 projects
  (almosaad, alrajhi, ninja, bahary, rull, naila) + `public/sitemap.xml`. Zero errors required.
- `npx vite preview` and check: `/` (preloader 1.5s, photo flies into the hero, cards build themselves,
  6 brands in the marquee, no Fakhmestaa anywhere), `/work/bahary/` and `/work/ninja/` (open, language
  toggle works), no console errors. Optional: Lighthouse mobile should stay around 95+ on `/`.

## 3. Commit and push

```
git add -A
git status   # no node_modules, dist or assets/face-frames staged
git commit -m "Black/magenta redesign, preloader, project pages, animations, Ninja + Bahary, remove Fakhmestaa"
git push origin main
```

Watch the deploy: `gh run watch` (`.github/workflows/deploy.yml`: Node 20, `npm ci` → `npm run build` →
GitHub Pages). If it fails: `gh run view --log-failed`, fix the config, push again (never force-push).

## 4. Verify live and close out

- https://3laaelmasry.github.io/ shows the black site with the preloader.
- Every https://3laaelmasry.github.io/work/<id>/ loads directly (6 ids above).
- Add one line to `DECISIONS.md` with the date and commit hash; remove the "Not pushed yet" note at the
  top of `CLAUDE.md`; delete this `HANDOFF.md` in a follow-up commit and push.

## 5. Still open for the owner (do not guess)

- **Bahary** has no number yet. If the owner gives one (sales, orders, delivery time…), add `metric`,
  `challenge` and `result` to its entry in `src/data/projects.js` (see Ninja for the shape) and rebuild.
