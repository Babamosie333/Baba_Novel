'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Header, Footer } from '@/components/HeaderFooter'; // Import here

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 text-center relative overflow-hidden pt-32 pb-20">
        {/* Your existing landing page content (Background div, Title, Start Button) */}
        <div className="fixed inset-0 -z-10 bg-gradient-to-br from-slate-900 via-purple-900 to-black"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <h1 className="text-6xl font-black text-white mb-8">ISEKAI REBORN</h1>
          <Link
            href="/game"
            className="inline-block px-12 py-6 bg-indigo-600 text-white text-2xl font-bold rounded-3xl"
          >
            🎮 START ADVENTURE
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
