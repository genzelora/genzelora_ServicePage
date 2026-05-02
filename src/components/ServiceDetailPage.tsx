import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { ServiceType } from '../types';
import { SERVICES_DATA } from '../data/servicesData';

interface ServiceDetailPageProps {
  type: ServiceType;
  onBack: () => void;
}

export const ServiceDetailPage = ({ type, onBack }: ServiceDetailPageProps) => {
  const data = SERVICES_DATA[type] || [];
  const titles = {
    software: 'Software Solutions',
    marketing: 'Marketing Strategies',
    training: 'Educational Programs'
  };

  return (
    <div className="px-12 py-24 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <button onClick={onBack} className="mb-16 flex items-center gap-3 text-white/40 hover:text-white transition-colors group text-sm font-bold uppercase tracking-widest">
          <X className="group-hover:rotate-90 transition-transform" size={18} /> Back to Services
        </button>

        <h2 className="text-6xl md:text-8xl font-extrabold text-white mb-8 tracking-tighter leading-none">{titles[type]}</h2>
        <p className="text-white/40 text-xl md:text-2xl mb-20 max-w-3xl leading-relaxed font-light">We provide different solutions to support your business growth with latest technology and design. </p>

        <div className="grid md:grid-cols-3 gap-12">
          {data.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white/5 border border-white/10 rounded-[3rem] p-10 hover:border-violet-500/50 transition-all backdrop-blur-md"
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-10 bg-white/5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{item.name}</h3>
              <p className="text-white/40 leading-relaxed text-sm">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
