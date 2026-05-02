import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Eye, X } from 'lucide-react';
import { REVIEWS } from '../data/reviewsData';

interface ReviewsProps {
  onContact: () => void;
}

export const Reviews = ({ onContact }: ReviewsProps) => {
  const [selectedProof, setSelectedProof] = useState<string | null>(null);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-12">
        <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-20 text-center tracking-tighter">What Clients Say</h2>
        <div className="grid md:grid-cols-3 gap-10 mb-32">
          {REVIEWS.map((rev, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="p-10 bg-white/5 border border-white/5 rounded-[3rem] relative backdrop-blur-sm shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-8">
                  {[...Array(rev.rating)].map((_, i) => <Star key={i} size={18} className="fill-violet-500 text-violet-500" />)}
                </div>
                <p className="text-white/70 text-lg mb-10 italic leading-relaxed">"{rev.text}"</p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-white font-bold text-xl tracking-tight">{rev.name}</p>
                  <p className="text-white/70 text-sm font-medium">{rev.role}</p>
                </div>
                <button
                  onClick={() => setSelectedProof(rev.proofImage)}
                  className="w-12 h-12 bg-white/10 hover:bg-violet-600 rounded-2xl flex items-center justify-center text-white/50 hover:text-white transition-all shadow-lg group"
                >
                  <Eye size={20} className="group-hover:scale-110 transition-transform" />
                </button>
              </div>
              <div className="absolute top-10 right-10 text-8xl font-serif text-white/5 select-none pointer-events-none">"</div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-center gap-8 bg-zinc-900 border border-white/5 p-16 rounded-[4rem] text-center">
          <h3 className="text-4xl font-bold text-white tracking-tighter">Ready to scale your vision?</h3>
          <p className="text-white/70 max-w-xl text-lg">Join the many who have grown with us. Let’s connect and create something amazing together</p>
          <button
            onClick={onContact}
            className="px-12 py-5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl shadow-xl transition-all uppercase tracking-widest text-xs"
          >
            Contact Us Now
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedProof(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full aspect-video bg-zinc-900 rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selectedProof} alt="Review Proof" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <button
                onClick={() => setSelectedProof(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-black/50 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors"
              >
                <X size={24} />
              </button>
              <div className="absolute bottom-6 left-6 px-6 py-2 bg-black/50 backdrop-blur-lg rounded-full">
                <span className="text-white text-xs font-bold uppercase tracking-widest leading-none">Screenshot</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
