'use client';

import { useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { flattenCartLines } from '@/lib/shopify/helpers';
import CartLineComponent from '@/components/cart/CartLine';
import CartSummary from '@/components/cart/CartSummary';

export default function CartDrawer() {
  const { state, closeCart } = useCart();
  const { cart, isOpen } = state;
  const drawerRef = useRef<HTMLDivElement>(null);

  // Trap focus and handle Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    drawerRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  const lines = cart ? flattenCartLines(cart) : [];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[200] bg-[var(--color-ink)]/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        tabIndex={-1}
        className={`fixed right-0 top-0 h-full z-[300] w-full max-w-md bg-[var(--color-surface)] shadow-2xl flex flex-col outline-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]">
          <h2
            className="text-xl font-light text-[var(--color-ink)]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Your Cart
            {cart && cart.totalQuantity > 0 && (
              <span
                className="ml-2 text-sm font-mono text-[var(--color-ink-muted)]"
                style={{ fontFamily: 'var(--font-martian-mono)' }}
              >
                ({cart.totalQuantity})
              </span>
            )}
          </h2>
          <button
            onClick={closeCart}
            className="p-2 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer rounded-lg hover:bg-[var(--color-background)]"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart lines */}
        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
              <svg
                className="w-16 h-16 text-[var(--color-border)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-[var(--color-ink-muted)]">Your cart is empty.</p>
            </div>
          ) : (
            <ul aria-label="Cart items">
              {lines.map((line) => (
                <CartLineComponent key={line.id} line={line} />
              ))}
            </ul>
          )}
        </div>

        {/* Summary */}
        {cart && lines.length > 0 && (
          <div className="px-6 pb-8 pt-2">
            <CartSummary cart={cart} />
          </div>
        )}
      </div>
    </>
  );
}
