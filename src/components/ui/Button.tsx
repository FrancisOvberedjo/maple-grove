"use client";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

// Use HTMLMotionProps<"button"> to inherit all motion and button props correctly
interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: "primary" | "outline";
}

export const Button = ({ 
  variant = "primary", 
  children, 
  className, 
  ...props 
}: ButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative group overflow-hidden px-8 py-4 text-xs uppercase tracking-[0.2em] font-bold transition-all duration-500",
        variant === "primary" ? "bg-charcoal text-white" : "border border-charcoal text-charcoal",
        className
      )}
      {...props} // Spread props now works perfectly with motion types
    >
      <motion.span className="relative z-10">{children}</motion.span>
      
      {/* Animated Background Overlay */}
      <div className={cn(
        "absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out",
        variant === "primary" ? "bg-gold-600" : "bg-charcoal"
      )} />
      
      {/* Text color shift on hover for outline variant */}
      <motion.span className={cn(
        "absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
        variant === "outline" ? "text-white" : "text-charcoal"
      )}>
        {children}
      </motion.span>
    </motion.button>
  );
};