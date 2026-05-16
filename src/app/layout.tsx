import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans, Martian_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const martianMono = Martian_Mono({
  variable: '--font-martian-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Posturley — Premium Posture & Ergonomic Health Products',
    template: '%s | Posturley',
  },
  description:
    'Discover clinically-inspired posture correction and ergonomic health products. Elevate your wellbeing with Posturley.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Posturley',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${martianMono.variable} h-full`}
    >
      <body className="min-h-dvh flex flex-col bg-[var(--color-background)] text-[var(--color-ink)]">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
