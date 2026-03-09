
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface WallpaperProps {
  wallpaperId?: string;
}

export function Wallpaper({ wallpaperId = 'desktop-wallpaper' }: WallpaperProps) {
  const wallpaper = PlaceHolderImages.find(img => img.id === wallpaperId) || PlaceHolderImages[0];

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0c]">
      {/* Immersive Background Image */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          key={wallpaper.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={wallpaper.imageUrl}
            alt={wallpaper.description}
            fill
            priority
            unoptimized
            className="object-cover object-center"
            data-ai-hint={wallpaper.imageHint}
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Subtle Grid Overlay to maintain the tech feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      {/* Dynamic Glow Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
    </div>
  );
}
