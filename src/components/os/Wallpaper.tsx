"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/os-data';

export function Wallpaper() {
  // Find the wallpaper from our central data store
  const wallpaper = {
    imageUrl: "https://i.ibb.co/jkNVw6Y0/windows-dev-home-wallpapers-windows-11-2023-stock-dev-v0-aipwce2ytf6b1.jpg",
    imageHint: "abstract wallpaper"
  };

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#0a0a0c]">
      {/* Immersive Background Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-full h-full"
      >
        <Image
          src={wallpaper.imageUrl}
          alt="Desktop Wallpaper"
          fill
          priority
          className="object-cover"
          data-ai-hint={wallpaper.imageHint}
        />
      </motion.div>
      
      {/* Subtle Grid Overlay to maintain the tech feel */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      {/* Dynamic Glow Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
      <div className="absolute inset-0 bg-primary/5 mix-blend-overlay pointer-events-none" />
    </div>
  );
}
