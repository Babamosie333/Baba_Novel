'use client';
import Link from 'next/link';
import { Youtube, Instagram, BookOpen } from 'lucide-react';

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* LOGO SECTION - BABA NOVEL */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-indigo-500/20">
            <BookOpen className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-white leading-none">
              BABA<span className="text-indigo-500">NOVEL</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-0.5">Isekai Edition</span>
          </div>
        </Link>
        
        {/* NAVIGATION LINKS */}
        <nav className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-sm font-bold text-slate-300 hover:text-white transition-all">Home</Link>
          <Link href="/game" className="text-sm font-bold text-slate-300 hover:text-white transition-all">Play Game</Link>
          <Link href="/contact" className="text-sm font-bold text-slate-300 hover:text-white transition-all">Contact</Link>
          <Link href="/privacy" className="text-sm font-bold text-slate-300 hover:text-white transition-all">Privacy</Link>
        </nav>

        {/* SOCIAL ICONS (UPDATED) */}
        <div className="flex items-center gap-3">
          <a href="https://youtube.com/@DevBabaMosie" target="_blank" className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-red-500 hover:bg-white/10 transition-all">
            <Youtube className="w-5 h-5" />
          </a>
          <a href="https://instagram.com/vikram14052006" target="_blank" className="p-2.5 bg-white/5 rounded-full text-slate-400 hover:text-pink-500 hover:bg-white/10 transition-all">
            <Instagram className="w-5 h-5" />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="relative z-10 w-full bg-black/60 backdrop-blur-2xl border-t border-white/10 py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 justify-between items-center gap-10">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <BookOpen className="text-indigo-500 w-5 h-5" />
            <span className="text-lg font-black text-white tracking-tighter uppercase">Baba Novel</span>
          </div>
          <p className="text-slate-400 text-sm font-medium">© 2026 Baba Novel. Developed by <span className="text-indigo-400 font-bold">Vikram Singh</span>.</p>
          <p className="text-slate-500 text-xs mt-1 uppercase tracking-widest font-bold">BCA Student Project</p>
        </div>
        
        <div className="flex justify-center md:justify-end gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Quick Links</span>
            <Link href="/" className="text-xs text-slate-300 hover:text-indigo-400 transition-colors">Home</Link>
            <Link href="/game" className="text-xs text-slate-300 hover:text-indigo-400 transition-colors">Game</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Support</span>
            <Link href="/privacy" className="text-xs text-slate-300 hover:text-indigo-400 transition-colors">Privacy</Link>
            <Link href="/contact" className="text-xs text-slate-300 hover:text-indigo-400 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
