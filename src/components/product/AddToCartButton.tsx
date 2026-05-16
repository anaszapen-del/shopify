"use client";

import { useState, useCallback } from "react";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";

interface AddToCartButtonProps {
  variantId: string | undefined;
  availableForSale: boolean;
  productTitle: string;
}

export default function AddToCartButton({
  variantId,
  availableForSale,
  productTitle,
}: AddToCartButtonProps) {
  const { addItem, state } = useCart();
  const [toastVisible, setToastVisible] = useState(false);

  const handleAddToCart = useCallback(async () => {
    if (!variantId || !availableForSale) return;
    await addItem(variantId, 1);
    setToastVisible(true);
  }, [variantId, availableForSale, addItem]);

  const isDisabled = !variantId || !availableForSale;

  return (
    <>
      <Button
        variant="primary"
        size="lg"
        onClick={handleAddToCart}
        disabled={isDisabled}
        isLoading={state.isLoading}
        className="w-full"
        aria-label={
          !availableForSale ? "Out of stock" : `Add ${productTitle} to cart`
        }
      >
        {!availableForSale
          ? "Out of Stock"
          : !variantId
            ? "Select options"
            : "Add to Cart"}
      </Button>
      <Toast
        message={`${productTitle} added to cart`}
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
      />
    </>
  );
}
