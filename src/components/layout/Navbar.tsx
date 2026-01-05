"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, Variants } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import { cn } from '@/utils/cn';

const navLinks = [
  { name: 'Home', target: 'home' },
  { name: 'About', target: 'about' },
  { name: 'Portfolio', target: 'portfolio' },
  { name: 'Contact', target: 'contact' },
];

// 1. Defined Variants outside to prevent re-renders and fix TS errors
const menuVariants: Variants = {
  closed: { 
    x: "100%", 
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } 
  },
  open: { 
    x: "0%", 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  }
};

const linkVariants: Variants = {
  closed: { opacity: 0, y: 20 },
  open: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold-600 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />

      <nav 
        className={cn(
          "fixed w-full z-40 transition-all duration-500 px-6 py-6 md:px-12",
          isScrolled ? "bg-white/90 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-8"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <ScrollLink to="home" smooth={true} className="cursor-pointer">
            <h1 className={cn(
              "text-2xl font-serif font-bold tracking-tighter transition-colors",
              isScrolled ? "text-slate-900" : "text-white"
            )}>
              ESTATE<span className="text-gold-600 font-light italic">ELITE</span>
            </h1>
          </ScrollLink>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.target}
                to={link.target}
                smooth={true}
                offset={-80}
                duration={800}
                className={cn(
                  "text-[10px] uppercase tracking-[0.3em] font-bold cursor-pointer transition-colors hover:text-gold-600",
                  isScrolled ? "text-slate-900/70" : "text-white/80"
                )}
              >
                {link.name}
              </ScrollLink>
            ))}
            <button className="bg-gold-600 text-white px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-slate-900 transition-colors">
              Inquire
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setMobileOpen(true)}
            className={cn(
              "md:hidden p-2",
              isScrolled ? "text-slate-900" : "text-white"
            )}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[50]"
            />
            
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed top-0 right-0 h-full w-[85%] bg-white z-[60] p-10 flex flex-col shadow-2xl"
            >
              <div className="flex justify-end mb-12">
                <button onClick={() => setMobileOpen(false)} className="text-slate-900">
                  <X size={32} />
                </button>
              </div>

              <div className="flex flex-col space-y-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.target}
                    custom={i}
                    variants={linkVariants}
                  >
                    <ScrollLink
                      to={link.target}
                      smooth={true}
                      onClick={() => setMobileOpen(false)}
                      className="text-4xl font-serif text-slate-900 hover:text-gold-600 transition-colors cursor-pointer"
                    >
                      {link.name}
                    </ScrollLink>
                  </motion.div>
                ))}
              </div>

              <div className="mt-auto border-t border-slate-100 pt-8">
                <p className="text-gold-600 text-[10px] uppercase tracking-widest mb-2 font-bold">General Inquiries</p>
                <p className="text-slate-900 font-serif text-xl">concierge@estatelite.com</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;