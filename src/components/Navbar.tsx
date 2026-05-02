import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import logo from '../image/Logo.png';
import { Page } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  activePage: string;
}

export const Navbar = ({ onNavigate, activePage }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' as Page },
    { name: 'About Us', id: 'about' as Page },
    { name: 'Service', id: 'services' as Page },
    { name: 'Work', id: 'work' as Page },
    { name: 'Review', id: 'reviews' as Page },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5 py-0' : 'bg-transparent py-2'}`}>
      <div className="max-w-7xl mx-auto px-12 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
          <img
            src={logo}
            alt="Genzelora Logo"
            className="w-20 h-14 object-contain transition-transform group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`transition-colors relative group ${activePage === link.id ? 'text-white' : 'text-white/60 hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 h-0.5 bg-violet-500 transition-all duration-300 ${activePage === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>
          ))}
        </div>

        <button
          onClick={() => onNavigate('contact')}
          className="hidden md:block px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] transform hover:-translate-y-0.5"
        >
          Contact Us
        </button>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/5 px-6 py-12 md:hidden flex flex-col gap-8 items-center"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { onNavigate(link.id); setIsMobileMenuOpen(false); }}
                className={`text-2xl font-bold ${activePage === link.id ? 'text-violet-400' : 'text-white/70'}`}
              >
                {link.name}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('contact'); setIsMobileMenuOpen(false); }}
              className="px-10 py-4 bg-violet-600 text-white font-bold rounded-full w-full max-w-xs shadow-xl"
            >
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
