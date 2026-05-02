import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Code2, Rocket, Users } from 'lucide-react';
import { ServiceType } from '../types';
import softwareImg from '../image/software.png';
import marketingImg from '../image/marketing.png';
import trainingImg from '../image/training.png';

interface HomeServicesProps {
  onExplore: (type: ServiceType) => void;
  onSeeAll: () => void;
  onContact: () => void;
}

export const HomeServices = ({ onExplore, onSeeAll, onContact }: HomeServicesProps) => {
  const services = [
    {
      id: 'software' as ServiceType,
      title: 'Software Services',
      desc: 'Scalable architectures and robust backend systems built for performance.',
      icon: <Code2 className="text-violet-400" size={32} />,
      image: softwareImg
    },
    {
      id: 'marketing' as ServiceType,
      title: 'Digital Marketing',
      desc: 'Data-driven campaigns that amplify reach and maximize conversion rates.',
      icon: <Rocket className="text-purple-400" size={32} />,
      image: marketingImg
    },
    {
      id: 'training' as ServiceType,
      title: 'Skill Training',
      desc: 'Upskilling the next generation with hands-on industrial training programs.',
      icon: <Users className="text-indigo-400" size={32} />,
      image: trainingImg
    }
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-24">
          <p className="text-violet-400 font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Our Expertise</p>
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter">Our Services</h2>
          <p className="text-white/60 text-xl max-w-2xl mx-auto font-light">Transforming ideas into digital reality with precision and care.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[3rem] bg-zinc-900/50 border border-white/10 hover:border-violet-500/30 transition-all backdrop-blur-xl group relative overflow-hidden"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:border-violet-500/50 group-hover:bg-white/5 transition-all duration-500`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{service.title}</h3>
              <p className="text-white/50 mb-8 leading-relaxed font-light">{service.desc}</p>
              <button
                onClick={() => onExplore(service.id)}
                className="flex items-center gap-2 text-violet-400 font-bold uppercase tracking-widest text-[10px] group-hover:text-white transition-colors"
              >
                View Details <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
            <button
              onClick={onSeeAll}
              className="px-10 py-4 bg-white/5 hover:bg-violet-600 text-white rounded-2xl text-xs font-bold uppercase tracking-widest transition-all border border-white/10"
            >
              Explore All Services
            </button>
        </div>
      </div>
    </section>
  );
};
