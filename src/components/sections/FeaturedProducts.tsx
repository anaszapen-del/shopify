import Link from 'next/link';
import type { Product } from '@/lib/shopify/types';
import ProductCard from '@/components/product/ProductCard';

interface FeaturedProductsProps {
  products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (products.length === 0) return null;

  return (
    <section
      className="max-w-[1280px] mx-auto px-6"
      style={{ paddingTop: 'clamp(80px, 10vw, 160px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
      aria-label="Featured products"
    >
      <div className="flex items-end justify-between mb-12 gap-6">
        <div>
          <p
            className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-3"
            style={{ fontFamily: 'var(--font-martian-mono)' }}
          >
            Best Sellers
          </p>
          <h2
            className="font-light text-[var(--color-ink)] leading-tight"
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'var(--text-display)',
            }}
          >
            Featured Products
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden sm:inline-flex items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors shrink-0"
        >
          View all
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <ul
        className="grid gap-6"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}
        role="list"
      >
        {products.slice(0, 4).map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <div className="mt-10 sm:hidden text-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors"
        >
          View all products
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
