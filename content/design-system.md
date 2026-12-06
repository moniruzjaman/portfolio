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

**Design movement (v2.0).** A creator's studio: the "cinema" theme — pure black
stage with film grain, signal-red primaries, neon yellow and electric blue
accents, heavy display sans. The agricultural paper palette survives as an
opt-in LIGHT theme for daylight field use. Asymmetric rather than centred;
video-first composition (16:9 hero blocks).

---

## 2. Colour tokens

v2.0 ships TWO palettes over ONE set of token names. The token names are the
semantic roles the components reference (`cream-*` surfaces, `forest-*` ink and
accents, `gold-*` legacy accents, `moss-*` muted text); each palette assigns its
own values to the same roles. Contrast ratios computed against WCAG 2.1.

### Cinema (default) — the studio

| Role (token)         | Value     | Use                                          |
| -------------------- | --------- | -------------------------------------------- |
| page (`cream-100`)   | `#050506` | The black stage                               |
| raised (`cream-50`)  | `#0d0d0f` | Cards, panels                                 |
| raised-2 (`cream-200`)| `#17171a` | Chips, wells                                 |
| hairline (`cream-300/400`, `forest-300`) | `#232327` / `#303036` | Borders |
| text (`forest-900`)  | `#f5f5f2` | Primary ink on the stage (≈17:1 ✓)            |
| label (`forest-700`) | `#d6d6cf` | Sub-headings                                  |
| signal (`forest-500`) | `#ff4438` | Accent text on black (5.9:1 ✓), primary CTA bg (white text 4.1:1 — large/bold only) |
| electric (`forest-400`) | `#3d7bff` | Live dots, graph edges, filter accents (5.2:1 ✓) |
| muted (`forest-200`) | `#b9b9c0` | Metadata on dark (7:1 ✓)                      |
| body-muted (`moss-400/500/600`) | `#a0a0a8`–`#b0b0b7` | Running muted text (≥7.5:1 ✓) |
| neon (`gold-400`)    | `#e9f227` | Eyebrows, focus ring, neon CTA bg w/ black ink (16:1 ✓) |
| gold-300             | `#f2f75e` | Graph edges on dark                           |

Signal / neon / volt ramps (`signal-*`, `neon-*`, `volt-*`) are first-class
tokens now; `gold-*` is kept as an alias of neon so legacy components flip with
the theme. `signal-500` (`#f03028`) is the CTA/recording colour; white text on
it measures 4.1:1, so it carries bold/large labels and icons only — body-size
white on signal is avoided.

### Light theme (`html.light`) — the field edition (v1.0–v1.5 values, unchanged)

The proven paper palette is preserved verbatim: cream `#fdfbf7/#f7f3ec/#efe8dc`,
forest greens (`#0a2e1a` ink, `#267643` accents), golds (`#c9a227/#7e6517`),
moss muted text. The measured-contrast corrections from the v1.2 audit pass
apply untouched. Signal/neon/volt map to their light-safe values
(`#c21a12` red, `#7e6517` neon-on-cream, `#1e3f9e` blue) inside `.light`.

### Surfaces that keep their own law

- Solid `bg-white` / `bg-white/70` surfaces (photo backings, filter inputs,
  Drive document cards, QR panel) restore the light palette on their subtree in
  BOTH themes, so their ink stays dark.
- Translucent whites (`bg-white/10`, `/40`) are glass on the black stage and
  stay on the dark palette.

---

## 3. Typography

| Role           | Face               | Fallback chain                             |
| -------------- | ------------------ | ------------------------------------------ |
| Display (v2.0) | DM Sans Variable @ weight 1000 | Noto Sans Bengali Variable → system-ui → sans-serif |
| Body           | DM Sans            | Noto Sans Bengali → system-ui → sans-serif |
| Mono / labels  | DM Mono            | ui-monospace → SFMono-Regular → monospace  |
| Bangla display | Noto Sans Bengali Variable @ 1000 | sans-serif                   |
| Bangla body    | Noto Sans Bengali  | sans-serif                                 |

v1.3's rule stands: **define a face under the Tailwind key the code actually
uses.** `--font-serif` and `--font-display` both carry the display stack, so the
46 `font-serif` headings became heavy grotesque without touching a component.
The poster weight is 1000 — the variable axis DM Sans ships to. Playfair was
removed from the site (the files remain in `public/fonts/` for the CV renderer
only; `fonts.css` no longer declares them and `index.html` no longer preloads
them).

`.u-display` = display face, weight 1000, tracking −0.03em. `.u-poster`
(hero moments) adds `text-transform: uppercase` — Latin only; Bangla glyphs are
unaffected and never letter-spaced (see below).

### Scale

