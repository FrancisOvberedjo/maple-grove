"use client";
import React, { useRef } from 'react';
import { motion, useTransform, useScroll } from 'framer-motion';
import { cn } from '@/utils/cn';

const projects = [
  { id: 1, title: "The Eko Pearl", location: "Victoria Island, Lagos", img: "/portfolio-1.jpg" },
  { id: 2, title: "Banana Island Heights", location: "Ikoyi, Lagos", img: "/portfolio-2.jpg" },
  { id: 3, title: "The Maitama Manor", location: "Maitama, Abuja", img: "/portfolio-3.jpg" },
  { id: 4, title: "Atlantic View Estate", location: "Eko Atlantic", img: "/portfolio-4.jpg" },
];

const Portfolio = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Maps vertical scroll (0 to 1) to horizontal movement (0% to -75%)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section id="portfolio" ref={targetRef} className="relative h-[400vh] bg-charcoal">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        
        {/* Background Decorative Text */}
        <div className="absolute top-20 left-10 pointer-events-none opacity-[0.03] select-none">
           <h2 className="text-[25vw] font-serif text-white uppercase leading-none">
             Legacy
           </h2>
        </div>

        <motion.div style={{ x }} className="flex gap-16 px-12 items-center">
          {/* Section Introduction Card */}
          <div className="w-[500px] shrink-0 pr-20">
             <span className="text-gold-600 tracking-[0.4em] uppercase text-xs mb-6 block">The Collection</span>
             <h3 className="text-white text-6xl font-serif leading-tight mb-8">
               Architectural <br /> 
               <span className="italic font-light text-gold-600">Excellence</span>
             </h3>
             <p className="text-white/40 font-light leading-relaxed">
               Each property in our portfolio represents a milestone in West African luxury, 
               combining structural integrity with unparalleled aesthetic vision.
             </p>
          </div>

          {/* Individual Project Cards */}
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group relative h-[65vh] w-[500px] overflow-hidden shrink-0 bg-neutral-900"
            >
              <motion.img
                src={project.img}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-12 left-12">
                <p className="text-gold-600 text-[10px] uppercase tracking-[0.3em] mb-3">{project.location}</p>
                <h4 className="text-white text-3xl font-serif mb-6">{project.title}</h4>
                <div className="w-12 h-[1px] bg-gold-600 group-hover:w-32 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;