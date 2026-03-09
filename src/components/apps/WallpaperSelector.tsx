
"use client";

import { useOS } from '@/hooks/use-os';
import { WALLPAPERS } from '@/lib/os-data';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WallpaperSelector() {
  const { currentWallpaperId, setCurrentWallpaperId } = useOS();

  return (
    <div className="p-8 h-full bg-[#0a0a0c]/40 custom-scrollbar overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <h2 className="text-3xl font-bold font-headline text-white">Wallpaper Settings</h2>
          <p className="text-white/40 text-sm">Customize your desktop environment with immersive gradients.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WALLPAPERS.map((wp) => (
            <motion.button
              key={wp.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentWallpaperId(wp.id)}
              className={cn(
                "group relative aspect-video rounded-2xl overflow-hidden border-2 transition-all",
                currentWallpaperId === wp.id 
                  ? "border-primary shadow-lg shadow-primary/20" 
                  : "border-white/10 hover:border-white/20"
              )}
            >
              {/* Preview Background */}
              <div 
                className="absolute inset-0 w-full h-full"
                style={{ background: wp.value }}
              />

              {/* Selection Overlay */}
              <div className={cn(
                "absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity",
                currentWallpaperId === wp.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              )}>
                {currentWallpaperId === wp.id && (
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mb-2 shadow-lg">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                )}
                <span className="text-sm font-bold text-white tracking-widest uppercase">{wp.name}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="p-6 rounded-2xl glass border-white/5 bg-white/[0.02] flex items-center justify-between">
          <div>
            <h4 className="text-sm font-bold text-white">Need a dynamic look?</h4>
            <p className="text-xs text-white/40 mt-1">Gradients are high-performance and load instantly across all devices.</p>
          </div>
          <button 
            className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all"
            onClick={() => {
              const nextIdx = (WALLPAPERS.findIndex(w => w.id === currentWallpaperId) + 1) % WALLPAPERS.length;
              setCurrentWallpaperId(WALLPAPERS[nextIdx].id);
            }}
          >
            Cycle Next
          </button>
        </div>
      </div>
    </div>
  );
}
