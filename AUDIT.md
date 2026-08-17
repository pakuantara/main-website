# AUDIT.md — Final Migration Audit

Migration of `pakuantara_beta.html` → Next.js App Router / TypeScript,
performed per the brief in the original prompt. This document is the
self-review required before delivery.

## Architecture

**Status: complete.**

- App Router, `components/{layout,sections,ui,providers}`, `lib/`,
  `public/`, `tests/{unit,e2e}` — matches the requested structure. No
  empty/unused folders were included (an initially-scaffolded empty
  `types/` directory was removed since `lib/i18n/dictionary.ts` already
  exports every type needed — adding a folder for its own sake would have
  been exactly the "unnecessary abstraction" the brief warns against).
- Every section of the source page became its own component; nothing was
  crammed into one giant `page.tsx` (see `MIGRATION_MAP.md` for the
  full section-by-section mapping).
- Repeated markup was DRY'd into data arrays + `.map()` where the source
  had hand-copied blocks: the trust marquee (4× duplicated 5-item lists),
  the mobile nav grid (6 near-identical link blocks), the FAQ list (7
  question/answer pairs), and the footer's 3 nav columns.

**One deliberate architectural trade-off, stated plainly:** the source
page's language switcher works entirely client-side, instantly, without a
page reload or URL change, and every single piece of visible text depends
on it. Reproducing that exactly requires the components that render
translated text to be Client Components (they call `useI18n()`, a React
context hook). This measurably reduces how much of the tree can be a pure
Server Component, which trades against the brief's performance guidance
(§16). Per the brief's own stated priority order — *Security > Correctness
> Functional behavior > ... > Performance* — functional parity with the
source's instant, no-reload language switch was judged to outrank
maximizing Server Component usage. If future requirements make
Core Web Vitals more important than the instant client-side toggle,
the recommended path is `next-intl` with locale-prefixed routing
(`/id/...`, `/en/...`), which restores server rendering per locale at the
cost of a full navigation on language change — a genuine behavior change
from the source, which is why it was **not** silently substituted here.

## Security

**Status: implemented; not independently audited.** See `SECURITY.md` for
full detail. Summary:

- **OWASP ASVS 5.0 / Top 10 alignment:** input handling (none — no forms
  post to this origin), output encoding (React's default JSX escaping;
  the one `dangerouslySetInnerHTML` renders only static, build-time JSON),
  session management (n/a — no sessions), access control (n/a — no
  privileged routes), and dependency hygiene (versions pinned and verified
  against the npm registry) were reviewed against the relevant ASVS
  chapters that apply to a site with this threat model.
- **Headers:** `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security` —
  static, in `next.config.ts`. Verified present on a live response (see
  "Testing" below).
- **CSP:** nonce-based, no `unsafe-inline` for scripts, generated
  per-request in `proxy.ts`. Verified present and internally consistent
  (the nonce in the response header matches the nonce attribute on the
  rendered JSON-LD `<script>` tags) on a live response.
- **Secrets:** none exist in this project; `.env.example` documents why.
- **Dependencies:** kept minimal; every version pinned in `package.json`
  was individually resolved against the live npm registry (`npm view
  <pkg>@<version> version`) to confirm it exists before being written down
  — see README for the exact commands. A `bun audit` / `npm audit`
  vulnerability-database scan was **not** run as part of this session (see
  "Known limitations").

## Accessibility

**Status: implemented; not verified with an automated scanner (e.g. axe)
in this session.**

- Semantic structure preserved from the source: one `<h1>` (in Hero),
  logical `<h2>`/`<h3>` descent per section, `<nav>`/`<header>`/`<footer>`/
  `<section>` retained (not flattened to `<div>`).
  `<button>` used for actions (FAQ toggle, mobile menu, language switch),
  `<a>` used for navigation/links.
- All interactive elements have visible `:focus` states
  (`focus:ring-2 focus:ring-brand`, migrated from the source's own focus
  styling) and are reachable by keyboard (native `<button>`/`<a>`
  elements, no `<div onClick>` interactive-role reinvention).
- `prefers-reduced-motion` is respected in three places: the global
  `ScrollReveal` controller (skips animation, shows content immediately),
  the hero canvas pulse animation (skipped entirely), and the ASCII globe
  (renders one static frame instead of animating).
