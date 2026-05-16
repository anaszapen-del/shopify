import type { Money, Product, Cart, CartLine } from './types';

/** Format Money object → "$29.99" */
export function formatMoney({ amount, currencyCode }: Money): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(parseFloat(amount));
}

/** Check if a product has a sale price */
export function isOnSale(product: Product): boolean {
  const compareAt = product.compareAtPriceRange?.minVariantPrice?.amount;
  const current = product.priceRange.minVariantPrice.amount;
  return !!compareAt && parseFloat(compareAt) > parseFloat(current);
}

/** Calculate discount percentage */
export function discountPercent(original: string, sale: string): number {
  const o = parseFloat(original);
  const s = parseFloat(sale);
  return Math.round(((o - s) / o) * 100);
}

/** Flatten cart lines from edges */
export function flattenCartLines(cart: Cart): CartLine[] {
  return cart.lines.edges.map(({ node }) => node);
}

/** Get total item count in cart */
export function cartItemCount(cart: Cart | null): number {
  return cart?.totalQuantity ?? 0;
}

/** Build a variant lookup map from product */
export function buildVariantMap(product: Product) {
  return product.variants.edges.reduce(
    (acc, { node }) => {
      const key = node.selectedOptions
        .map((o) => `${o.name}:${o.value}`)
        .join('|');
      acc[key] = node;
      return acc;
    },
    {} as Record<string, (typeof product.variants.edges)[0]['node']>,
  );
}
