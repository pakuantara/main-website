import Link from 'next/link';

/**
 * Standalone 404 page: renders under app/layout.tsx only (no Header/Footer
 * -- those live in app/(site)/layout.tsx, which this route sits outside
 * of). Deliberately self-contained and English-only, independent of the
 * I18nProvider/dictionary used by the rest of the site.
 */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center">
      <span
        aria-hidden="true"
        className="grid h-14 w-14 place-items-center border border-black/10 text-2xl leading-none text-brand"
      >
        &#x2318;
      </span>
      <h1 className="text-xl font-bold text-ink">404 — Page not found</h1>
      <p className="max-w-[46ch] text-sm leading-[1.7] text-black/62">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-transparent bg-brand px-5 py-3 text-[10px] font-bold tracking-[.04em] text-white no-underline transition-colors hover:bg-[#2323f5] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Back to Home
      </Link>
    </main>
  );
}
