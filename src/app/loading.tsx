"use client";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[200] bg-charcoal flex flex-col items-center justify-center">
      {/* Animated Logo or Brand Name */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center"
      >
        <h2 className="text-white text-3xl font-serif font-bold tracking-tighter mb-4">
          ESTATE<span className="text-gold-600 font-light italic">ELITE</span>
        </h2>
        
        {/* Progress Bar Container */}
        <div className="w-48 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ 
              repeat: Infinity, 
              duration: 1.5, 
              ease: "easeInOut" 
            }}
            className="absolute inset-0 bg-gold-600"
          />
        </div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-gold-600/50 text-[10px] uppercase tracking-[0.5em] mt-6"
        >
          Loading Excellence
        </motion.p>
      </motion.div>
    </div>
  );
}