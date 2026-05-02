import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Phone, Users, Send, MessageCircle, Globe, ArrowRight, HeartHandshake, Github, Instagram, Linkedin } from 'lucide-react';

export const Contact = () => {
  const [interest, setInterest] = useState("Software Development");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    otherTopic: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "919597816561";
    const text = `*New Project Proposal*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Interest:* ${interest}${interest === 'Other' ? ` (${formData.otherTopic})` : ''}%0A*Message:* ${formData.message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 bg-black px-6 md:px-12 relative overflow-hidden font-display">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32 items-start">

          {/* Left Column: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
                Let's Build <br /> Something <span className="text-violet-500">Epic</span>
              </h2>
              <p className="text-white/60 text-xl md:text-2xl leading-relaxed font-light max-w-xl mb-12">
                Enhance your brand with our customized solutions and training programs crafted for growth, creativity, and lasting impact
              </p>

              <div className="flex gap-6">
                {[
                  { icon: <Instagram size={24} />, href: "https://www.instagram.com/genzelora/?hl=en", label: "Instagram" },
                  { icon: <Github size={24} />, href: "https://github.com/genzelora", label: "GitHub" },
                  { icon: <Linkedin size={24} />, href: "#", label: "LinkedIn" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-white/50 hover:text-violet-400 hover:border-violet-500/50 transition-all group relative"
                  >
                    {social.icon}
                    <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold uppercase tracking-widest text-violet-400 whitespace-nowrap">
                      {social.label}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-zinc-900/50 border border-white/10 p-10 md:p-12 rounded-[4rem] backdrop-blur-xl relative">


              <h3 className="text-3xl font-bold text-white mb-10 tracking-tight">Send a Proposal</h3>

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block ml-2 font-inter">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500/50 transition-all placeholder:text-white/10 text-lg hover:bg-white/10 font-inter"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block ml-2 font-inter">Work Email</label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500/50 transition-all placeholder:text-white/10 text-lg hover:bg-white/10 font-inter"
                    placeholder="xyz@example.com"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block ml-2 font-inter">Select your service</label>
                  <div className="relative">
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white/80 focus:outline-none focus:border-violet-500/50 transition-all text-lg hover:bg-white/10 appearance-none cursor-pointer font-inter"
                    >
                      <option className="bg-zinc-900" value="Software Development">Software Development</option>
                      <option className="bg-zinc-900" value="Digital Marketing">Digital Marketing</option>
                      <option className="bg-zinc-900" value="Industrial Training">Industrial Training</option>
                      <option className="bg-zinc-900" value="UI/UX Design">UI/UX Design</option>
                      <option className="bg-zinc-900" value="Other">Other (Specify)</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
                      <ArrowRight size={18} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {interest === "Other" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3 overflow-hidden"
                    >
                      <label className="text-[10px] font-black text-violet-400 uppercase tracking-[0.3em] block ml-2 font-inter">Specify Topic</label>
                      <input
                        id="otherTopic"
                        type="text"
                        required
                        value={formData.otherTopic}
                        onChange={handleChange}
                        className="w-full bg-violet-600/5 border border-violet-500/30 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-white/20 text-lg font-inter"
                        placeholder="e.g., Robotics, Blockchain..."
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-3">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] block ml-2 font-inter">Message</label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-violet-500/50 transition-all placeholder:text-white/10 text-lg min-h-[160px] hover:bg-white/10 resize-none font-inter"
                    placeholder="Tell us about your project goals..."
                  ></textarea>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-6 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl shadow-[0_20px_40px_rgba(124,58,237,0.3)] transition-all uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 group font-inter"
                >
                  Get Started <MessageCircle size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
