import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import F_logo from '../image/F_Logo.png';
import { Page, ServiceType } from '../types';

interface FooterProps {
  onNavigate: (page: Page) => void;
  onExplore: (type: ServiceType) => void;
}

export const Footer = ({ onNavigate, onExplore }: FooterProps) => {
  return (
    <footer className="bg-white text-zinc-900 py-8 border-t border-zinc-200 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 cursor-pointer mb-2" onClick={() => onNavigate('home')}>
              <img
                src={F_logo}
                alt="Genzelora Logo"
                className="w-40 h-40 object-contain"
              />
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-3">
              Focused on providing tailored solutions, creative excellence, and quality training that drive meaningful and lasting impact</p>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900 mb-6">Company</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-500">
              <button onClick={() => onNavigate('home')} className="text-left hover:text-zinc-900 transition-colors">Home</button>
              <button onClick={() => onNavigate('about')} className="text-left hover:text-zinc-900 transition-colors">About Us</button>
              <button onClick={() => onNavigate('work')} className="text-left hover:text-zinc-900 transition-colors">Works</button>
              <button onClick={() => onNavigate('reviews')} className="text-left hover:text-zinc-900 transition-colors">Reviews</button>
              <button onClick={() => onNavigate('contact')} className="text-left hover:text-zinc-900 transition-colors tracking-widest text-violet-600 font-bold uppercase">Work with us</button>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900 mb-6">Services</h4>
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-500">
              <button onClick={() => onExplore('software')} className="text-left hover:text-zinc-900 transition-colors">Software Engineering</button>
              <button onClick={() => onExplore('marketing')} className="text-left hover:text-zinc-900 transition-colors">Digital Marketing</button>
              <button onClick={() => onExplore('training')} className="text-left hover:text-zinc-900 transition-colors">Industrial Training</button>

            </div>
          </div>

          <div>
            {/* <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-900 mb-6">Connect</h4> */}
            <div className="flex flex-col gap-3 text-sm font-medium text-zinc-500">
              {/* <a href="mailto:team@genzelora.com" className="hover:text-zinc-900 transition-colors flex items-center gap-2">
                <Mail size={14} /> team@genzelora.com
              </a> */}
              {/* <button className="text-left hover:text-zinc-900 transition-colors flex items-center gap-2">
                <Phone size={14} /> +91 (800) 123-4567
              </button> */}
              {/* <div className="flex items-center gap-2 text-zinc-400 mt-1">
                <MapPin size={14} />
                <span>Tech Plaza, Suite 404, Digital Park</span>
              </div> */}
              <div className="flex gap-4 mt-4">
                <a href="https://github.com/genzelora" target="_blank" rel="noopener noreferrer">
                  <Github size={18} className="cursor-pointer hover:text-zinc-900 transition-colors" />
                </a>
                <Linkedin size={18} className="cursor-pointer hover:text-zinc-900 transition-colors" />
                <Twitter size={18} className="cursor-pointer hover:text-zinc-900 transition-colors" />
                <a href="https://www.instagram.com/genzelora/?hl=en" target="_blank" rel="noopener noreferrer">
                  <Instagram size={18} className="cursor-pointer hover:text-zinc-900 transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-zinc-400 text-xs font-medium">© 2026 GENZELORA. All Rights Reserved.</p>
          <div className="flex gap-10 text-xs font-bold uppercase tracking-widest text-zinc-400">
            <button className="hover:text-zinc-900 transition-colors">Privacy Policy</button>
            <button className="hover:text-zinc-900 transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
