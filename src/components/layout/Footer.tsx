"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { Instagram, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
          
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-3xl font-serif font-bold tracking-tighter">
              ESTATE<span className="text-gold-600 font-light italic">ELITE</span>
            </h2>
            <p className="text-white/50 font-light max-w-sm leading-relaxed">
              Curating the most prestigious architectural landmarks across West Africa. 
              Subscribe to receive private viewings and market insights.
            </p>
            <div className="relative max-w-sm">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border-b border-white/10 py-4 outline-none focus:border-gold-600 transition-colors text-sm"
              />
              <button className="absolute right-0 bottom-4 text-gold-600 uppercase text-[10px] tracking-widest font-bold hover:text-white transition-colors">
                Join
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gold-600 uppercase text-[10px] tracking-[0.3em] font-bold mb-6">Explore</p>
              {['Home', 'About', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                <ScrollLink
                  key={item}
                  to={item.toLowerCase()}
                  smooth={true}
                  className="block text-sm text-white/60 hover:text-gold-600 transition-colors cursor-pointer font-light"
                >
                  {item}
                </ScrollLink>
              ))}
            </div>
            <div className="space-y-4">
              <p className="text-gold-600 uppercase text-[10px] tracking-[0.3em] font-bold mb-6">Social</p>
              {[
                { name: 'Instagram', icon: <Instagram size={16} /> },
                { name: 'LinkedIn', icon: <Linkedin size={16} /> },
                { name: 'Twitter', icon: <Twitter size={16} /> }
              ].map((social) => (
                <a 
                  key={social.name} 
                  href="#" 
                  className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition-colors font-light"
                >
                  {social.icon} {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Back to Top Button */}
          <div className="lg:col-span-3 flex lg:justify-end items-start">
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/40 hover:text-gold-600 transition-colors"
            >
              Back to top
              <div className="p-3 border border-white/10 rounded-full group-hover:border-gold-600 transition-colors">
                <ArrowUp size={16} />
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-[10px] uppercase tracking-widest">
            © {currentYear} Elite Estate Group. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;