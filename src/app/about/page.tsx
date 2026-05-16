import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Posturley',
  description: 'Learn about our mission to bring precision-engineered ergonomic health products to modern professionals.',
};

export default function AboutPage() {
  return (
    <div
      className="max-w-[1280px] mx-auto px-6"
      style={{ paddingTop: 'clamp(60px, 8vw, 100px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
    >
      <div className="max-w-2xl mx-auto">
        <p
          className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-4"
          style={{ fontFamily: 'var(--font-martian-mono)' }}
        >
          Our Story
        </p>
        <h1
          className="font-light text-[var(--color-ink)] leading-tight mb-10"
          style={{ fontFamily: 'var(--font-cormorant)', fontSize: 'var(--text-display)' }}
        >
          About Posturley
        </h1>

        <div
          className="space-y-6 text-[var(--color-ink-muted)] leading-relaxed"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          <p>
            Posturley was founded with a single conviction: that the way you hold your body shapes the quality of your life. We started because we were frustrated — frustrated by ugly, clinical-looking posture products that worked in isolation but failed in the real world of beautiful offices, standing desks, and discerning professionals.
          </p>
          <p>
            We set out to build something different. Products at the intersection of ergonomic science and elevated design. Objects you&apos;d be proud to place on your desk or wear under your shirt, because they deserve to be there.
          </p>
          <p>
            Every Posturley product is sourced through our rigorous supplier process, tested by ergonomic specialists, and iterated until it meets our standard: measurably better posture, beautifully executed.
          </p>
          <p>
            We operate globally through Shopify, fulfilling orders via our trusted partner network. Zero warehouses. Zero bloat. Pure focus on product quality and customer experience.
          </p>
        </div>
      </div>
    </div>
  );
}
