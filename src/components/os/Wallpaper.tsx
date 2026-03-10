
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { WALLPAPERS } from '@/lib/os-data';

interface WallpaperProps {
  wallpaperId?: string;
}

export function Wallpaper({ wallpaperId = 'aurora' }: WallpaperProps) {
  const wallpaper = WALLPAPERS.find(w => w.id === wallpaperId) || WALLPAPERS[0];

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#0a0a0c]">
      <AnimatePresence mode="popLayout">
        <motion.div 
          key={wallpaper.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
          style={{ 
            background: wallpaper.value,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Subtle Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px]" />
          
          {/* Dynamic Glow Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