| Element         | Size                          | Weight  | Tracking |
| --------------- | ----------------------------- | ------- | -------- |
| H1 (hero)       | `clamp(3rem, 8vw, 6.2rem)`    | 1000    | −0.03em  |
| H1 (page)       | `clamp(2.5rem, 5vw, 3.75rem)` | 1000    | −0.03em  |
| H2              | `clamp(2rem, 4vw, 3rem)`      | 700–1000 | −0.03em |
| H3              | `1.25–1.5rem`                 | 700–900 | —        |
| Body            | `1rem` / `1.05rem`            | 400     | —        |
| Lead            | `1.125–1.25rem`               | 400     | —        |
| Label / eyebrow | `0.6875rem` uppercase         | 700     | 0.22em   |

### Bangla rules

Bangla is a **first-class** language here, not a translation afterthought.

- `html[lang="bn"]` raises body line-height to **1.85**. Bangla glyphs carry taller
  ascenders and descenders than Latin; the default clips them visually.
- Never letter-space Bangla (`letter-spacing: 0` is forced in `lang="bn"`).
- Bangla display type is set in Noto Sans Bengali — the display stack resolves
  to it for every Bangla headline, so no mid-word fallback.
- Every component that carries a string carries both languages. A missing Bangla
  string is a build-time review item, not a runtime blank.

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

### VideoHero / VideoCard / VideoShelf (v2.0)

The hero's right column is no longer the profile card — it is the **latest
channel upload on a 16:9 stage**: thumbnail, red LATEST chip, neon corner
ticks, a gradient leg for the overlay title, and a hover-mounted silent
preview frame. `VideoCard` is the library unit (REC badge, neon category
label, date, verbatim title); hovering it swaps in the same muted preview.
`VideoShelf` is the chronological grid with series filters — cards FLIP to
their new positions over 300ms when the filter changes (skipped entirely
under prefers-reduced-motion). The whole media area is one link to the watch
page, so keyboard and touch visitors get the identical destination.

### StackSlider (v2.0)

The recommendation section: a monthly-budget range input and a grid that
re-sorts in real time. Fits-first ordering (highest price that fits, then
cheapest unlock), dimmed over-budget cards with an "unlocks at $X" line. The
free rows are drawn from the live flagship catalogue — they are the same apps,
described with the same restraint.

### ReadAlongVideo (v2.0)

A note's channel companion: thumbnail + red play, click-to-load
youtube-nocookie frame, sticky (`self-start lg:sticky top-24`) beside the
article column. Renders nothing when the note's video id is missing from the
registry — fail closed, like the Drive sync.

### NewsletterSignup (v2.0)

Typewriter placeholder cycling real pitches (pauses while the field holds
text; static under reduced-motion). Submit composes a mailto — the honest
behaviour for a static site with no backend, and stated as such under the
field.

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
| Filter shuffle   | 300ms    | `cubic-bezier(0.22, 1, 0.36, 1)` (FLIP, v2.0) |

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

## 7. Theme system — cinema default, light opt-in

v2.0 inverts the v1.4 arrangement: **the cinema (black) theme is the default for
every visitor**, and the agricultural paper palette returns under `html.light`.
The mechanism is unchanged — a variable remap, not a component rewrite. The
palette tokens in `src/index.css` (`@theme`) are single CSS variables; a
`.light` scope on `<html>` redefines them and every utility — including `/alpha`
variants, which compile to color-mix over the variable — flips with it. Where a
token plays two roles, the majority role is remapped and the minority role gets
an explicit scoped rescue rule (unlayered CSS beats `@layer utilities`).

| Token (cinema value)     | `.light` value                     |
| ------------------------ | ---------------------------------- |
| cream-100 (page)         | `#f7f3ec` (cream page)             |
| cream-50/200             | `#fdfbf7` / `#efe8dc`              |
| cream-300/400, forest-300| `#dce8dc` / `#d6e4d7` hairlines    |
| forest-900 (text)        | `#0a2e1a` forest ink               |
| forest-500 (accent)      | `#267643`                          |
| forest-400               | `#4ab870`                          |
| forest-700 (labels)      | `#164a2d`                          |
| moss-400/500/600         | `#566e58` / `#475f4d` / `#596d5c`  |
| gold-400                 | `#c9a227`                          |
| gold-500/600             | `#7e6517` / `#6a530f`              |
| signal-500               | `#c21a12` (AA with white)          |
| neon-400                 | `#7e6517` (AA on cream)            |
| volt-500                 | `#1e3f9e`                          |

Rescues that keep the two-role tokens honest: `.bg-forest-900` stays black in
cinema and forest in light; `.text-cream-100` stays light; neon CTAs keep dark
ink; solid `bg-white` / `bg-white/70` surfaces (photo backings, filter inputs,
Drive document cards, the QR panel) restore the light palette on their subtree
so their ink stays dark. Translucent whites (`bg-white/10`, `/40`) are glass on
the black stage and stay on the dark palette.

