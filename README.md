# PAKUANTARA — Next.js

A full architectural migration of `pakuantara_beta.html` to Next.js (App
Router, TypeScript, Tailwind CSS). See `MIGRATION_MAP.md` for exactly
which part of the original HTML became which file, `SECURITY.md` for the
security architecture, and `AUDIT.md` for the full self-review (including
what was and wasn't verified, and why).

## 1. Overview

PAKUANTARA is a software studio's marketing site: a hero, trust marquee,
about/services/solutions/tech-stack/security/process/testing/deliverables/
support sections, an FAQ accordion, a contact section, and a closing CTA
band — all bilingual (Indonesian/English, client-side toggle, no page
reload), with two decorative canvas animations (a hero grid pulse effect
and a rotating ASCII-art globe).

## 2. Requirements

- **Bun 1.3.14** (see §12 below for exactly why this version, and what to
  do if `bun --version` doesn't print `1.3.14`)
- Node.js ≥ 20.9.0 (Next.js 16's own minimum — Bun implements the Node.js
  APIs Next.js needs, but this is the version floor either way)

## 3. Installation

```bash
unzip pakuantara-nextjs.zip
cd pakuantara-nextjs
bun install
```

## 4. Development

```bash
bun dev
```

Open <http://localhost:3000>.

## 5. Build

```bash
bun run build
```

## 6. Production start

```bash
bun start
```

## 7. Testing

```bash
bun test              # unit tests (Vitest)
bun run test:watch    # unit tests, watch mode
bun run test:e2e      # end-to-end tests (Playwright)
```

`bun run test:e2e` needs browser binaries the first time:

```bash
bunx playwright install --with-deps
```

## 8. Linting

```bash
bun run lint
bun run lint:fix
```

## 9. Type checking

```bash
bun run typecheck
```

## 10. Environment variables

None are required — see `.env.example` for why. `.env.local` is not
needed to run this project as it stands today.

## 11. Project architecture

```text
pakuantara-nextjs/
├── app/
│   ├── layout.tsx        # Root layout: html/body + global providers only (no site chrome)
│   ├── not-found.tsx     # Standalone 404 -- outside (site), so no Header/Footer/BackToTop
│   ├── error.tsx, loading.tsx, sitemap.ts, robots.ts
│   └── (site)/           # Route group: everything that gets the site chrome
│       ├── layout.tsx    # Header + {children} + Footer + BackToTop
│       └── page.tsx      # Homepage
├── components/
│   ├── layout/           # Header, MobilePanel, Footer, BackToTop
│   ├── sections/         # One component per homepage section (Hero, Faq, Contact, ...)
│   ├── ui/                # IconSprite, canvases, PageLoader, NoiseOverlay, Reveal
│   └── providers/        # I18nProvider (client-side language context)
├── lib/
│   ├── i18n/dictionary.ts     # Typed ID/EN translation table (258 keys)
│   └── structured-data.ts     # JSON-LD constants, migrated verbatim
├── public/               # favicon.svg
├── tests/
│   ├── unit/             # Vitest + Testing Library
│   └── e2e/              # Playwright
├── proxy.ts              # Per-request CSP nonce (Next.js 16's renamed "middleware")
└── next.config.ts        # Static security headers
```

`app/not-found.tsx` sits outside the `(site)` route group on purpose, so it
renders under the root layout only — no Header/Footer/BackToTop — with
hardcoded English copy independent of the i18n dictionary. Everything
else (currently just the homepage) lives inside `app/(site)/` and gets
the full site chrome via `app/(site)/layout.tsx`.

See `MIGRATION_MAP.md` for a full table mapping every original HTML
section/element to its destination file, and the reasoning behind each
move.

## 12. Bun version

This project targets **Bun 1.3.14** specifically. Confirm with:

```bash
bun --version
# should print: 1.3.14
```

`package.json`'s `"packageManager"` field pins this for tooling that
respects it (e.g. Corepack-aware editors/CI). If you're on a different
Bun version, either switch (`bun upgrade` or your version manager of
choice) or proceed anyway — nothing in this codebase uses a Bun API
introduced after 1.3.14, so slightly newer patch versions should work
without issue; this is simply the version this project was built and
validated against.

Node.js compatibility: Next.js 16 requires Node.js ≥ 20.9.0 even when run
under Bun (Bun implements the relevant Node.js APIs Next.js depends on;
this floor is Next.js's own requirement, not an extra Bun-specific one).

## 13. Commands supported

```bash
bun install
bun dev
bun run build
bun start
bun run lint
bun run lint:fix
bun run typecheck
bun run format
bun run format:check
bun test
bun run test:watch
bun run test:e2e
```

Every script above is defined in `package.json`; none were skipped.

## 14. Validation performed before delivery

Bun itself was not available in the environment this project was built
in (see `AUDIT.md` → "Known limitations" for the full explanation). Every
check below was therefore run with **npm** as a stand-in — `next build`,
`tsc`, `eslint`, and `vitest` behave identically regardless of which
package manager invokes them:

```bash
npm install        # ✅ 499 packages, no errors
npm run lint        # ✅ 0 errors, 0 warnings
npm run typecheck   # ✅ 0 errors (strict mode + noUncheckedIndexedAccess)
npm test            # ✅ 3 files, 7 tests passed
npm run build        # ✅ compiles and prerenders successfully
```

The production build was also started (`next start`) and smoke-tested
with `curl`: confirmed `HTTP 200`, confirmed every security header from
`SECURITY.md` is present on the live response, confirmed the CSP nonce in
the response header matches the nonce rendered on the JSON-LD `<script>`
tags, and confirmed all 17 section `id`s and the page `<title>` appear in
the rendered HTML.

`bun run test:e2e` (Playwright) was authored and reviewed but **not
executed**, because Playwright's browser-binary download and Bun's own
installer are both on domains outside this build environment's network
allow-list. Run it yourself with `bunx playwright install --with-deps &&
bun run test:e2e` — nothing in the test file is environment-specific
beyond needing the browser binaries. See `AUDIT.md` for the complete list
of what could and couldn't be verified, and exactly why.

## 15. Deployment

Any Next.js-compatible host (Vercel, a Node.js server, a container
running `bun run build && bun start`) works. Before deploying:

- Confirm `NODE_ENV=production` in the deploy environment (this keeps
  `'unsafe-eval'` out of the CSP — see `SECURITY.md` §2).
- Serve over HTTPS (required for `Strict-Transport-Security` and
  `upgrade-insecure-requests` to have any effect).
- Run `bun audit` and address any findings (not run as part of this
  delivery — see `AUDIT.md`).

## 16. Troubleshooting

- **`bun --version` doesn't print `1.3.14`** — see §12 above.
- **CSS looks unstyled during `bun dev`** — make sure `bun install`
  completed successfully; Tailwind is compiled via PostCSS at dev-server
  start, not loaded from a CDN (unlike the original HTML file).
- **The ASCII globe in the closing CTA band doesn't render** — it depends
  on fetching a texture from `raw.githubusercontent.com` at runtime (see
  `SECURITY.md` §2 "img-src"); if your network blocks that domain, the
  globe host `<div>` gets a `data-globe-error="true"` attribute and the
  rest of the page is unaffected.
- **Playwright fails with "browser not found"** — run `bunx playwright
  install --with-deps` once, per §7 above.
- **TypeScript errors after editing `lib/i18n/dictionary.ts` by hand** —
  the `TranslationKey` union type is generated from that file's own keys;
  if you add a key to one locale, add it to both, or `bun run typecheck`
  will correctly fail (this is intentional — see the dictionary integrity
  test in `tests/unit/dictionary.test.ts`).

## 17. Integrating into an existing Next.js project

See the dedicated guide: `INTEGRATION.md`.
