import Link from 'next/link';

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[90dvh] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, var(--color-background) 0%, var(--color-mint-pale) 100%)' }}
      aria-label="Hero"
    >
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(var(--color-ink) 1px, transparent 1px), linear-gradient(90deg, var(--color-ink) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      <div
        className="relative max-w-[1280px] mx-auto px-6 w-full"
        style={{ paddingTop: 'clamp(80px, 10vw, 140px)', paddingBottom: 'clamp(80px, 10vw, 140px)' }}
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p
            className="animate-in text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-6"
            style={{ fontFamily: 'var(--font-martian-mono)' }}
          >
            Ergonomic Health — Elevated
          </p>

          {/* Headline */}
          <h1
            className="animate-in delay-1 font-light text-[var(--color-ink)] leading-[0.9] mb-8"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'var(--text-hero)',
            }}
          >
            Stand Taller.{' '}
            <em className="not-italic text-[var(--color-mint)]">Live Better.</em>
          </h1>

          {/* Subheadline */}
          <p
            className="animate-in delay-2 text-lg text-[var(--color-ink-muted)] leading-relaxed mb-10 max-w-lg"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            Clinically-inspired posture correction products designed for professionals who demand both performance and precision.
          </p>

          {/* CTAs */}
          <div className="animate-in delay-3 flex flex-col sm:flex-row gap-4">
            <Link
              href="/products"
              className="btn-primary inline-flex items-center justify-center gap-2 bg-[var(--color-ink)] text-white px-8 py-4 rounded-xl font-medium text-sm tracking-wide hover:bg-[var(--color-mint-dark)] transition-all duration-200"
            >
              Shop All Products
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center gap-2 border border-[var(--color-ink)] text-[var(--color-ink)] px-8 py-4 rounded-xl font-medium text-sm tracking-wide hover:bg-[var(--color-ink)] hover:text-white transition-all duration-200"
            >
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-in delay-5 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
          <span
            className="text-[0.5rem] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]"
            style={{ fontFamily: 'var(--font-martian-mono)' }}
          >
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[var(--color-ink-muted)] to-transparent" />
        </div>
      </div>
    </section>
  );
}
