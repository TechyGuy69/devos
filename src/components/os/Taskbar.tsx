
"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { LayoutGrid, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WindowInstance } from '@/hooks/use-os';
import { APPLICATIONS } from '@/lib/os-data';

interface TaskbarProps {
  openWindows: WindowInstance[];
  activeWindowId: string | null;
  onFocus: (id: string) => void;
  onStartToggle: () => void;
  onSearchToggle: () => void;
}

export function Taskbar({ 
  openWindows, 
  activeWindowId, 
  onFocus, 
  onStartToggle,
  onSearchToggle
}: TaskbarProps) {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 glass backdrop-blur-3xl border-t border-white/10 flex items-center px-4 z-[9999]">
      <div className="flex items-center gap-2 flex-1">
        {/* Start Button */}
        <button 
          onClick={onStartToggle}
          className="p-2 rounded-lg hover:bg-white/10 transition-all group"
        >
          <LayoutGrid className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
        </button>

        {/* Search / Command Palette Shortcut */}
        <button 
          onClick={onSearchToggle}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/5 group"
        >
          <Search className="w-4 h-4 text-white/40" />
          <span className="text-xs text-white/40 font-medium">Search (Ctrl+K)</span>
        </button>

        <div className="h-6 w-px bg-white/10 mx-2" />

        {/* Opened Windows */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {openWindows.map((win) => {
            const app = APPLICATIONS.find(a => a.id === win.appId);
            const Icon = app?.icon;
            return (
              <motion.button
                layout
                key={win.id}
                onClick={() => onFocus(win.id)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border border-transparent whitespace-nowrap",
                  activeWindowId === win.id 
                    ? "bg-white/10 border-white/10 ring-1 ring-primary/30" 
                    : "hover:bg-white/5"
                )}
              >
                {Icon && <Icon className="w-4 h-4" style={{ color: app?.color }} />}
                <span className="text-xs text-white font-medium">{win.title}</span>
                {activeWindowId === win.id && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="w-1.5 h-1.5 rounded-full bg-primary" 
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-4 text-white/80 font-medium text-xs">
        <div className="flex flex-col items-end">
          <span>{time ? format(time, 'HH:mm:ss') : '--:--:--'}</span>
          <span className="text-[10px] opacity-60">{time ? format(time, 'dd/MM/yyyy') : '--/--/----'}</span>
        </div>
      </div>
    </div>
  );
}
