'use client';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react'; // Import icons later

interface Props {
  label: string;
  icon: string;
  onClick: () => void;
}

export default function MainButton({ label, icon, onClick }: Props) {
  return (
    <motion.button
      onClick={onClick}
      className="flex-1 min-w-0 px-6 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-red-500 hover:to-orange-500 text-white font-bold rounded-2xl shadow-2xl backdrop-blur-sm border border-white/20 min-h-[60px] text-base sm:text-lg flex items-center justify-center gap-3 transition-all duration-300"
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
      whileTap={{ scale: 0.98 }}
    >
      <span className="text-2xl">{icon}</span>
      <span className="truncate">{label}</span>
    </motion.button>
  );
}
