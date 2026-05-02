import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../types';
import aboutImg from '../image/about.png';

interface AboutProps {
    onNavigate: (page: Page) => void;
}

export const About = ({ onNavigate }: AboutProps) => {
    return (
        <section className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-12">
                <div className="grid md:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10">
                            <img
                                src={aboutImg}
                                alt="Team Working"
                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                    >
                        <p className="text-violet-400 font-bold uppercase tracking-[0.3em] text-xs mb-6">Who We Are</p>
                        <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-10 tracking-tighter leading-[1.1]">We build Bridges between Dreams and Reality</h2>
                        <p className="text-white/70 text-xl leading-relaxed mb-8">
                            Genzelora is a versatile service-based company focused on delivering innovative solutions and creative services that support business growth and development. We help brands build a strong presence through modern approaches, impactful visuals, and effective strategies </p>
                        <p className="text-white/70 text-xl leading-relaxed mb-12">
                            We are also committed to empowering individuals through practical learning and real-world experiences, helping them build confidence and career-ready skills. By combining creativity, strategy, and expertise, we turn ideas into meaningful and lasting results                        </p>
                        <button
                            onClick={() => onNavigate('contact')}
                            className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl transition-all shadow-lg"
                        >
                            Talk to Us
                        </button>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-3 gap-12 items-start border-t border-white/10 pt-32">
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                        className="space-y-6 p-8 rounded-[2.5rem] border border-transparent hover:border-violet-500/30 transition-all cursor-default"
                    >
                        <p className="text-violet-400 font-bold uppercase tracking-widest text-xs font-inter">What We Do</p>
                        <p className="text-white/60 leading-relaxed font-light italic">
                            At Genzelora, we deliver versatile solutions that support business growth and individual development. We focus on creating impactful, modern, and practical results tailored to each client’s needs, while also offering hands-on learning experiences to build real-world skills and confidence                        </p>
                    </motion.div>
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                        className="space-y-6 bg-white/5 p-12 rounded-[3rem] border border-white/10 hover:border-violet-500/50 transition-all cursor-default shadow-xl"
                    >
                        <p className="text-purple-400 font-bold uppercase tracking-widest text-xs font-inter">Our Mission</p>
                        <p className="text-white/60 leading-relaxed">
                            To become a trusted and leading brand known for creative solutions, business excellence, and meaningful learning experiences
                        </p>
                    </motion.div>
                    <motion.div
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                        className="space-y-6 p-8 rounded-[2.5rem] border border-transparent hover:border-violet-500/30 transition-all cursor-default"
                    >
                        <p className="text-indigo-400 font-bold uppercase tracking-widest text-xs font-inter">Our Vision</p>
                        <p className="text-white/60 leading-relaxed font-light italic">
                            "A world where technology serves humanity seamlessly, breaking down barriers and unlocking infinite potential."
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
