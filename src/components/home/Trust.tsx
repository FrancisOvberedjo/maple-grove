"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const awards = [
  "West African Property Awards 2024",
  "Luxury Developer of the Year",
  "Sustainable Architecture Prize",
  "Interior Design Excellence 2023",
  "Lagos Real Estate Landmark Award",
];

const testimonials = [
  {
    name: "Dr. Emeka Nwosu",
    role: "Tech Entrepreneur",
    text: "Maple Grove didn't just sell me a house; they delivered a sanctuary. The attention to detail in the finishes is unlike anything I've seen in Lagos.",
  },
  {
    name: "Chief Funke Akindele",
    role: "Private Investor",
    text: "Working with Oluwaseun and his team was seamless. They understand the nuances of luxury and the importance of structural integrity.",
  }
];

const Trust = () => {
  return (
    <section className="bg-white py-32 overflow-hidden">
      {/* PART 1: AWARDS MARQUEE */}
      <div className="border-y border-slate-100 py-10 mb-32">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex space-x-20 items-center"
          >
            {[...awards, ...awards].map((award, i) => (
              <span key={i} className="text-slate-300 text-sm font-serif uppercase tracking-[0.3em] flex items-center gap-4">
                <Star size={14} className="text-gold-600" /> {award}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* PART 2: CINEMATIC TESTIMONIALS */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.3 }}
              className="relative p-12 bg-gold-50/50 rounded-sm"
            >
              <Quote className="absolute top-8 left-8 text-gold-600/20" size={60} />
              <div className="relative z-10">
                <p className="text-2xl font-serif italic text-charcoal leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div>
                  <h4 className="font-bold text-charcoal tracking-widest uppercase text-xs">{t.name}</h4>
                  <p className="text-gold-600 text-[10px] uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;