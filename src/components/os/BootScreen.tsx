"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BOOT_SEQUENCE = [
  "PortfolioOS v1.0.4",
  "Initializing system kernel...",
  "Loading UI modules [OK]",
  "Starting window manager...",
  "Connecting AI assistant (Gemini)...",
  "Loading developer profile: Usnish",
  "Checking for updates...",
  "Launching desktop environment...",
  "Welcome back, Developer."
];

interface BootScreenProps {
  onComplete: () => void;
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex < BOOT_SEQUENCE.length) {
      const delay = currentLineIndex === 0 ? 500 : Math.random() * 400 + 200;
      const timer = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const finishTimer = setTimeout(() => {
        onComplete();
      }, 800);
      return () => clearTimeout(finishTimer);
    }
  }, [currentLineIndex, onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100000] bg-black flex items-center justify-center font-mono p-8"
    >
      <div className="w-full max-w-2xl space-y-1">
        <AnimatePresence mode="popLayout">
          {BOOT_SEQUENCE.slice(0, currentLineIndex).map((line, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <span className="text-primary font-bold">➜</span>
              <span className={idx === 0 ? "text-white font-bold" : "text-green-400"}>
                {line}
              </span>
              {idx === currentLineIndex - 1 && idx < BOOT_SEQUENCE.length - 1 && (
                <motion.div 
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="w-2 h-4 bg-primary"
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
