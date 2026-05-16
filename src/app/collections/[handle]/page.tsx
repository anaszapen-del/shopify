import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollectionByHandle, getAllCollections } from "@/lib/shopify";
import ProductGrid from "@/components/product/ProductGrid";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  try {
    const collections = await getAllCollections();
    return collections.map((c) => ({ handle: c.handle }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { handle } = await params;
  if (handle === "all") {
    return {
      title: "All Collections",
      description: "Browse all Posturley collections.",
    };
  }
  const collection = await getCollectionByHandle(handle);
  if (!collection) return {};
  return {
    title: collection.title,
    description:
      collection.description ?? `Shop the ${collection.title} collection.`,
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { handle } = await params;

  // "all" is a virtual collection that shows all products
  if (handle === "all") {
    const { getAllProducts } = await import("@/lib/shopify");
    const products = await getAllProducts(48);
    return (
      <div
        className="max-w-[1280px] mx-auto px-6"
        style={{
          paddingTop: "clamp(60px, 8vw, 100px)",
          paddingBottom: "clamp(80px, 10vw, 160px)",
        }}
      >
        <div className="mb-12">
          <p
            className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-3"
            style={{ fontFamily: "var(--font-martian-mono)" }}
          >
            All Collections
          </p>
          <h1
            className="font-light text-[var(--color-ink)] leading-tight"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "var(--text-display)",
            }}
          >
            Everything
          </h1>
        </div>
        <ProductGrid products={products} />
      </div>
    );
  }

  const collection = await getCollectionByHandle(handle, 24);
  if (!collection) notFound();

  const products = collection.products?.edges?.map(({ node }) => node) ?? [];

  return (
    <div
      className="max-w-[1280px] mx-auto px-6"
      style={{
        paddingTop: "clamp(60px, 8vw, 100px)",
        paddingBottom: "clamp(80px, 10vw, 160px)",
      }}
    >
      <div className="mb-12">
        <p
          className="text-[0.625rem] uppercase tracking-[0.25em] text-[var(--color-mint)] mb-3"
          style={{ fontFamily: "var(--font-martian-mono)" }}
        >
          Collection
        </p>
        <h1
          className="font-light text-[var(--color-ink)] leading-tight mb-4"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "var(--text-display)",
          }}
        >
          {collection.title}
        </h1>
        {collection.description && (
          <p
            className="text-[var(--color-ink-muted)] max-w-xl"
            style={{ fontFamily: "var(--font-dm-sans)" }}
          >
            {collection.description}
          </p>
        )}
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
