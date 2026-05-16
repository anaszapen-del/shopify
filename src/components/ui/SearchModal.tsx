'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { predictiveSearch } from '@/lib/shopify/index';
import { formatMoney } from '@/lib/shopify/helpers';
import type { Product, Collection } from '@/lib/shopify/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setProducts([]);
      setCollections([]);
      return;
    }
    setIsLoading(true);
    try {
      const results = await predictiveSearch(q);
      setProducts(results.products ?? []);
      setCollections(results.collections ?? []);
    } catch {
      // silently fail on search errors
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setQuery(val);
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => search(val), 300);
    },
    [search],
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setProducts([]);
      setCollections([]);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasResults = products.length > 0 || collections.length > 0;

  return (
    <div
      className="fixed inset-0 z-[900] flex items-start justify-center pt-[10vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[var(--color-ink)]/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative w-full max-w-2xl bg-[var(--color-surface)] rounded-2xl shadow-2xl overflow-hidden animate-in">
        {/* Search input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--color-border)]">
          <svg
            className="w-5 h-5 text-[var(--color-ink-muted)] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
            />
          </svg>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search products…"
            value={query}
            onChange={handleChange}
            className="flex-1 bg-transparent text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] text-base outline-none"
            aria-label="Search products"
          />
          {isLoading && (
            <svg
              className="animate-spin w-4 h-4 text-[var(--color-mint)]"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          )}
          <button
            onClick={onClose}
            className="text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer p-1"
            aria-label="Close search"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Results */}
        {hasResults && (
          <div className="max-h-[60vh] overflow-y-auto">
            {products.length > 0 && (
              <div className="p-4">
                <p
                  className="text-[0.625rem] uppercase tracking-widest text-[var(--color-ink-muted)] font-mono mb-3"
                  style={{ fontFamily: 'var(--font-martian-mono)' }}
                >
                  Products
                </p>
                <ul role="listbox">
                  {products.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/products/${product.handle}`}
                        onClick={onClose}
                        className="flex items-center gap-4 p-3 rounded-xl hover:bg-[var(--color-mint-pale)] transition-colors group"
                      >
                        {product.featuredImage && (
                          <div className="w-14 h-14 rounded-lg overflow-hidden bg-[var(--color-background)] shrink-0">
                            <Image
                              src={product.featuredImage.url}
                              alt={product.featuredImage.altText ?? product.title}
                              width={56}
                              height={56}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[var(--color-ink)] truncate">
                            {product.title}
                          </p>
                          <p className="text-sm text-[var(--color-mint)] font-mono mt-0.5">
                            {formatMoney(product.priceRange.minVariantPrice)}
                          </p>
                        </div>
                        <svg
                          className="w-4 h-4 text-[var(--color-ink-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {collections.length > 0 && (
              <div className="px-4 pb-4 border-t border-[var(--color-border)] pt-4">
                <p
                  className="text-[0.625rem] uppercase tracking-widest text-[var(--color-ink-muted)] font-mono mb-3"
                  style={{ fontFamily: 'var(--font-martian-mono)' }}
                >
                  Collections
                </p>
                <ul>
                  {collections.map((collection) => (
                    <li key={collection.id}>
                      <Link
                        href={`/collections/${collection.handle}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--color-mint-pale)] transition-colors"
                      >
                        <svg
                          className="w-5 h-5 text-[var(--color-mint)] shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                        <span className="text-sm font-medium text-[var(--color-ink)]">
                          {collection.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Empty state */}
        {query.length >= 2 && !hasResults && !isLoading && (
          <div className="px-5 py-10 text-center text-[var(--color-ink-muted)]">
            <p className="text-sm">No results for &ldquo;{query}&rdquo;</p>
          </div>
        )}
      </div>
    </div>
  );
}
