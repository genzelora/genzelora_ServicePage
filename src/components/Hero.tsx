import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

export const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black px-12">
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-violet-900/20 rounded-full blur-[140px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-900/15 rounded-full blur-[140px]" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-violet-400 leading-[1.1]">
            Build Your DigitalFuture <br className="hidden md:block" /> with Genzelora
          </h1>
          <p className="text-white/70 text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            We offer a blend of digital solutions, creative design, and skill-based training to help businesses build strong brands and individuals achieve success.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onNavigate('services')}
              className="px-10 py-5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_40px_rgba(124,58,237,0.3)] flex items-center justify-center gap-3 group text-lg"
            >
              Our Services <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-10 py-5 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-2xl transition-all flex items-center justify-center text-lg"
            >
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
