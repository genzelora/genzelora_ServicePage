import React from 'react';
import { motion } from 'motion/react';

export const WhyChooseUs = () => {
  const reasons = [
    "Affordable solutions for startups and small businesses",
    "Latest technology and trend-focused development",
    "Real-time training and internship opportunities",
    "Creative + technical expertise",
    "Focus on quality and long-term growth"
  ];

  return (
    <section className="py-32 bg-zinc-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-violet-400 font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Values</p>
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter leading-none">Why Choose <br /> Genzelora?</h2>
            <p className="text-white/60 text-xl leading-relaxed font-light mb-12">
              We bring together creativity and strategy to deliver meaningful results.            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {reasons.map((reason, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                className="flex items-center gap-6 p-6 bg-white/5 rounded-3xl border border-white/10 group hover:border-violet-500/50 transition-all font-inter"
              >
                <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center text-white font-black text-sm">
                  {i + 1}
                </div>
                <p className="text-white font-bold text-lg md:text-xl tracking-tight group-hover:text-violet-400 transition-colors uppercase">{reason}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