- Form fields (`Contact.tsx`) use associated `<label htmlFor>`, and
  required fields carry the native `required` attribute for both
  assistive-tech announcement and built-in browser validation.
- `aria-label`/`aria-expanded`/`aria-pressed`/`aria-live` are used only
  where the visible content doesn't already convey the same information
  (mirroring the source's own `data-i18n-aria-label` usage) — not added
  everywhere by default, per the brief's "don't use ARIA excessively."

## Performance

**Status: implemented; Core Web Vitals not measured with a live Lighthouse
run in this session (no headless browser with GPU/paint timing available
in this execution environment).**

- Server Components are the default everywhere text doesn't need to react
  to the client-side locale toggle (see "Architecture" trade-off above).
- No `<img>` elements exist in the source page at all — everything visual
  is inline SVG or CSS gradients/patterns — so `next/image` genuinely does
  not apply here. The one external raster asset (the ASCII globe's Earth
  texture) is never rendered as an `<img>`; it's sampled pixel-by-pixel
  into a `<canvas>`, so `next/image`'s optimization pipeline (which
  targets rendered `<img>` output) isn't the relevant tool for it either.
- No external font stylesheet: the source already used only system fonts
  (`Arial, Helvetica, sans-serif`), carried through unchanged in
  `tailwind.config.ts` — so `next/font` has nothing to optimize here
  either. This was a deliberate check, not an oversight (see §15 of the
  brief).
- Canvas animations (`GridElectricCanvas`, `AsciiGlobeCanvas`) use
  `requestAnimationFrame` with cleanup on unmount, matching the source's
  own render-loop cadence and frame budget.
- `poweredByHeader: false` and `reactStrictMode: true` set in
  `next.config.ts`.

## SEO

**Status: complete.**

- `app/layout.tsx` uses the Next.js Metadata API (`export const metadata`)
  for title, description, keywords, canonical, Open Graph, Twitter card,
  robots, icons, and viewport/theme-color — all migrated from the
  source's hand-written `<meta>` tags (see `MIGRATION_MAP.md`).
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
  `/robots.txt` (verified present in the production build output — see
  "Testing" below).
- All 5 of the source's `application/ld+json` blocks (Organization,
  WebSite, WebPage, Services, FAQPage) were migrated verbatim into
  `lib/structured-data.ts` and are rendered on every page load — nothing
  was invented or altered.

## Testing

**Status: static checks, unit tests, and a production build all run and
pass in this session. E2E was authored but not executed — see below.**

| Check | Command | Result |
| --- | --- | --- |
| Install | `npm install` | ✅ 499 packages, no errors |
| Lint | `npm run lint` (`eslint .`) | ✅ 0 errors, 0 warnings |
| Typecheck | `npm run typecheck` (`tsc --noEmit`, strict + `noUncheckedIndexedAccess`) | ✅ 0 errors |
| Unit tests | `npm test` (`vitest run`) | ✅ 3 files, 7 tests passed |
| Build | `npm run build` (`next build`) | ✅ compiles, prerenders `/robots.txt` and `/sitemap.xml` as static, `/` and `/_not-found` as dynamic (expected — see Architecture trade-off) |
| Production smoke test | `next start` + `curl` | ✅ `HTTP 200`; verified all security headers present; verified the CSP nonce on the response header matches the nonce rendered on the JSON-LD `<script>` tags; verified all 17 sections' `id`s and the page `<title>` are present in the rendered HTML |
| E2E | `npm run test:e2e` (`playwright test`) | ⚠️ **not executed** — see "Known limitations" |

## Known limitations

Stated explicitly, per the brief's requirement to document anything that
couldn't be verified, rather than silently omit it:

