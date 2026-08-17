# Integrating into an existing Next.js project

This guide is for merging the PAKUANTARA site into a Next.js project you
already have, rather than running it standalone. Follow it in order.
**Do not skip step 1.**

## 1. Back up your existing project first

Before touching anything, make a full copy you can restore from if
something goes wrong. Pick whichever fits your OS:

```bash
# macOS / Linux
cp -a /path/to/existing-nextjs-project /path/to/existing-nextjs-project.backup

# Windows (PowerShell)
Copy-Item -Path "C:\path\to\existing-nextjs-project" -Destination "C:\path\to\existing-nextjs-project.backup" -Recurse
```

If your existing project is already in git with a clean working tree, a
committed state is an equally valid "backup" — but the filesystem copy
above is simpler to reason about if you're new to the project's git
history, and costs nothing.

**Never run a recursive copy or overwrite into your project root without
this step done first**, and never run anything resembling `cp -r . /` or
`rm -rf` against your existing project — this guide never asks you to.

## 2. What to copy, and how, file by file

Work through this table top to bottom. "Copy as-is" means the file has no
reason to conflict. "Merge" means read both files and combine them by
hand — don't blindly overwrite.

| From this delivery | Action | Why |
| --- | --- | --- |
| `app/(site)/page.tsx` | **Copy**, but rename your existing homepage first if one exists, so you don't lose it | This is the PAKUANTARA homepage; if your existing project already has one, decide which wins, or mount PAKUANTARA at a different route (e.g. `app/pakuantara/page.tsx`) instead |
| `app/layout.tsx` | **Merge** | Your existing project almost certainly already has a root layout. Take the `<I18nProvider>`, `<PageLoader>`, `<NoiseOverlay>`, `<IconSprite>` composition from this delivery's `layout.tsx` and combine it with whatever your existing layout already sets up (fonts, other providers, etc.). Also merge the two files' `export const metadata` objects — don't just replace one with the other. |
| `app/(site)/layout.tsx` | **Copy as a new nested layout** under wherever you mount the homepage above, adjusting the route-group folder name if you already use `(site)` for something else. This is what actually renders `<Header>`/`<Footer>`/`<BackToTop>` — kept separate from the root layout on purpose, so `app/not-found.tsx` can render without them. If your existing project doesn't need that separation, it's also fine to fold this layout's contents directly into your root layout instead. |
| `app/globals.css` | **Merge** | Append this delivery's custom CSS block (the `#site-header`, `.kontak-cta`, `@keyframes`, reduced-motion rules) to your existing global stylesheet, after your existing `@tailwind` directives if you already have them — don't duplicate `@tailwind base/components/utilities`. |
| `app/error.tsx`, `app/not-found.tsx`, `app/loading.tsx`, `app/sitemap.ts`, `app/robots.ts` | **Copy only if you don't already have one of each.** If you do, merge by hand — these are route-level singletons, Next.js only uses one of each per route segment. Note `app/not-found.tsx` is intentionally self-contained (hardcoded English, no `I18nProvider` dependency) and sits outside the `(site)` group. |
| `components/` (all four subfolders) | **Copy as-is** into your existing `components/` directory. None of these component names (`Header`, `Footer`, `Hero`, etc.) are Next.js reserved names, but check your existing project doesn't already export components with the same names from the same paths — rename on the PAKUANTARA side if so (e.g. `components/sections/Hero.tsx` → `components/sections/PakuantaraHero.tsx`), updating the corresponding import in `page.tsx`. |
| `lib/i18n/`, `lib/structured-data.ts` | **Copy as-is**, unless you already have a `lib/i18n/` of your own — in that case, put this delivery's dictionary under a distinct name (e.g. `lib/i18n/pakuantara-dictionary.ts`) so the two don't collide. |
| `components/providers/I18nProvider.tsx` | **Copy as-is** if you don't already have an i18n solution. **Do not adopt this if your existing project already uses `next-intl`, `react-i18next`, or similar** — you'd end up with two competing i18n systems. In that case, treat `lib/i18n/dictionary.ts`'s content as reference data to port into your existing i18n library's format instead. |
| `public/favicon.svg` | **Do not overwrite** your existing `public/favicon.ico` / `favicon.svg` unless you want PAKUANTARA's mark to replace your existing brand icon. Rename to `public/pakuantara-favicon.svg` if you want to keep both available. |
| `proxy.ts` | **Merge carefully.** If you already have a `proxy.ts` (or the older `middleware.ts`), you can only have one — combine the CSP-nonce logic from this delivery with whatever your existing file already does (auth checks, redirects, etc.), inside a single exported `proxy()` function. If you don't have one, copy as-is. |
| `next.config.ts` | **Merge.** Copy the `securityHeaders` array and the `async headers()` function into your existing config — don't replace the whole file if you already have other settings (redirects, images config, etc.) in there. |
| `tailwind.config.ts` | **Merge.** Add this delivery's `theme.extend.colors` (`brand`, `ink`), `keyframes`, and `animation` entries into your existing config's `extend` block, rather than replacing the whole file — and make sure your `content` array also globs this project's `app/**` and `components/**` paths. |
| `postcss.config.mjs` | Only copy if you don't already have one; if you do and it's already configured for Tailwind, no change needed. |
| `package.json` | **Do not copy wholesale.** Instead, `bun add` the dependencies this project needs that you don't already have (check the `dependencies`/`devDependencies` lists in this delivery's `package.json` against your own), and manually add the missing `scripts` entries (`lint:fix`, `typecheck`, `format`, `test:e2e`, etc.) that you don't already have equivalents for. |
| `tsconfig.json` | **Merge.** Add `noUncheckedIndexedAccess`, `noImplicitOverride`, and the `@/*` path alias (if you don't already have an equivalent alias) into your existing `compilerOptions`, rather than replacing the file. |
| `eslint.config.mjs`, `.prettierrc.json`, `.prettierignore` | Only copy if you don't already have your own; if you do, no action needed (or reconcile any rule conflicts by hand). |
| `.env.example` | **Append**, don't overwrite — add this delivery's comment block to the bottom of your existing `.env.example` if you have one. |
| `.gitignore` | **Merge.** Add any lines from this delivery's `.gitignore` that your existing one is missing (e.g. `playwright-report/`, `test-results/`). |
| `tests/unit/`, `tests/e2e/`, `vitest.config.ts`, `playwright.config.ts` | **Copy as-is** into your existing `tests/` directory (or merge `vitest.config.ts`/`playwright.config.ts` if you already have your own — same "one config per tool" constraint as `proxy.ts` above). |
| `MIGRATION_MAP.md`, `SECURITY.md`, `AUDIT.md`, `README.md` | **Copy under new names** if you already have files with these names (e.g. `PAKUANTARA_SECURITY.md`) so you don't lose your existing project's own documentation. |

## 3. After copying

```bash
cd /path/to/existing-nextjs-project
bun install
bun run typecheck
bun run lint
bun run build
```

Fix anything that surfaces (usually import-path mismatches from renamed
files in step 2) before running `bun dev` to check the merged result
visually.

## 4. If something goes wrong

Restore from the backup you made in step 1:

```bash
# macOS / Linux — remove the failed merge attempt, restore the backup
rm -rf /path/to/existing-nextjs-project
mv /path/to/existing-nextjs-project.backup /path/to/existing-nextjs-project
```

(Only run the `rm -rf` above against the specific project directory you
backed up — never against a parent directory, and never without having
verified the `.backup` copy exists first.)
