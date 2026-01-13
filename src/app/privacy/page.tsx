'use client';
import { Header, Footer } from '@/components/HeaderFooter';

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-4xl font-black mb-8 border-b border-indigo-500 pb-4">Privacy Policy</h1>
        <div className="space-y-6 text-slate-300">
          <section>
            <h2 className="text-xl font-bold text-indigo-400 mb-2">Data Collection</h2>
            <p>Baba Novel uses **localStorage** to save your progress locally. We do not collect or store your personal information on our servers.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-indigo-400 mb-2">External Links</h2>
            <p>Our site links to YouTube and Instagram. Please check their respective privacy policies when visiting those platforms.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
