import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] items-center justify-center bg-paper px-6 text-center text-ink">
      <div className="max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-mint">404</p>
        <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">Halaman tidak ditemukan.</h1>
        <p className="mt-4 text-base leading-8 text-muted">
          Halaman yang Anda cari tidak tersedia. Silakan kembali ke beranda untuk melanjutkan.
        </p>
        <Link href="/" className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition hover:bg-deep">
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
