import React from 'react';
import { motion } from 'motion/react';

export const StatsSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-12 py-24 border-t border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-center">
        {[
          { label: 'Success Rate', val: '98%' },
          { label: 'Projects Done', val: '15+' },
          { label: 'Client Satisfaction', val: '98%' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1, color: '#a78bfa' }}
            className="cursor-default"
          >
            <p className="text-white/80 hover:text-inherit text-4xl md:text-5xl font-extrabold mb-2 tracking-tighter transition-colors">{stat.val}</p>
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
