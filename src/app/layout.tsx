import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Isekai Reborn',
  description: 'Reincarnated adventure visual novel',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased bg-gradient-to-br from-slate-900 via-purple-900 to-black min-h-screen overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