1. **Bun itself was not available in this execution environment** (no
   `bun` binary installed, and the environment's network egress allow-list
   does not include `bun.sh`, the installer's distribution domain). Every
   validation step above (`install`, `lint`, `typecheck`, `test`, `build`,
   the production smoke test) was run with **npm** as a stand-in, since
   `next build`, `tsc`, `eslint`, and `vitest` all behave identically
   regardless of which package manager invoked them — only the lockfile
   format differs. **`bun.lock` could not be generated** in this session;
   running `bun install` in a normal Bun-equipped environment will
   generate it on first install, exactly as `package-lock.json` would with
   npm. `package-lock.json` was deliberately **not** included in this
   deliverable, to avoid shipping the wrong lockfile format and
   contradicting the Bun-only workflow the brief requires.
2. **Playwright's browser binaries could not be downloaded** in this
   environment for the same network-allow-list reason (Playwright's CDN
   is not on the allow-list), so `tests/e2e/homepage.spec.ts` was written
   and reviewed for correctness (it exercises: page load + zero console
   errors, desktop nav anchor scrolling, the language switch changing the
   rendered `<h1>` text, the primary CTA scrolling to the contact form,
   native HTML5 validation blocking an empty form submission, and the
   mobile menu's open/close `aria-expanded` state) but **could not be
   executed**. Run `bunx playwright install --with-deps && bun run
   test:e2e` in a normal environment to execute it — nothing about the
   test file is environment-specific beyond needing the browser binaries.
3. **`bun audit` / `npm audit` was not run** against a live vulnerability
   database in this session (same network constraint). Run `bun audit`
   (or `npm audit` if using npm) before your first production deploy and
   periodically thereafter.
4. **No automated accessibility scanner (axe-core / Lighthouse) or visual
   regression tool was run.** Accessibility and pixel-fidelity claims above
   are based on direct code review against the source HTML and the
   WCAG 2.2 AA criteria named in the brief, not an automated audit.
   Recommended before production: `@axe-core/playwright` added to the e2e
   suite, and a visual diff against the original `pakuantara_beta.html`
   at each of the 9 breakpoints listed in the brief (320/375/390/430/768/
   1024/1280/1440/1920px).
5. **`public/favicon.svg` was recreated, not sourced** — see
   `MIGRATION_MAP.md` for detail; the actual asset file was not part of
   the upload.

## Fixes applied after initial delivery

**Hydration mismatch on `.reveal` elements (reported by the user after
running `bun dev`), fixed.** The initial delivery's `ScrollReveal.tsx`
queried `.reveal`/`.reveal-stagger` elements globally with
`document.querySelectorAll` from a single controller mounted in
`app/layout.tsx`, and mutated their `classList`/`style` directly — a
faithful port of the source page's own vanilla-JS approach. Under Next.js
16's Suspense-based, potentially out-of-order streaming hydration, that
global effect could touch a DOM node before React had actually hydrated
that specific subtree, so React later detected the DOM had changed out
from under it and logged a hydration-mismatch warning.

Fixed by replacing it with `components/ui/Reveal.tsx`: each formerly-
`.reveal`/`.reveal-stagger` element is now its own component with its own
IntersectionObserver, attached via a ref callback (which React only ever
invokes for a node it has itself already committed/hydrated) and driving
a real `revealed` state value through the normal render path. No
component ever mutates another component's DOM node imperatively
anymore. `ScrollReveal.tsx` was deleted. Re-verified after the fix: clean
`tsc --noEmit`, `eslint .`, `vitest run` (7/7), `next build`, and a
production (`next start`) response inspection confirming every stagger
delay (0/90/180/270/360/450ms) is emitted as a normal server-rendered
inline `style` attribute rather than injected after the fact.

## Fixes applied after initial delivery (2)

**404 page now stands alone (no Header/Footer/BackToTop), and is
English-only,** per explicit request. This required a small route
restructure, since Next.js has no per-page way to opt out of the root
layout:

- `app/layout.tsx` now owns only `<html>`/`<body>` plus the chrome that
  genuinely belongs on every route: `I18nProvider`, `IconSprite`,
  `PageLoader`, `NoiseOverlay`.
- `app/(site)/layout.tsx` (new) renders `Header`, `{children}`, `Footer`,
  `BackToTop` — the marketing-site chrome. `app/page.tsx` moved to
  `app/(site)/page.tsx` to sit inside this group.
- `app/not-found.tsx` sits outside the `(site)` group, so it renders under
  the root layout only — no Header/Footer/BackToTop. Its content was
  rewritten as fully self-contained, hardcoded English (no dependency on
  `I18nProvider`/`lib/i18n/dictionary.ts`), per the request.
- Re-verified: clean `tsc --noEmit`, `eslint .`, `vitest run` (7/7),
  `next build` (routes `/` and `/_not-found` both present), and a live
  `next start` check confirming the homepage has exactly one
  `id="site-header"` and one `<footer>`, while `/some-nonexistent-page`
  (404) has zero of each and returns `HTTP 404` with the new English copy.
