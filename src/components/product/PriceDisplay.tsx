import type { Money } from "@/lib/shopify/types";
import { formatMoney } from "@/lib/shopify/helpers";

interface PriceDisplayProps {
  price: Money;
  compareAtPrice?: Money | null;
  className?: string;
}

export default function PriceDisplay({
  price,
  compareAtPrice,
  className = "",
}: PriceDisplayProps) {
  const onSale =
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  return (
    <span className={`flex items-baseline gap-2 ${className}`}>
      <span
        className={`font-mono tabular-nums ${
          onSale ? "text-[var(--color-mint)]" : "text-[var(--color-ink)]"
        }`}
        style={{ fontFamily: "var(--font-martian-mono)" }}
      >
        {formatMoney(price)}
      </span>
      {onSale && compareAtPrice && (
        <span
          className="font-mono tabular-nums text-[var(--color-ink-muted)] line-through text-sm"
          style={{ fontFamily: "var(--font-martian-mono)" }}
        >
          {formatMoney(compareAtPrice)}
        </span>
      )}
    </span>
  );
}
