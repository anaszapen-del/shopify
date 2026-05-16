import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="max-w-[1280px] mx-auto px-6 flex flex-col items-center justify-center text-center"
      style={{ paddingTop: 'clamp(100px, 15vw, 200px)', paddingBottom: 'clamp(100px, 15vw, 200px)' }}
    >
      <p
        className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-6"
        style={{ fontFamily: 'var(--font-martian-mono)' }}
      >
        Error 404
      </p>
      <h1
        className="font-light text-[var(--color-ink)] mb-6"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'var(--text-display)' }}
      >
        Page Not Found
      </h1>
      <p
        className="text-[var(--color-ink-muted)] max-w-md mb-10 leading-relaxed"
        style={{ fontFamily: 'var(--font-dm-sans)' }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="btn-primary inline-flex items-center justify-center gap-2 bg-[var(--color-ink)] text-white px-8 py-4 rounded-xl font-medium text-sm tracking-wide hover:bg-[var(--color-mint-dark)] transition-all duration-200"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center justify-center gap-2 border border-[var(--color-ink)] text-[var(--color-ink)] px-8 py-4 rounded-xl font-medium text-sm tracking-wide hover:bg-[var(--color-ink)] hover:text-white transition-all duration-200"
        >
          Shop Products
        </Link>
      </div>
    </div>
  );
}
