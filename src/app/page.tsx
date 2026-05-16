import { getAllProducts } from '@/lib/shopify';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import BrandStory from '@/components/sections/BrandStory';
import SocialProof from '@/components/sections/SocialProof';

export const revalidate = 60;

export default async function HomePage() {
  const products = await getAllProducts(8).catch(() => []);

  return (
    <>
      <HeroSection />
      <FeaturedProducts products={products} />
      <BrandStory />
      <SocialProof />
    </>
  );
}
