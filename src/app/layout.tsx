import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/HeaderFooter';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Baba Novel - Isekai Reborn',
    template: '%s | Baba Novel'
  },
  description: 'Reincarnate into Eldoria and make choices that shape your destiny! A Next.js 15 Isekai Visual Novel Adventure.',
  
  // WhatsApp & Social Media Optimized Open Graph
  openGraph: {
    title: '🎮 Baba Novel: Isekai Reborn',
    description: 'Choose your adventure in this immersive 127-scene visual novel! Level up, make decisions, and become a legend.',
    url: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://babanovel.vercel.app',
    siteName: 'Baba Novel',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Baba Novel Isekai Adventure Game',
        type: 'image/jpeg'
      },
      {
        url: '/og-image-square.jpg', // WhatsApp Square Fix
        width: 400,
        height: 400,
        alt: 'Baba Novel Game Preview',
        type: 'image/jpeg'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },

  // Twitter Card (for X/Twitter)
  twitter: {
    card: 'summary_large_image',
    title: 'Baba Novel: Isekai Reborn',
    description: '127 scenes. Infinite choices. One legend.',
    images: ['/og-image.jpg']
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Additional WhatsApp fixes */}
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:image:alt" content="Baba Novel Isekai Adventure Game" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
