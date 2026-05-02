import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORK_ITEMS } from '../data/workData';
import { WorkCard } from './WorkCard';

interface WorkSectionProps {
  onContact: () => void;
}

export const WorkSection = ({ onContact }: WorkSectionProps) => {
  return (
    <section className="py-24 bg-zinc-950 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter">Our Portfolio</h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto mb-12">Explore our recent work and projects delivered for our clients</p>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mb-32">
          <AnimatePresence mode="popLayout">
            {WORK_ITEMS.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex flex-col items-center gap-8 bg-zinc-900 border border-white/5 p-16 rounded-[4rem] text-center">
          <h3 className="text-4xl font-bold text-white tracking-tighter">Have a project in mind?</h3>
          <p className="text-white/70 max-w-xl text-lg">Let's discuss how we can bring your next big idea to life with our expert team.</p>
          <button
            onClick={onContact}
            className="px-12 py-5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl shadow-xl transition-all uppercase tracking-widest text-xs"
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
};
