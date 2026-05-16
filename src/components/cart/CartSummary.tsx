import type { Cart } from "@/lib/shopify/types";
import { formatMoney, flattenCartLines } from "@/lib/shopify/helpers";

interface CartSummaryProps {
  cart: Cart;
}

export default function CartSummary({ cart }: CartSummaryProps) {
  const lineCount = flattenCartLines(cart).length;

  return (
    <div className="border-t border-[var(--color-border)] pt-5 space-y-3">
      <div className="flex justify-between text-sm text-[var(--color-ink-muted)]">
        <span>
          Subtotal
          <span className="ml-1 text-[var(--color-ink-muted)]">
            ({lineCount} {lineCount === 1 ? "item" : "items"})
          </span>
        </span>
        <span
          className="font-mono tabular-nums text-[var(--color-ink)]"
          style={{ fontFamily: "var(--font-martian-mono)" }}
        >
          {formatMoney(cart.cost.subtotalAmount)}
        </span>
      </div>
      <p className="text-xs text-[var(--color-ink-muted)]">
        Shipping & taxes calculated at checkout.
      </p>
      <a
        href={cart.checkoutUrl}
        className="
          btn-primary block w-full text-center
          bg-[var(--color-ink)] text-white
          py-4 rounded-xl font-medium text-sm tracking-wide
          transition-all duration-200
          hover:bg-[var(--color-mint-dark)]
          active:scale-[0.98]
        "
      >
        Checkout
      </a>
    </div>
  );
}
