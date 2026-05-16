"use client";

import { useState } from "react";
import Image from "next/image";
import type { ShopifyImage } from "@/lib/shopify/types";

interface ProductGalleryProps {
  images: ShopifyImage[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  const active = images[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative w-full overflow-hidden rounded-2xl bg-[var(--color-border)]"
        style={{ aspectRatio: "4/5" }}
      >
        <Image
          src={active.url}
          alt={active.altText ?? title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority={activeIndex === 0}
        />
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div
          className="flex gap-3 overflow-x-auto pb-1"
          role="list"
          aria-label="Product images"
        >
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`relative shrink-0 w-20 overflow-hidden rounded-xl cursor-pointer transition-all duration-200 ${
                i === activeIndex
                  ? "ring-2 ring-[var(--color-mint)] ring-offset-2"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ aspectRatio: "1/1" }}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-pressed={i === activeIndex}
            >
              <Image
                src={img.url}
                alt={img.altText ?? `${title} view ${i + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
