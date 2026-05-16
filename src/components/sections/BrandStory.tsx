export default function BrandStory() {
  return (
    <section
      className="bg-[var(--color-ink)] text-white overflow-hidden"
      style={{ paddingTop: 'clamp(80px, 10vw, 160px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
      aria-label="Brand story"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p
              className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-6"
              style={{ fontFamily: 'var(--font-martian-mono)' }}
            >
              Our Mission
            </p>
            <h2
              className="font-light leading-tight mb-8"
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'var(--text-display)',
              }}
            >
              Precision-designed for the modern professional.
            </h2>
            <p
              className="text-white/70 leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              We believe that how you carry your body shapes how you carry your day. Every Posturley product is engineered at the intersection of ergonomic science and elevated design — because you shouldn&apos;t have to choose between health and aesthetics.
            </p>
            <p
              className="text-white/70 leading-relaxed"
              style={{ fontFamily: 'var(--font-dm-sans)' }}
            >
              Sourced with care, designed with intent, delivered with precision. That&apos;s the Posturley promise.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { value: '94%', label: 'Report improved posture within 4 weeks' },
              { value: '50k+', label: 'Customers across 30+ countries' },
              { value: '4.9★', label: 'Average product rating' },
              { value: '100%', label: 'Satisfaction guaranteed' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <p
                  className="text-4xl font-light text-[var(--color-mint)] mb-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-sm text-white/60 leading-snug"
                  style={{ fontFamily: 'var(--font-dm-sans)' }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
