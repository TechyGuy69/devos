
"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Wallpaper() {
  const wallpaper = PlaceHolderImages.find(img => img.id === 'desktop-wallpaper');

  if (!wallpaper) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0c]">
      {/* Immersive Background Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        <Image
          src={wallpaper.imageUrl}
          alt="Desktop Wallpaper"
          fill
          priority
          unoptimized
          className="object-cover"
          data-ai-hint={wallpaper.imageHint}
        />
      </motion.div>
      
      {/* Subtle Grid Overlay to maintain the tech feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px]" />
      
      {/* Dynamic Glow Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
    </div>
  );
}
