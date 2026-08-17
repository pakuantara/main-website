# Migration Map

```text
pakuantara_beta.html
        │
        ▼
Next.js App Router
        │
   ┌────┼────────────┬─────────────┬──────────────┐
   ▼    ▼             ▼             ▼              ▼
 app/  components/   lib/         public/        tests/
```

Every visible section, behavior, and asset from `pakuantara_beta.html` was
accounted for. Nothing was dropped; nothing new was invented (see
`AUDIT.md` → "Known limitations" for the two intentional exceptions,
both clearly marked below).

## Structure & chrome

| HTML source | Next.js destination | Reason |
| --- | --- | --- |
| `<head>` meta/OG/Twitter tags | `app/layout.tsx` (`export const metadata`) | Next.js Metadata API generates these tags instead of hand-written `<meta>` |
| 5× `<script type="application/ld+json">` | `lib/structured-data.ts` + rendered in `app/layout.tsx` | Extracted to typed constants so they're covered by TypeScript and reused as data, not markup |
| Header/Footer/BackToTop chrome | `app/(site)/layout.tsx` | Split out of the root layout so standalone routes (`app/not-found.tsx`) can render without them — Next.js has no per-page opt-out of the root layout, so this is the standard route-group pattern for that |
| homepage markup | `app/(site)/page.tsx` (moved from `app/page.tsx`) | Sits inside the `(site)` route group so it gets the Header/Footer chrome above |
| `<script src="cdn.tailwindcss.com">` + inline `tailwind.config` | `tailwind.config.ts`, `postcss.config.mjs`, `app/globals.css` | Replaced the CDN build with a proper installed Tailwind pipeline (purged, cached, no runtime JS cost) |
| `#i18n-data` JSON script (258 keys × 2 locales) | `lib/i18n/dictionary.ts` | Migrated to a typed `Record<Locale, Record<TranslationKey,string>>` so a typo'd key is a compile error, not a silent `[missing]` at runtime |
| i18n engine (`applyTranslations`, `data-i18n` scanning) | `components/providers/I18nProvider.tsx` | Rebuilt as a React context (`useI18n()`) instead of DOM `textContent` mutation; same localStorage key & default locale |
| `<div id="page-loader">` | `components/ui/PageLoader.tsx` | |
| noise overlay `<div>` | `components/ui/NoiseOverlay.tsx` | |
| `<svg aria-hidden>` icon `<symbol>` sprite | `components/ui/IconSprite.tsx` | Rendered once in the root layout, exactly as before |
| `<header id="site-header">` + adaptive theme script | `components/layout/Header.tsx` | Scroll logic ported 1:1; dark/light state is now React state instead of `classList.toggle` |
| `<div id="mobile-panel">` | `components/layout/MobilePanel.tsx` | The 6 near-identical link blocks were DRY'd into a `.map()` over a data array |
| `<a id="back-to-top">` | `components/layout/BackToTop.tsx` | |
| `<footer>` | `components/layout/Footer.tsx` | The 3 footer nav columns were DRY'd into data arrays + a shared `FooterColumnHeading` |
| reveal-on-scroll `IntersectionObserver` script | `components/ui/Reveal.tsx` | Each `.reveal`/`.reveal-stagger` element wraps in a `<Reveal>` component with its own IntersectionObserver + React state (not a single global `document.querySelectorAll` controller — an earlier version of this migration used that approach and it raced with Next.js's Suspense-based hydration, producing hydration-mismatch warnings; see `AUDIT.md` "Fixes applied after initial delivery") |

## Sections (in page order)

| # | HTML `<section>` | Next.js component | Notes |
| - | --- | --- | --- |
| 1 | hero (no id) + `#grid-electric-canvas` | `components/sections/Hero.tsx` + `components/ui/GridElectricCanvas.tsx` | Canvas pulse algorithm ported line-for-line into a `useEffect` |
| 2 | trust marquee (no id) | `components/sections/TrustMarquee.tsx` | 4 duplicated 5-item marquee sets replaced with `TRACK.map(...) → SECTORS.map(...)` |
| 3 | `#tentang` | `components/sections/About.tsx` | |
| 4 | why-choose-us (no id) | `components/sections/WhyChooseUs.tsx` | |
| 5 | `#layanan` | `components/sections/Services.tsx` | |
| 6 | `#solusi` | `components/sections/Solutions.tsx` | |
| 7 | `#dibangun` (tech stack) | `components/sections/TechStack.tsx` | |
| 8 | industries (no id) | `components/sections/Industries.tsx` | |
| 9 | `#keamanan` | `components/sections/Security.tsx` | |
| 10 | `#proses` | `components/sections/Workflow.tsx` | |
| 11 | testing (no id) | `components/sections/Testing.tsx` | |
| 12 | deliverables (no id) | `components/sections/Deliverables.tsx` | |
| 13 | engagement (no id) | `components/sections/Engagement.tsx` | |
| 14 | `#dukungan` | `components/sections/Support.tsx` | |
| 15 | `#faq` | `components/sections/Faq.tsx` | Rebuilt as real React state (`useState<number \| null>`) instead of raw DOM class toggling; single-open accordion behavior preserved |
| 16 | `#kontak` | `components/sections/Contact.tsx` | `mailto:` composition logic ported 1:1 — **no backend was invented**, matching the source exactly |
| 17 | CTA band (no id) + ASCII globe script | `components/sections/CtaBand.tsx` + `components/ui/AsciiGlobeCanvas.tsx` | Globe renderer ported line-for-line |

## The two documented, intentional deviations

1. **`assets/favicon.svg`** was referenced by the source `<head>` but the
   file itself was not part of the upload (only `pakuantara_beta.html` was
   provided). `public/favicon.svg` was **recreated** to match the brand's
   `⌘` mark — swap it for the real asset if you have it.
2. A stray missing space in the source's Tailwind class string
   (`` backdrop-blur-[30px]text-ink `` on the header, which silently
   dropped the `text-ink` utility) was corrected to two separate classes
   in `components/layout/Header.tsx`. This is a bug fix with no visual
   effect (the intended text color already matched the default), per the
   brief's "fix technically bad code without changing the visual result."
