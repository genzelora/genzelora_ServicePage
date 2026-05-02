import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Code2, Rocket, Users } from 'lucide-react';
import { ServiceType } from '../types';
import softwareImg from '../image/software.png';
import marketingImg from '../image/marketing.png';
import trainingImg from '../image/training.png';

interface ServicesProps {
  onExplore: (type: ServiceType) => void;
  onContact: () => void;
}

export const Services = ({ onExplore, onContact }: ServicesProps) => {
  const services = [
    {
      id: 'software' as ServiceType,
      title: 'Software Services',
      desc: 'Scalable architectures and robust backend systems built for performance and high-level enterprise needs. We focus on reliability and security.',
      icon: <Code2 className="text-violet-400" size={32} />,
      image: softwareImg
    },
    {
      id: 'marketing' as ServiceType,
      title: 'Digital Marketing',
      desc: 'Data-driven campaigns that amplify reach and maximize conversion rates across all digital platforms. Impactful strategy meets execution.',
      icon: <Rocket className="text-purple-400" size={32} />,
      image: marketingImg
    },
    {
      id: 'training' as ServiceType,
      title: 'Skill Training',
      desc: 'Upskilling the next generation with hands-on industrial training programs and specialized workshops. Bridging the talent gap globally.',
      icon: <Users className="text-indigo-400" size={32} />,
      image: trainingImg
    }
  ];

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="text-center mb-32">
          <p className="text-violet-400 font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Our Services</p>
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter">Core Services</h2>
        </div>

        <div className="relative">
          <div className="space-y-32 md:space-y-48">
            {services.map((service, i) => (
              <div key={service.id} className={`flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''} relative`}>
                {/* Content Side */}
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 1 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full md:w-[45%]"
                >
                  <div className={`p-10 rounded-[3rem] bg-zinc-900/50 border border-white/10 hover:border-violet-500/30 transition-all backdrop-blur-xl group relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/5 blur-[60px] pointer-events-none" />
                    <div className="flex items-center gap-6 mb-8">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-violet-500/50 group-hover:bg-white/5 transition-all duration-500`}>
                        {service.icon}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{service.title}</h3>
                    </div>
                    <p className="text-white/60 text-lg md:text-xl mb-10 leading-relaxed font-light">{service.desc}</p>
                    <button
                      onClick={() => onExplore(service.id)}
                      className="px-8 py-4 bg-white/5 hover:bg-violet-600 text-white rounded-2xl text-sm font-bold uppercase tracking-widest transition-all border border-white/10 flex items-center gap-3 group-hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]"
                    >
                      Explore Details <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>

                {/* Image Side */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: i % 2 === 1 ? 50 : -50 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full md:w-[45%]"
                >
                  <div className="relative aspect-video rounded-[3rem] overflow-hidden border border-white/10 group shadow-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />

                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-40 flex flex-col items-center gap-8 bg-zinc-900/50 border border-white/5 p-16 rounded-[4rem] text-center">
          <h3 className="text-4xl font-bold text-white tracking-tighter">Ready to scale your vision?</h3>
          <p className="text-white/70 max-w-xl text-lg">We are waiting to help you reach your goals with our cutting-edge technology and strategy.</p>
          <button
            onClick={onContact}
            className="px-12 py-5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl shadow-xl transition-all uppercase tracking-widest text-xs"
          >
            Start a Conversation
          </button>
        </div>
      </div>
    </section>
  );
};
