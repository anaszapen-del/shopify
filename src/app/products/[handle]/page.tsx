import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProducts, getProductByHandle } from '@/lib/shopify';
import ProductDetailClient from './ProductDetailClient';

export const revalidate = 60;

interface PageProps {
  params: Promise<{ handle: string }>;
}

export async function generateStaticParams() {
  try {
    const products = await getAllProducts(48);
    return products.map((p) => ({ handle: p.handle }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProductByHandle(handle);
  if (!product) return {};
  return {
    title: product.seo?.title ?? product.title,
    description: product.seo?.description ?? product.description,
    openGraph: {
      images: product.featuredImage
        ? [{ url: product.featuredImage.url, alt: product.featuredImage.altText ?? product.title }]
        : [],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) notFound();

  return (
    <div
      className="max-w-[1280px] mx-auto px-6"
      style={{ paddingTop: 'clamp(60px, 8vw, 100px)', paddingBottom: 'clamp(80px, 10vw, 160px)' }}
    >
      <ProductDetailClient product={product} />
    </div>
  );
}
