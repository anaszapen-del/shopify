import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-ink)] text-white mt-auto" role="contentinfo">
      <div
        className="max-w-[1280px] mx-auto px-6"
        style={{ paddingTop: 'clamp(60px, 8vw, 100px)', paddingBottom: 'clamp(40px, 5vw, 60px)' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="md:col-span-2">
            <p
              className="text-2xl font-light tracking-widest uppercase mb-4"
              style={{ fontFamily: 'var(--font-cormorant)', letterSpacing: '0.25em' }}
            >
              Posturley
            </p>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Premium posture correction and ergonomic health products. Built for the body that works hard.
            </p>
          </div>

          {/* Shop */}
          <nav aria-label="Shop navigation">
            <p
              className="text-[0.625rem] uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: 'var(--font-martian-mono)' }}
            >
              Shop
            </p>
            <ul className="space-y-3" role="list">
              {[
                { label: 'All Products', href: '/products' },
                { label: 'Collections', href: '/collections/all' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Info */}
          <nav aria-label="Company navigation">
            <p
              className="text-[0.625rem] uppercase tracking-widest text-white/40 mb-4"
              style={{ fontFamily: 'var(--font-martian-mono)' }}
            >
              Company
            </p>
            <ul className="space-y-3" role="list">
              {[
                { label: 'About', href: '/about' },
                { label: 'FAQ', href: '/faq' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40" style={{ fontFamily: 'var(--font-martian-mono)' }}>
            © {year} Posturley. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Powered by Shopify
          </p>
        </div>
      </div>
    </footer>
  );
}
