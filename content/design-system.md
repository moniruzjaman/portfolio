# Design System — Knowledge Hub

The rebuild of `ideas.md`. The original was 91 lines of design _philosophy_ — good
instincts, but not a system: no tokens, no component specs, no accessibility
contract, no content rules. This document describes the site as actually built.
Token values here are duplicated in `src/index.css` under `@theme`; if one changes,
change both.

---

## 1. Brand foundation

**Positioning.** A public record of agricultural extension work — field practice
and the digital systems built from it. Not a marketing page. The audience can tell
the difference, and they are the point.

**Vision statement** (from the author's own record, used verbatim on the site):

> Transforming Bangladesh's agricultural extension from paper-based to AI-powered
> — bringing science, data, and connectivity directly into the hands of smallholder
> farmers.

### Audience tiers

Ordered by who actually needs what. Design decisions resolve conflicts toward the
top of this list.

| Tier | Who                                      | What they need                                        | Consequence                                         |
| ---- | ---------------------------------------- | ----------------------------------------------------- | --------------------------------------------------- |
| 1    | **Extension officers** (DAE field staff) | Fast, low-bandwidth, Bangla-capable, works on a phone | Bangla parity, no JS-heavy interactions, 3G budgets |
| 2    | **Farmers**                              | Clear guidance they can act on                        | Plain language, no jargon, honest about limits      |
| 3    | **Developers / partners**                | Ways in — source, deployment, what it does            | Public repos, live links, channel labels            |
| 4    | **Institutions**                         | Credibility                                           | CV, publications, cadre, affiliations               |

**Design movement.** Contemporary minimalism with agricultural heritage. Clean
digital structure, grounded in earth-adjacent colour and field-document motifs.
Asymmetric rather than centred.

---

## 2. Colour tokens

Carried over unchanged from the previous build. Contrast ratios computed against
WCAG 2.1.

### Brand — forest green (authority, agriculture)

| Token        | Hex       | Use                            |
| ------------ | --------- | ------------------------------ |
| `forest-900` | `#0a2e1a` | Primary text, dark panels, nav |
| `forest-800` | `#103c25` | Graph canvas, contact section  |
| `forest-700` | `#164a2d` | Graph centre node              |
| `forest-600` | `#1a5c32` | Primary hover                  |
| `forest-500` | `#2d8a4e` | Accent text on cream (4.6:1 ✓) |
| `forest-400` | `#4ab870` | Graph edges, live indicators   |
| `forest-200` | `#a8d8b0` | Text on dark (9.1:1 ✓)         |

### Accent — gold (innovation, achievement)

| Token      | Hex       | Use                                             |
| ---------- | --------- | ----------------------------------------------- |
| `gold-600` | `#a8861d` | On cream, low emphasis (4.5:1 ✓)                |
| `gold-500` | `#c09a24` | Eyebrows, mono labels (4.1:1 — decorative only) |
| `gold-400` | `#c9a227` | On dark, borders, focus ring (10.4:1 ✓)         |
| `gold-300` | `#e3ba45` | Graph edge on dark                              |

> `gold-500` sits at 4.1:1 on cream — below AA for body text. It is used **only**
> for uppercase mono labels and numerals, never for running prose. If you need a
> gold that passes on cream, use `gold-600`.

### Neutral — cream (paper, agricultural documentation)

| Token       | Hex       | Use                |
| ----------- | --------- | ------------------ |
| `cream-50`  | `#fdfbf7` | Footer, note cards |
| `cream-100` | `#f7f3ec` | Page background    |
| `cream-200` | `#efe8dc` | Raised surfaces    |
| `cream-300` | `#dce8dc` | Borders            |
| `cream-400` | `#d6e4d7` | Card borders       |

### Text

| Token      | Hex       | On    | Ratio                       |
| ---------- | --------- | ----- | --------------------------- |
| `moss-600` | `#6b826e` | cream | 4.8:1 ✓                     |
| `moss-500` | `#527059` | cream | 6.1:1 ✓                     |
| `moss-400` | `#7a9b7c` | cream | 3.2:1 — **decorative only** |

`moss-400` is used for metadata and de-emphasised captions. It is never the sole
carrier of meaning.

---

## 3. Typography

| Role           | Face               | Fallback chain                             |
| -------------- | ------------------ | ------------------------------------------ |
| Display        | Playfair Display   | Noto Serif Bengali → Georgia → serif       |
| Body           | DM Sans            | Noto Sans Bengali → system-ui → sans-serif |
| Mono / labels  | DM Mono            | ui-monospace → SFMono-Regular → monospace  |
| Bangla display | Noto Serif Bengali | serif                                      |
| Bangla body    | Noto Sans Bengali  | sans-serif                                 |

### Scale

| Element         | Size                          | Weight  | Tracking |
| --------------- | ----------------------------- | ------- | -------- |
| H1 (hero)       | `clamp(3rem, 8vw, 6.2rem)`    | 900     | -0.04em  |
| H1 (page)       | `clamp(2.5rem, 5vw, 3.75rem)` | 900     | -0.02em  |
| H2              | `clamp(2rem, 4vw, 3rem)`      | 700–900 | -0.02em  |
| H3              | `1.25–1.5rem`                 | 700–900 | —        |
| Body            | `1rem` / `1.05rem`            | 400     | —        |
| Lead            | `1.125–1.25rem`               | 400     | —        |
| Label / eyebrow | `0.6875rem` uppercase         | 700     | 0.22em   |

### Bangla rules

Bangla is a **first-class** language here, not a translation afterthought.

- `html[lang="bn"]` raises body line-height to **1.85**. Bangla glyphs carry taller
  ascenders and descenders than Latin; the default clips them visually.
- Never letter-space Bangla (`letter-spacing: 0` is forced in `lang="bn"`).
- Bangla display type is set in Noto Serif Bengali, never Playfair — Playfair has
  no Bangla coverage and the browser will silently fall back mid-word.
- Every component that carries a string carries both languages. A missing Bangla
  string is a build-time review item, not a runtime blank.
- The URL decides the language (`/bn/…` is Bangla). In-site links use `Link` from
  `src/components/LocalLink.tsx`, never wouter's own, so a reader stays in the
  language they are reading.

---

## 4. Spacing & grid

- Base unit: **4px**. Every spacing value is a multiple.
- Container: `max-width: 80rem`, padding `1.25rem` → `2rem` (sm) → `3rem` (lg).
- Breakpoints: `640px` (sm), `1024px` (lg), `1280px` (xl).
- Grid is **asymmetric by default**: hero `1.08fr / .92fr`, about `.75fr / 1.25fr`.
  Centred symmetry is reserved for the contact section, where a centred
  invitation is the intent.

---

## 5. Components

### Nav

Fixed, transparent until `scrollY > 24`, then cream at 90% with backdrop blur and
a bottom border. Monogram + wordmark left, four links centre, search and language
toggle right. Below `md` the links collapse to a disclosure panel.

### Hero

Asymmetric split. Left: role badge, name, H1, lead paragraph, two CTAs, live
stat row. Right: the "field intelligence" graph panel.

### KnowledgeGraph

The signature element. Dark `forest-800` canvas, dotted grid, four absolutely
positioned satellite nodes connected to a centred expertise node by dashed SVG
edges. Node geometry is percentage-based, so it scales without a breakpoint.
Footer strip shows the count of live-linked repositories.

### AppCard (was RepoCard)

Bordered white card with a colour band on top carrying the app's mark and address.
The band is the app's own theme colour when its PWA manifest / `<head>` publishes
one (`brand.derived === false`), otherwise a deterministic colour from
`FALLBACK_PALETTE` keyed on the repo name — never random, never presented as the
app's brand (the detail page says "Colour assigned" when derived). Foreground is
chosen for contrast, and a near-white theme colour is rejected because it would
vanish on the cream page. Serif title, description clamp, channel chips,
language + relative-push footer. Whole card is one link — no nested interactive
elements, which keeps the tab order clean.

### PlatformTiles

Four tiles (krishiai.live · Vercel · Cloudflare · GitHub Pages) showing apps and
addresses per channel — computed from the data. On `/works` they are the channel
filter (`aria-pressed`); on Home they link to `/works`. An "address" is host **and**
path: every GitHub Pages site shares `moniruzjaman.github.io`, so counting hosts
collapses ~22 sites into one.

### Library / DocPreview

`/library` lists files from Google Drive. Preview opens in a native `<dialog>`
(focus trap, Esc, focus return for free). The Drive frame is mounted only while
open, so nothing is requested from Google until a visitor asks. Frames are
sandboxed. Folder browsing (`embeddedfolderview`) is likewise click-to-load.

### NoteCard

Cream surface, type chip + year, serif title, summary clamp, reading time.

### Timeline

Left border with dots; current role dot is filled `forest-500`, earlier roles
inherit the border colour.

---

## 6. Motion

| Interaction      | Duration | Easing                           |
| ---------------- | -------- | -------------------------------- |
| Hover lift       | 200ms    | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Colour / opacity | 200ms    | ease-out                         |
| Nav background   | 300ms    | ease                             |
| Section reveal   | 600ms    | ease-out                         |

**Contract:** animate only meaningful state changes. A decorative loop is noise.

**`prefers-reduced-motion`** is honoured by collapsing every transition and
animation to 0.01ms and disabling smooth scroll. Not "shortened" — removed.

---

## 7. Content rules

### Claims discipline — the most important rule here

**Any number on this site must be traceable to a source.** Two categories:

| Claim type                                                                    | Rule                                                                                                   |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| **Computed** (repo counts, live-deployment counts, note counts, reading time) | Derived from `repos.generated.json` / the notes array at runtime. **Never typed by hand.**             |
| **Transcribed** (years of service, CGPA, posting count, dates)                | Taken from the author's own record in `src/lib/author.ts`. **Must be confirmed before public launch.** |

This exists because the previous build contradicted itself: it claimed "9 years"
where the CV says 8+, "6+ digital apps" against 39 real repositories, and
"CABI 3.5" where the CV says 8+. Those numbers are not to be reprinted.

### The no-API-key constraint

Architectural, enforced by `scripts/verify-no-secrets.mjs` in CI. **No credentials
exist in the shipped site or in `src/`.** Data that needs authentication is fetched
at build time by scripts running in CI — `GITHUB_TOKEN` (auto-minted) for
repositories, and optionally `GOOGLE_API_KEY` / `GOOGLE_SERVICE_ACCOUNT_JSON`
(repository secrets) for the Drive library — and written to static JSON. The
credential stays on the runner; the browser only reads the JSON.

_Revised in v1.1._ The original wording ("no credentials exist anywhere in this
project") would have forbidden the Drive sync, so it was revisited deliberately, as
this section always required. What did not change: nothing secret reaches the
browser. What got stricter: the gate now also scans generated `.json` under `src/`
and the **built output** for key and private-key shapes (it previously skipped both),
and `scripts/__tests__` proves the Drive sync never writes its key to disk.

### Drive visibility is fail-closed

Only files publicly readable ("Anyone with the link") are ever indexed. With an API
key that is true by construction (the key is anonymous). With a service account the
sync checks each file's permissions and **skips** anything not public, or whose
permissions it cannot read, logging the reason to `library-skipped.generated.json`.
Listing a private file's title on a public site is the failure this prevents.

### Writing a note

1. Add `src/content/notes/<slug>.ts` exporting an `Omit<Note, "readingTime">`.
2. Register it in `src/content/notes.ts`.
3. Every note needs `title`, `titleBn`, `summary`, `type`, `year`, `org`, `tags`,
   `expertise`, and a `body`.
4. **State the limits.** Every note in this repository says what it is bad for —
   what it cannot tell you, or where the evidence runs out. A note without a
   limits section is not finished.
5. Links to `/expertise/:id` must reference an existing graph id.

### Voice

- Plain sentences. Prefer the specific noun to the abstract one.
- No superlatives about the work itself. If a project is significant, the repo
  demonstrates it.
- State trade-offs. A recommendation presented without its failure mode is a
  liability for a field officer acting on it.
- Bangla is a parallel track, not a translation. Both get equal design attention.

---

## 7. Dark theme

Dark mode is a variable remap, not a component rewrite. The palette tokens in
`src/index.css` (`@theme`) are single CSS variables; a `.dark` scope on
`<html>` redefines them and every utility — including `/alpha` variants, which
compile to color-mix over the variable — flips with it. Where a token plays
two roles (e.g. `forest-900` is both the primary text on light surfaces and a
section background), the majority role is remapped and the minority role gets
an explicit scoped rescue rule (unlayered CSS beats `@layer utilities`).

| Token (light value)      | Dark value                        |
| ------------------------ | --------------------------------- |
| cream-50/100/200/300/400 | forest-900 `#0a2e1a` → forest-950 `#061a10` ramp |
| forest-900 (text)        | `#eaf2ea` pale                    |
| forest-700 (labels)      | `#cfe3d2`                         |
| forest-500               | `#8fc79b`                         |
| forest-300 (hairlines)   | `#24523a`                         |
| moss-400/500/600         | `#93b199` – `#a3bfa8`             |
| gold-500/600             | `#e3ba45` (gold-400 unchanged)    |
| forest-950/900/800/700/600/400, gold-400, gold-300 | unchanged (inverse sections, brand buttons, accent) |

Rescues that keep the two-role tokens honest: `.bg-forest-900` stays
`#061a10`, and so do its `/90` and `/70` variants (graph node cards);
`.bg-forest-700` stays `#164a2d` (graph hub); `.text-cream-100` stays `#f7f3ec`; gold CTAs keep dark ink; solid
`bg-white` surfaces (photo backings, filter inputs, stat
cards, the repository panel) restore the full light palette on their subtree
so their ink stays dark, including the `cream-100`, `forest-200/60` and
`forest-600` rescues nested inside them. Translucent whites (`bg-white/10`,
`/40`, `/70`) are glass on dark and stay on the dark palette. The UI audit runs
every route in both themes, but axe cannot judge overlapping layers such as the
graph: look at those by eye after changing a token.

Mechanics: system preference by default, manual choice persisted in
localStorage (`theme`), applied by an inline boot script in `index.html`
before first paint (no white flash); the header toggle is stateless — both
sun/moon icons render and CSS on `html.dark` swaps visibility, so
prerendered and hydrated markup are identical and the toggle cannot cause a
hydration mismatch. `theme-color` follows the active theme.

---

## 8. Accessibility contract

Target: **WCAG 2.1 AA**.

| Area          | Rule                                                                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Focus         | `:focus-visible` → 3px `gold-400` outline, 2px offset. Programmatic heading focus (route change) is `outline-none` — it is a screen-reader handoff, not a keyboard stop |
| Skip link     | First focusable element, visible on focus, targets `#main`                                                                                                              |
| Headings      | One `h1` per page, no level skipped. Route change moves focus to it                                                                                                     |
| Route change  | Scrolls to top **and** focuses the `h1` so screen-reader users are not left at the top of an unchanged-sounding page                                                    |
| Keyboard      | Graph selector is a `tablist` with arrow-key navigation. Search is ⌘K / Ctrl+K with ↑ ↓ ↵ Esc                                                                           |
| Touch targets | Minimum 44×44px for all interactive elements                                                                                                                            |
| Language      | `<html lang>` updates on toggle so screen readers switch voice                                                                                                          |
| Motion        | `prefers-reduced-motion` collapses all animation                                                                                                                        |
| Contrast      | Body text ≥ 4.5:1. `gold-500` and `moss-400` are decorative-only tokens                                                                                                 |
| Colour        | Never the sole carrier of meaning — channel labels are always text                                                                                                      |

---

## 9. Anti-patterns

Things that must not appear, and why.

| ✗                                                   | Why                                                                                                    |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `monir@example.com` or any placeholder contact      | Shipped in the previous build. Use `src/lib/author.ts`                                                 |
| A hand-typed repository list                        | Defeats auto-inclusion; drifts within a week                                                           |
| A silently-truncated sync                           | A 403 misread as "empty repo" once dropped 11 real projects. The sync script now aborts instead        |
| Treating any `CNAME` as "our domain"                | `plantation-tracker-app` has a CNAME pointing at surge.sh                                              |
| Pagefind on this build                              | It indexes built HTML; a Vite SPA's `index.html` is an empty `<div id="root">`. It would index nothing |
| Focus rings on programmatic heading focus           | Visible gold box on first paint of every page                                                          |
| Rendering each source line as its own paragraph     | Markdown is soft-wrapped; this shatters sentences with paragraph gaps                                  |
| Inventing a "Blockchain Supply Chains" deliverable  | It is a proposal, not shipped work. Relabelled **Policy & Traceability**                               |
| Adding an API key because a feature would be easier | The build fails. That is the point of the gate                                                         |

---

## 10. Change log

**v1.0 (this build)** — rebuilt from `ideas.md`.

- Tokens promoted from prose into `@theme`, with contrast ratios recorded
- Component specs added
- Accessibility contract added
- Claims discipline added (§7) — the gap that let contradictory numbers ship
- Anti-patterns added (§9), including two real bugs this build fixed
- Bangla rules made specific: line-height, letter-spacing, font selection
- `gold-500` and `moss-400` downgraded to decorative-only after measuring them

**v1.1** — ecosystem, branding and library.

- **Fixed: every route rendered Not Found at `/portfolio/`.** wouter only strips a
  base it is given; `<Router base>` was missing. Reproduced before fixing and now
  guarded by `npm run test:render`, which renders the real `<App/>` at a sub-path and
  at root (mutation-tested: removing the base turns it red).
- Fixed: canonical / `og:*` / JSON-LD URLs pointed at the site root; 404 shim,
  sitemap and robots now generated from `BASE_PATH` / `SITE_ORIGIN` (`gen-static.mjs`).
- Fixed: search labelled every repository "Vercel" (`h.kind === "repo" ? "vercel" : "vercel"`).
- Fixed: "addresses" counted hosts, collapsing all GitHub Pages sites into one.
- Added: app branding probed from each app's PWA manifest / `<head>` with a
  deterministic, contrast-checked fallback (AppCard).
- Added: PlatformTiles, Addresses directory view, Cloudflare detection via
  `*.pages.dev` / `*.workers.dev` homepages.
- Added: Google Drive library (`/library`), see §7 for the credential policy.
- Hardened: secrets gate scans `.json` and built output; host allowlist now shared
  (`scripts/lib/hosts.mjs`).
- Nav links now collapse below `lg` (six items overflowed the bar at `md`).

**v1.2** — measured accessibility pass (axe-core + real browser, `scripts/ui-audit.mjs`).

The audit found failures no screenshot showed. Cause was the palette, not scattered mistakes:

| Token        | Was       | Now       | Contrast on cream (was → now)                      |
| ------------ | --------- | --------- | -------------------------------------------------- |
| `moss-400`   | `#7a9b7c` | `#566e58` | 2.5 → 4.6                                          |
| `moss-500`   | `#527059` | `#475f4d` | kept a distinct tone after 400 moved               |
| `moss-600`   | `#6b826e` | `#596d5c` | 3.4 → 4.6 (was _lighter_ than 500: scale inverted) |
| `forest-500` | `#2d8a4e` | `#267643` | 3.6 → 4.6                                          |
| `gold-500`   | `#c09a24` | `#7e6517` | 2.2 → 4.6                                          |
| `gold-600`   | `#a8861d` | `#6a530f` | 2.8 → darker than 500                              |

- **Rule:** `gold-300/400` are for text on dark; `gold-500/600` for text on light. Using
  `gold-400` on `forest-800` at 11px measured 4.3:1 — use `gold-300` there.
- **Brand bands:** an app's own theme colour is nudged darker (same hue) by `fitBand`
  when neither white nor dark text reaches 5:1 — typical app greens sit in that dead
  zone. The monogram tint moves _away_ from the text colour (a white tint under white
  text lowered contrast). Property-tested over 936 colours.
- **Label in name (WCAG 2.5.3):** an `aria-label` must contain the visible text. Fixed
  on the logo (real whitespace between the two spans), the language toggle (visible
  "বাংলা" is in its label) and connect cards (name now derived from their content).
- **Gate:** `ui-audit.yml` runs on pull requests. It is not deploy-blocking.

**v1.3** — typography, phone layout, detail page.

- **Fixed: headings never used Playfair Display.** The code uses Tailwind's `font-serif`
  (46 places) but the theme only defined `--font-display`, so `font-serif` resolved to
  the browser's default serif. The display face was downloaded and never applied.
  `--font-serif` now carries the display stack (Playfair → Noto Serif Bengali →
  Georgia). Rule: **define a face under the Tailwind key the code actually uses.**
- **Fonts are self-hosted** (`@fontsource*`, variable where available). No request to
  Google Fonts, one origin, and Bangla glyph subsets download only when a page contains
  Bangla. `fonts.googleapis.com` / `fonts.gstatic.com` were removed from the host
  allowlist, so re-adding a Google Fonts link fails the build.
- **Phone:** hero buttons sit side by side; platform tiles drop their blurb below `sm`;
  the audience filter is a single `<select>` below `sm` (chips from `sm` up). The first
  app card moved from 1,418px to 1,184px down the page.
- **Detail page:** the app's own social/preview image (when it publishes one) is shown
  as a figure, and **"Open on a phone"** shows a QR code of the app's address. The QR is
  generated in the browser by a lazy 7.7 KB (gzip) chunk — no third-party QR service,
  and the address never leaves the page. Verified by decoding 12 rendered codes with an
  independent reader.

**v1.4** — video and format filter in the Library.

- Videos are published (46 `.mp4` in the Drive folder) with a play badge and, once the
  sync has run against Drive, a duration. A **format filter** (PDF / Slides / Documents /
  Videos, with counts that follow the current shelf and topic) sits beside the shelves,
  because format and subject are different questions. Cards show the real extension
  (PDF, PPTX, DOCX, MP4) rather than a generic "Document".
- **Trap — Drive labels `.ts` files as video.** TypeScript source is given the MIME type
  `video/vnd.dlna.mpeg-tts` (MPEG transport stream), so trusting `video/*` alone published
  three code files (`reportAdapter.ts`, 12 KB) as videos. That MIME is never trusted on
  its own; an `.mp4` is a video whatever MIME Drive assigns. Caught by looking at the
  rendered cards, then locked in with tests.
- Drive's in-page player handles MP4 but is not guaranteed for every codec/size; "Open in
  Drive" and "Download" are always offered next to the preview.

- 2026-11-10: §7 dark theme — variable-remap dark mode with system default, toggle and no-flash boot (phase 5).

**v1.5** — newest-first catalogue, flagship showcase, and a green deploy.

- **The catalogue now orders by creation, not by push.** The sync records
  `createdAt` alongside `pushedAt` (the API already had it), and `/works` sorts
  by it: **Newest** (default) → **Best apps** (the curated shortlist) → **Active**
  (last push). A repo pushed today may have been started two years ago;
  "what is new" was the wrong question to answer with a push timestamp.
- **"Now" is the sync snapshot, not the visitor's clock.** Every age-based
  label (`isNew`) is measured from `meta.generatedAt`, so the prerendered HTML
  and the hydrated copy agree. `Date.now()` would bake one answer into the
  static HTML and could disagree with the browser. The same reasoning already
  governed the search recency boost.
- **Showcase leads with the latest build.** Home's *Selected work* opens with the
  newest repo as a wide card, followed by the flagship shortlist. The newest is
  removed from the shortlist so the same app is never shown twice.
- **Cards carry two marks.** *Flagship* (the curated shortlist) and *New*
  (created inside 30 days of the snapshot). The footer now dates the **start**
  of the work; the detail page keeps *Last push* beside a new *Started* row.
- **Ordering rules are pure and tested.** `src/lib/ordering.ts` holds them,
  dependency-free like `shelf.ts`, so `scripts/__tests__/ordering.test.mjs` can
  pin them. The flagship shortlist moved into `src/lib/curation.ts`
  (`flagshipRepos` / `flagshipRank` / `isFlagship`) — Home and Works were each
  re-implementing it.
- **Pointer cursor on buttons.** Tailwind's preflight leaves buttons on the
  default arrow, so controls that looked clickable did not say so. Buttons and
  `[role="button"]` now resolve to a pointer.
- **Fixed: the deploy failed on an artifact that existed.** Run 44896951484
  (2026-11-21) uploaded `github-pages` successfully and then failed at
  `deploy-pages` with *"No artifacts named github-pages were found"* — the
  artifact list is eventually consistent and the deploy read it back ~350 ms
  after it was finalised. The workflow now waits for the artifact before
  deploying.
- **Fixed: waiting on the wrong backend.** The first version of that wait
  polled the **REST** artifact list. Run 45020962655 then failed the same way
  with the artifact id in hand — because `deploy-pages@v5` does not read the
  REST API at all. It asks the **Actions Results Service** (a Twirp endpoint
  reached with the runner's runtime token) for the artifacts of *this run and
  this job*, and that service indexes an upload asynchronously. The REST poll
  was a different backend, so it could not observe the race it was meant to
  wait out.
- **Fixed: the probe needs a JavaScript action, not a `run:` step.** The
  runner injects `ACTIONS_RESULTS_URL` and `ACTIONS_RUNTIME_TOKEN` only into
  JavaScript action steps, so the probe could not read the service from a
  `run:` step at all — it failed with "ACTIONS_RESULTS_URL is not set". The
  probe is now the local action `.github/actions/wait-for-pages-artifact`,
  which polls the same service, with the same scope, that `deploy-pages` will
  ask. Its logic is in `scripts/wait-for-pages-artifact.mjs` (dependency-free,
  like `sync-repos.mjs`), pinned by
  `scripts/__tests__/wait-for-pages-artifact.test.mjs`, and the action entry
  point itself is exercised against a mock service by
  `scripts/action-smoke.mjs` on every `npm test` — so a broken probe fails the
  test run rather than a deploy.
- 2026-12-22: Pages load on demand. `src/routes.tsx` is the route table: every page is
  its own chunk, fetched before hydration on a cold load (the prerenderer names it in a
  `modulepreload`) and on hover, touch or focus for in-site links. The home page takes
  its document count from `virtual:library-summary` (vite.config.ts), so the 445-file
  index loads only with the Library page or the search dialog. Do not import
  `@/lib/library` from a shared component; use `@/lib/library-kinds` for labels.
- 2026-12-22: Bangla text for identity, career, expertise graphs, note summaries and note
  bodies (`src/content/notes-bn.ts`). Fields ending in `Bn` sit beside the English ones.
- 2026-12-22: Flagship pages carry a problem, the users, what the app does and a local
  screenshot (`src/content/flagships.ts`, `public/shots/`). `results` stays empty, and the
  section hidden, until the owner supplies a measured figure (§7).
- 2026-12-22: "58 public tools" became separate computed counts of tools and documents
  (`countInGroup`): reports, e-books and source repositories are not tools.
- 2026-12-22: A contact number is published at the owner's request (`src/lib/author.ts`).
