import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/shopify/types";
import { isOnSale, discountPercent } from "@/lib/shopify/helpers";
import PriceDisplay from "./PriceDisplay";
import Badge from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isAvailable = product.variants.edges.some(
    ({ node }) => node.availableForSale,
  );

  const onSale = isOnSale(product);
  const discount =
    onSale && product.compareAtPriceRange
      ? discountPercent(
          product.compareAtPriceRange.minVariantPrice.amount,
          product.priceRange.minVariantPrice.amount,
        )
      : 0;

  const secondImage = product.images.edges[1]?.node;

  return (
    <Link
      href={`/products/${product.handle}`}
      className="product-card group block bg-[var(--color-surface)] rounded-2xl overflow-hidden"
      aria-label={`View ${product.title}`}
    >
      {/* Image container — 4:5 ratio */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
        {product.featuredImage ? (
          <>
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText ?? product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 280px"
              className="object-cover transition-opacity duration-500 group-hover:opacity-0"
              loading="lazy"
            />
            {secondImage && (
              <Image
                src={secondImage.url}
                alt={secondImage.altText ?? product.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 280px"
                className="object-cover absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                loading="lazy"
                aria-hidden="true"
              />
            )}
          </>
        ) : (
          <div className="absolute inset-0 bg-[var(--color-border)]" />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {!isAvailable && <Badge variant="out-of-stock">Out of Stock</Badge>}
          {onSale && discount > 0 && <Badge variant="sale">−{discount}%</Badge>}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3
          className="text-base font-medium text-[var(--color-ink)] mb-1 line-clamp-2 leading-snug"
          style={{ fontFamily: "var(--font-dm-sans)" }}
        >
          {product.title}
        </h3>
        <PriceDisplay
          price={product.priceRange.minVariantPrice}
          compareAtPrice={product.compareAtPriceRange?.minVariantPrice}
        />
      </div>
    </Link>
  );
}
