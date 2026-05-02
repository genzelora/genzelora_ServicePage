import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WorkItem } from '../types';

interface WorkCardProps {
  item: WorkItem;
}

export const WorkCard: React.FC<WorkCardProps> = ({ item }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev + 1) % item.images.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group relative rounded-[3rem] overflow-hidden bg-white/5 border border-white/10 hover:border-violet-500/50 transition-all backdrop-blur-xl"
    >
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImgIndex}
            src={item.images[currentImgIndex]}
            alt={item.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-auto object-contain transition-all duration-700 group-hover:scale-105 block"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      </div>

      {item.images.length > 1 && (
        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button onClick={prevImg} className="w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-violet-600 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <button onClick={nextImg} className="w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-violet-600 transition-colors">
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {item.images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          {item.images.map((_: any, i: number) => (
            <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentImgIndex ? 'w-4 bg-violet-400' : 'bg-white/30'}`} />
          ))}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-10 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">

        <h3 className="text-3xl font-extrabold text-white mb-6 tracking-tighter">{item.title}</h3>
      </div>
    </motion.div>
  );
};
