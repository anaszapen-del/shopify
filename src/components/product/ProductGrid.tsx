import type { Product } from "@/lib/shopify/types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  title?: string;
}

export default function ProductGrid({ products, title }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-20 text-[var(--color-ink-muted)]">
        <p className="text-lg">No products found.</p>
      </div>
    );
  }

  return (
    <section aria-label={title ?? "Products"}>
      {title && (
        <h2
          className="mb-8 text-[var(--text-title)] font-light text-[var(--color-ink)] leading-tight"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {title}
        </h2>
      )}
      <ul
        className="grid gap-6"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        }}
        role="list"
      >
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
