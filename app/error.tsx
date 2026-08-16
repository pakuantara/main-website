'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log internally only. Never render `error.message` / `error.stack`
    // to the user -- see SECURITY.md "Error handling".
    console.error('[app-error]', error.digest ?? error.message);
  }, [error]);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid h-14 w-14 place-items-center border border-black/10 text-2xl leading-none text-brand">
        &#x2318;
      </span>
      <h1 className="text-xl font-bold text-ink">Terjadi kesalahan</h1>
      <p className="max-w-[46ch] text-sm text-black/62">
        Maaf, terjadi kesalahan yang tidak terduga. Silakan coba lagi, atau hubungi kami di{' '}
        <a href="mailto:contact@pakuantara.com" className="text-brand underline">
          contact@pakuantara.com
        </a>{' '}
        jika masalah berlanjut.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-transparent bg-brand px-5 py-3 text-[10px] font-bold tracking-[.04em] text-white transition-colors hover:bg-[#2323f5] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Coba lagi
      </button>
    </main>
  );
}
