"use client";

import type { Product, ProductVariant } from "@/lib/shopify/types";
import { buildVariantMap } from "@/lib/shopify/helpers";

interface VariantSelectorProps {
  product: Product;
  selectedOptions: Record<string, string>;
  onOptionChange: (name: string, value: string) => void;
}

export default function VariantSelector({
  product,
  selectedOptions,
  onOptionChange,
}: VariantSelectorProps) {
  if (!product.options || product.options.length === 0) return null;

  const variantMap = buildVariantMap(product);

  function isOptionAvailable(name: string, value: string): boolean {
    const testOptions = { ...selectedOptions, [name]: value };
    const key = Object.entries(testOptions)
      .map(([k, v]) => `${k}:${v}`)
      .join("|");
    const variant = variantMap[key];
    return variant?.availableForSale ?? false;
  }

  // Filter out the default "Title" option that Shopify adds for single-variant products
  const options = product.options.filter(
    (opt) =>
      !(
        opt.name === "Title" &&
        opt.values.length === 1 &&
        opt.values[0] === "Default Title"
      ),
  );

  if (options.length === 0) return null;

  return (
    <div className="flex flex-col gap-5">
      {options.map((option) => (
        <div key={option.id}>
          <p
            className="text-xs uppercase tracking-widest text-[var(--color-ink-muted)] mb-3"
            style={{
              fontFamily: "var(--font-martian-mono)",
              fontSize: "0.625rem",
            }}
          >
            {option.name}
            {selectedOptions[option.name] && (
              <span className="normal-case tracking-normal text-[var(--color-ink)] ml-2">
                — {selectedOptions[option.name]}
              </span>
            )}
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={option.name}
          >
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value;
              const isAvailable = isOptionAvailable(option.name, value);

              return (
                <button
                  key={value}
                  onClick={() => onOptionChange(option.name, value)}
                  disabled={!isAvailable}
                  aria-pressed={isSelected}
                  aria-label={`${option.name}: ${value}${!isAvailable ? " (unavailable)" : ""}`}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer
                    ${
                      isSelected
                        ? "bg-[var(--color-ink)] text-white"
                        : isAvailable
                          ? "bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] hover:border-[var(--color-ink)]"
                          : "bg-[var(--color-background)] text-[var(--color-ink-muted)] border border-[var(--color-border)] cursor-not-allowed"
                    }
                  `}
                >
                  {!isAvailable && (
                    <span
                      className="absolute inset-0 flex items-center justify-center pointer-events-none"
                      aria-hidden="true"
                    >
                      <span className="absolute w-full h-px bg-[var(--color-ink-muted)] opacity-40 rotate-[-20deg]" />
                    </span>
                  )}
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
