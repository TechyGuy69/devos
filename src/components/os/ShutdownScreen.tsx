
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SHUTDOWN_SEQUENCE = [
  "Closing applications...",
  "Saving session state...",
  "Stopping system services...",
  "Disconnecting AI assistant...",
  "Unmounting kernel modules...",
  "Shutting down PortfolioOS...",
  "It is now safe to turn off your computer."
];

interface ShutdownScreenProps {
  onComplete: () => void;
}

export function ShutdownScreen({ onComplete }: ShutdownScreenProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex < SHUTDOWN_SEQUENCE.length) {
      const delay = Math.random() * 400 + 200;
      const timer = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(finishTimer);
    }
  }, [currentLineIndex, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100000] bg-black flex items-center justify-center font-mono p-8"
    >
      <div className="w-full max-w-2xl space-y-1">
        <AnimatePresence mode="popLayout">
          {SHUTDOWN_SEQUENCE.slice(0, currentLineIndex).map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <span className="text-destructive font-bold">➜</span>
              <span className="text-white/60">
                {line}
              </span>
              {idx === currentLineIndex - 1 && idx < SHUTDOWN_SEQUENCE.length - 1 && (
                <motion.div 
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="w-2 h-4 bg-destructive/50"
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
