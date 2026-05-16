"use client";

import Image from "next/image";
import Link from "next/link";
import type { CartLine as CartLineType } from "@/lib/shopify/types";
import { formatMoney } from "@/lib/shopify/helpers";
import { useCart } from "@/context/CartContext";

interface CartLineProps {
  line: CartLineType;
}

export default function CartLine({ line }: CartLineProps) {
  const { updateItem, removeItem } = useCart();
  const { merchandise, quantity, cost } = line;

  const handleQuantityChange = async (newQty: number) => {
    if (newQty < 1) {
      await removeItem(line.id);
    } else {
      await updateItem(line.id, newQty);
    }
  };

  return (
    <li className="flex gap-4 py-4 border-b border-[var(--color-border)]">
      {/* Product image */}
      <Link
        href={`/products/${merchandise.product.handle}`}
        className="shrink-0 rounded-xl overflow-hidden bg-[var(--color-background)] w-20 h-20"
      >
        {merchandise.product.featuredImage && (
          <Image
            src={merchandise.product.featuredImage.url}
            alt={
              merchandise.product.featuredImage.altText ??
              merchandise.product.title
            }
            width={80}
            height={80}
            className="w-full h-full object-cover"
          />
        )}
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/products/${merchandise.product.handle}`}
          className="text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-mint)] transition-colors line-clamp-2 leading-snug"
        >
          {merchandise.product.title}
        </Link>

        {/* Variant options */}
        {merchandise.selectedOptions.map((opt) => (
          <p
            key={opt.name}
            className="text-xs text-[var(--color-ink-muted)] mt-0.5"
            style={{ fontFamily: "var(--font-martian-mono)" }}
          >
            {opt.name}: {opt.value}
          </p>
        ))}

        {/* Price + quantity controls */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 border border-[var(--color-border)] rounded-lg">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
              aria-label="Decrease quantity"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 12H4"
                />
              </svg>
            </button>
            <span
              className="text-sm font-mono w-6 text-center tabular-nums"
              aria-label={`Quantity: ${quantity}`}
            >
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
              aria-label="Increase quantity"
            >
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </button>
          </div>
          <span
            className="text-sm font-mono tabular-nums text-[var(--color-ink)]"
            style={{ fontFamily: "var(--font-martian-mono)" }}
          >
            {formatMoney(cost.totalAmount)}
          </span>
        </div>
      </div>

      {/* Remove */}
      <button
        onClick={() => removeItem(line.id)}
        className="self-start mt-0.5 text-[var(--color-ink-muted)] hover:text-[var(--color-error)] transition-colors cursor-pointer p-1"
        aria-label={`Remove ${merchandise.product.title} from cart`}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </li>
  );
}
