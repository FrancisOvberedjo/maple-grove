"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import React, { useRef } from 'react';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative h-[120vh] overflow-hidden bg-slate-50">
      {/* Background Image with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10" /> {/* Overlay */}
        <img 
          src="/image1.jpg" // You'll provide this
          alt="Luxury Estate"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ opacity }}
        >
          <h2 className="text-white text-xs uppercase tracking-[0.5em] mb-6">
            Defining the Standard of Living
          </h2>
          <h1 className="text-white text-6xl md:text-8xl font-serif mb-8 leading-tight">
            Where Modernity <br /> 
            <span className="italic font-light">Meets Heritage</span>
          </h1>
          
          <div className="flex flex-col md:flex-row gap-6 justify-center mt-10">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-900 px-10 py-4 text-sm uppercase tracking-widest font-bold shadow-2xl"
            >
              View Collections
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-white/60 text-[10px] uppercase tracking-widest mb-2">Scroll to Explore</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;