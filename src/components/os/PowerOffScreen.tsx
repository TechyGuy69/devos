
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
      className="fixed inset-0 z-[100000] bg-black flex flex-col items-center justify-center"
    >
      <div className="relative group">
        {/* Pulsing Outer Glow */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"
        />
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onPowerOn}
          className="relative w-32 h-32 rounded-full glass border-white/10 flex items-center justify-center group hover:border-primary/50 transition-colors shadow-2xl"
        >
          <Power className="w-12 h-12 text-white/20 group-hover:text-primary transition-colors duration-500" />
        </motion.button>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center space-y-2"
      >
        <p className="text-white/20 font-mono text-sm tracking-widest uppercase">
          System is powered off
        </p>
        <p className="text-white/10 font-mono text-[10px] tracking-tight uppercase">
          Click the power button to start PortfolioOS
        </p>
      </motion.div>
    </motion.div>
  );
}
