'use client';

import { useState, useMemo } from 'react';
import type { Product } from '@/lib/shopify/types';
import { buildVariantMap } from '@/lib/shopify/helpers';
import ProductGallery from '@/components/product/ProductGallery';
import VariantSelector from '@/components/product/VariantSelector';
import PriceDisplay from '@/components/product/PriceDisplay';
import AddToCartButton from '@/components/product/AddToCartButton';
import Badge from '@/components/ui/Badge';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  // Initialize selected options from first available variant
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const opts: Record<string, string> = {};
    const firstVariant = product.variants.edges[0]?.node;
    if (firstVariant) {
      firstVariant.selectedOptions.forEach(({ name, value }) => {
        opts[name] = value;
      });
    }
    return opts;
  });

  const variantMap = buildVariantMap(product);

  const selectedVariant = useMemo(() => {
    const key = Object.entries(selectedOptions)
      .map(([k, v]) => `${k}:${v}`)
      .join('|');
    return variantMap[key] ?? product.variants.edges[0]?.node;
  }, [selectedOptions, variantMap, product.variants.edges]);

  const images = product.images.edges.map(({ node }) => node);

  const handleOptionChange = (name: string, value: string) => {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
      {/* Gallery */}
      <ProductGallery images={images} title={product.title} />

      {/* Info */}
      <div className="flex flex-col gap-6">
        {/* Badges */}
        <div className="flex gap-2 flex-wrap">
          {!selectedVariant?.availableForSale && (
            <Badge variant="out-of-stock">Out of Stock</Badge>
          )}
          {product.tags.includes('new') && <Badge variant="new">New</Badge>}
        </div>

        {/* Title */}
        <h1
          className="font-light text-[var(--color-ink)] leading-tight"
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: 'var(--text-title)',
          }}
        >
          {product.title}
        </h1>

        {/* Price */}
        <PriceDisplay
          price={selectedVariant?.price ?? product.priceRange.minVariantPrice}
          compareAtPrice={selectedVariant?.compareAtPrice}
          className="text-lg"
        />

        {/* Divider */}
        <div className="border-t border-[var(--color-border)]" />

        {/* Variants */}
        <VariantSelector
          product={product}
          selectedOptions={selectedOptions}
          onOptionChange={handleOptionChange}
        />

        {/* Add to cart */}
        <AddToCartButton
          variantId={selectedVariant?.id}
          availableForSale={selectedVariant?.availableForSale ?? false}
          productTitle={product.title}
        />

        {/* Divider */}
        <div className="border-t border-[var(--color-border)]" />

        {/* Description */}
        {product.descriptionHtml ? (
          <div
            className="prose prose-sm text-[var(--color-ink-muted)] leading-relaxed max-w-none"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />
        ) : (
          <p
            className="text-[var(--color-ink-muted)] leading-relaxed"
            style={{ fontFamily: 'var(--font-dm-sans)' }}
          >
            {product.description}
          </p>
        )}
      </div>
    </div>
  );
}