Mechanics: cinema is the default for everyone — the boot script in `index.html`
adds `.light` ONLY when localStorage says the visitor explicitly chose it
(`theme = "light"`, set by ThemeToggle). The system preference is deliberately
not consulted: the brief for this build is a black stage, and honouring a light
system preference would recreate the white-flash-on-first-paint bug the boot
script exists to prevent. `theme-color` follows the active theme (`#050506` /
`#f7f3ec`). The header toggle is stateless — both sun/moon icons render and CSS
on `html.light` swaps visibility, so prerendered and hydrated markup are
identical and the toggle cannot cause a hydration mismatch.

`scripts/theme-shots.mjs` still screenshots both palettes by setting
localStorage before load — the semantics it relies on (absent/"dark" = cinema,
"light" = paper) are unchanged.

The film grain is part of the cinema theme, not a theme variant: a fixed
full-viewport SVG-turbulence overlay (`.grain-fixed`, ~7% opacity, 6-step
position jitter) plus a per-section grain on the hero (`.paper-noise`, kept
name for call-site compatibility). In `.light` the overlay is hidden entirely —
paper does not get grain.

---

## 8. Accessibility contract

Target: **WCAG 2.1 AA**.

| Area          | Rule                                                                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Focus         | `:focus-visible` → 3px accent outline (`gold-400`/`neon-400` by theme), 2px offset. Programmatic heading focus (route change) is `outline-none` — it is a screen-reader handoff, not a keyboard stop |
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
| Faking a Patreon/tier backend the site doesn't have | The newsletter form composes an email; support is stated as "not set up yet". A pretend subscribe button is the `monir@example.com` bug again |
| Recording view counts or video durations in the registry | Both change daily; a static build cannot keep them honest. Titles, dates and ids only (from the channel RSS) |
| Gating a state update inside `startViewTransition` callbacks | A hidden/backgrounded document never runs the callback — the update silently vanishes (caught in the stack slider) |
| YouTube frames mounted without interaction          | Hover-to-preview mounts the iframe on hover only; the read-along player is click-to-load. Nothing is requested from YouTube until the visitor asks |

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

**v2.0** — the cinema retheme (the "tech YouTuber home" build).

The brief: take the YouTuber-homepage theme — pure black stage, film grain,
signal red, neon yellow, electric blue, heavy display sans, video-first
composition — and apply it to this portfolio without breaking a single
engineering rule of this document. Everything below is measured, not vibes:

- **Palette.** Cinema default (§2, §7): black stage, signal red, neon yellow,
  electric blue; gold kept as a neon alias so legacy components flip. The
  agricultural paper palette survives intact as `html.light` — every value from
  the v1.2 measured pass is unchanged. Same token names, new values; components
  did not need a colour migration.
- **Typography.** Display face is now DM Sans Variable at weight 1000 (the
  poster weight of the grotesque we already ship — no new font bytes, one
  preload serves body and display). Playfair demoted; Bangla display is Noto
  Sans Bengali at 1000.
- **Video spine.** `src/content/videos.ts` is a registry of the author's real
  AgriWisdomBd uploads (ids/titles/dates transcribed from the channel RSS,
  2026-12-07). Home leads with the latest upload on a 16:9 stage
  (`VideoHero`); the library section filters by series with a 300ms FLIP
  shuffle (`VideoShelf`). Hover plays a silent, muted, controls-less preview
  via youtube-nocookie; the frame is mounted only while hovering.
- **Read-along.** Notes gained an optional `video` id; `NoteDetail` renders a
  sticky click-to-load player beside the article when the note has a channel
  companion (greenloop-3, nutrient-management ship linked).
- **Recommendations.** The price-range slider ("what the stack costs at $X")
  re-sorts in real time; free rows come from the live flagship catalogue, the
  three priced rows are vendor list prices transcribed in
  `src/content/recommendations.ts`. The re-sort is direct — the View
  Transitions wrapper was removed after the headless run proved it could
  swallow updates.
- **Newsletter.** Typewriter placeholder cycling real pitches; submit composes
  an email (no backend exists, and none is faked). Patreon-style support is
  stated as not set up.
- **Scroll accents.** Sections carry `data-accent`; an IntersectionObserver
  moves the page-level `--accent` token and the fixed progress rail follows —
  the theme's section-break colour shifts.
- **Chrome.** Red monogram, red language button, black glass nav, grain
  overlay, neon focus ring (gold-on-black before it), red selection.
- **Hosts & CSP.** `youtube-nocookie.com`, `i.ytimg.com`, `img.youtube.com`
  added to `ALLOWED_HOSTS`; `frame-src` extended for the nocookie embed. No API
  key, no fetch — iframe + `<img>` only, so §7's no-credential constraint
  holds unchanged.
- **OG card.** Satori palette follows the cinema tokens.
- **Tests.** `render-smoke` expectations updated to the new headline; all
  gates (`verify-content`, prerender audit, `verify-no-secrets`, script tests,
  render smoke) pass on this build.
