
"use client";

import { motion } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';
import { cn } from '@/lib/utils';

interface DesktopProps {
  onOpenApp: (appId: string, name: string) => void;
}

export function Desktop({ onOpenApp }: DesktopProps) {
  return (
    <div className="relative w-full h-[calc(100vh-48px)] p-6 overflow-hidden">
      {/* Animated Cyber Background */}
      <div className="absolute inset-0 cyber-gradient -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Grid of Icons */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] grid-rows-[repeat(auto-fill,minmax(100px,1fr))] gap-4 auto-rows-max h-full content-start">
        {APPLICATIONS.map((app) => {
          const Icon = app.icon;
          return (
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
              whileTap={{ scale: 0.95 }}
              key={app.id}
              onClick={() => onOpenApp(app.id, app.name)}
              className="flex flex-col items-center justify-center gap-2 p-2 rounded-xl transition-colors group outline-none focus:ring-2 focus:ring-primary/40"
            >
              <div 
                className="w-14 h-14 rounded-2xl glass flex items-center justify-center shadow-lg group-hover:neon-glow transition-shadow"
                style={{ borderColor: `${app.color}33` }}
              >
                <Icon className="w-7 h-7" style={{ color: app.color }} />
              </div>
              <span className="text-xs font-headline font-medium text-white/90 text-center drop-shadow-md">
                {app.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
