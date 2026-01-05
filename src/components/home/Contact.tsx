"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-white px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Left: Brand Promise */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold-600 tracking-[0.4em] uppercase text-xs mb-6 block">Get in Touch</span>
              <h2 className="text-5xl font-serif text-charcoal leading-tight mb-10">
                Begin Your Journey <br />
                <span className="italic font-light">Into Refinement</span>
              </h2>
              
              <div className="space-y-10">
                {[
                  { icon: <MapPin size={18}/>, label: "Flagship Office", val: "Victoria Island, Lagos, Nigeria" },
                  { icon: <Mail size={18}/>, label: "Email Concierge", val: "private@maplegrove.com" },
                  { icon: <Phone size={18}/>, label: "Direct Line", val: "+234 812 000 0000" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <div className="text-gold-600 mt-1">{item.icon}</div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">{item.label}</p>
                      <p className="text-charcoal font-medium">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Modern Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-gold-50/50 p-12 lg:p-16 rounded-sm"
          >
            <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 block">Full Name</label>
                <input type="text" className="w-full bg-transparent border-b border-slate-200 py-3 outline-none focus:border-gold-600 transition-colors" />
              </div>
              
              <div className="relative group">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 block">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-slate-200 py-3 outline-none focus:border-gold-600 transition-colors" />
              </div>

              <div className="md:col-span-2 relative group">
                <label className="text-[10px] uppercase tracking-widest text-slate-400 mb-2 block">Tell us about your interest</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-slate-200 py-3 outline-none focus:border-gold-600 transition-colors resize-none" />
              </div>

              <div className="md:col-span-2">
                <Button variant="primary" className="w-full md:w-auto flex items-center justify-between gap-10">
                  Send Inquiry
                  <ArrowRight size={16} />
                </Button>
              </div>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;