
"use client";

import { motion } from 'framer-motion';
import { Power } from 'lucide-react';

interface PowerOffScreenProps {
  onPowerOn: () => void;
}

export function PowerOffScreen({ onPowerOn }: PowerOffScreenProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100000] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(127,85,247,0.05),transparent_70%)]" />
      
      <div className="relative group scale-125">
        {/* Pulsing Outer Glow */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1], 
            opacity: [0.2, 0.4, 0.2],
            filter: ["blur(40px)", "blur(60px)", "blur(40px)"]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-primary/30 rounded-full"
        />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPowerOn}
          className="relative w-32 h-32 rounded-full glass-dark border-white/10 flex items-center justify-center group hover:border-primary/50 transition-all duration-500 shadow-[0_0_50px_rgba(0,0,0,0.5)] active:shadow-primary/20"
        >
          <Power className="w-12 h-12 text-white/10 group-hover:text-primary transition-colors duration-700 ease-out" />
          
          {/* Subtle Inner Glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-16 text-center space-y-3 z-10"
      >
        <h2 className="text-white/40 font-headline text-lg tracking-[0.3em] uppercase font-light">
          PortfolioOS
        </h2>
        <p className="text-white/10 font-mono text-[10px] tracking-widest uppercase">
          Press to Initialize System
        </p>
      </motion.div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.8)_100%)]" />
    </motion.div>
  );
}
