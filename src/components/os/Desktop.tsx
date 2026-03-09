"use client";

import { motion } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';

interface DesktopProps {
  onOpenApp: (appId: string, name: string) => void;
}

export function Desktop({ onOpenApp }: DesktopProps) {
  return (
    <div className="relative w-full h-full">
      {/* Desktop Grid Layout (Vertical column orientation) */}
      <div className="desktop-grid">
        {APPLICATIONS.map((app) => {
          const Icon = app.icon;
          return (
            <motion.button
              key={app.id}
              onClick={() => onOpenApp(app.id, app.name)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="flex flex-col items-center justify-start gap-2 group outline-none"
            >
              <div 
                className="w-16 h-16 rounded-2xl glass flex items-center justify-center transition-all duration-300 group-hover:neon-glow group-hover:bg-white/[0.08]"
                style={{ borderColor: `${app.color}33` }}
              >
                <Icon 
                  className="w-8 h-8 transition-transform group-hover:scale-110" 
                  style={{ color: app.color }} 
                />
              </div>
              <span className="text-[11px] font-medium text-white/90 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-1 line-clamp-2 max-w-[80px]">
                {app.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
