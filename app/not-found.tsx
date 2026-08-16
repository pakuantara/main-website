import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="grid h-14 w-14 place-items-center border border-black/10 text-2xl leading-none text-brand">
        &#x2318;
      </span>
      <h1 className="text-xl font-bold text-ink">404 — Halaman tidak ditemukan</h1>
      <p className="max-w-[46ch] text-sm text-black/62">
        Halaman yang Anda cari tidak tersedia atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-transparent bg-brand px-5 py-3 text-[10px] font-bold tracking-[.04em] text-white no-underline transition-colors hover:bg-[#2323f5] focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
