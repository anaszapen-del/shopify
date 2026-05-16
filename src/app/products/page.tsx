import type { Metadata } from 'next';
import { getAllProducts } from '@/lib/shopify';
import ProductGrid from '@/components/product/ProductGrid';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our full range of posture correction and ergonomic health products.',
};

export default async function ProductsPage() {
  const products = await getAllProducts(48).catch(() => []);

  return (
    <div
      className="max-w-[1280px] mx-auto px-6"
      style={{ paddingTop: 'clamp(60px, 8vw, 100px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
    >
      <div className="mb-12">
        <p
          className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-3"
          style={{ fontFamily: 'var(--font-martian-mono)' }}
        >
          Catalog
        </p>
        <h1
          className="font-light text-[var(--color-ink)] leading-tight"
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'var(--text-display)',
          }}
        >
          All Products
        </h1>
        <p
          className="mt-4 text-[var(--color-ink-muted)] max-w-xl"
          style={{ fontFamily: 'var(--font-dm-sans)' }}
        >
          {products.length} product{products.length !== 1 ? 's' : ''} — precision-designed for better posture and ergonomic health.
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
