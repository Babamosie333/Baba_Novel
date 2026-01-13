'use client';
import { Header, Footer } from '@/components/HeaderFooter';
import { Github, MessageSquare, ExternalLink } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto px-6 pt-32 pb-20 text-center">
        <h1 className="text-4xl font-black mb-4 tracking-tighter">Get In Touch</h1>
        <p className="text-slate-400 mb-12">Want to see more projects or collaborate? Reach out to me below!</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* GITHUB CARD */}
          <a 
            href="https://github.com/babamosie333" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-indigo-500 hover:bg-white/10 transition-all duration-300"
          >
            <Github className="w-8 h-8 text-indigo-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold mb-2 flex items-center justify-center gap-2">
              GitHub <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-sm text-slate-400">@babamosie333</p>
          </a>

          {/* INSTAGRAM CARD */}
          <a 
            href="https://instagram.com/vikram14052006" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-indigo-500 hover:bg-white/10 transition-all duration-300"
          >
            <MessageSquare className="w-8 h-8 text-indigo-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-bold mb-2 flex items-center justify-center gap-2">
              Instagram <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h3>
            <p className="text-sm text-slate-400">DM me for fast replies!</p>
          </a>
        </div>
        
        <div className="mt-12 p-8 bg-indigo-600/10 rounded-2xl border border-indigo-600/20">
          <p className="text-slate-300 mb-4 font-medium italic italic">Learning more and more, one project at a time.</p>
          <a href="https://youtube.com/@DevBabaMosie" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-3 bg-red-600 hover:bg-red-500 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20">
            Visit DevBabaMosie on YouTube
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
