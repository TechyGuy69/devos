"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { LayoutGrid, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WindowInstance } from '@/hooks/use-os';
import { APPLICATIONS } from '@/lib/os-data';

interface DockProps {
  openWindows: WindowInstance[];
  activeWindowId: string | null;
  onFocus: (id: string) => void;
  onStartToggle: () => void;
  onSearchToggle: () => void;
  onOpenApp: (appId: string, name: string) => void;
}

export function Dock({ 
  openWindows, 
  activeWindowId, 
  onFocus, 
  onStartToggle,
  onSearchToggle,
  onOpenApp
}: DockProps) {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-4 left-0 right-0 flex justify-center z-[10000] pointer-events-none px-4">
      <div className="flex items-center gap-2 pointer-events-auto glass-dock p-2 rounded-[24px]">
        {/* Start Button */}
        <button 
          onClick={onStartToggle}
          className="p-3 rounded-xl hover:bg-white/10 transition-all group"
          title="Start Menu"
        >
          <LayoutGrid className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
        </button>

        <div className="w-px h-8 bg-white/10 mx-1" />

        {/* Static Apps (Launchers) */}
        <div className="flex items-center gap-1.5 px-1">
          {APPLICATIONS.map((app) => {
            const isOpen = openWindows.some(w => w.appId === app.id);
            const isActive = openWindows.some(w => w.appId === app.id && w.id === activeWindowId);
            const Icon = app.icon;

            return (
              <motion.button
                key={app.id}
                whileHover={{ y: -8, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  const win = openWindows.find(w => w.appId === app.id);
                  if (win) onFocus(win.id);
                  else onOpenApp(app.id, app.name);
                }}
                className={cn(
                  "relative flex flex-col items-center p-2.5 rounded-xl transition-all",
                  isActive ? "bg-white/10" : "hover:bg-white/5"
                )}
              >
                <Icon className="w-6 h-6" style={{ color: app.color }} />
                
                {/* Dot indicator for open apps */}
                {isOpen && (
                  <div className="absolute -bottom-1 w-1 h-1 rounded-full bg-white/60" />
                )}
                
                {/* Active highlight */}
                {isActive && (
                  <motion.div 
                    layoutId="dock-active"
                    className="absolute inset-0 border border-primary/30 rounded-xl"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="w-px h-8 bg-white/10 mx-1" />

        {/* System Controls */}
        <div className="flex items-center gap-1.5 px-1">
          <button 
            onClick={onSearchToggle}
            className="p-3 rounded-xl hover:bg-white/10 transition-all group"
            title="Search (Ctrl+K)"
          >
            <Search className="w-5 h-5 text-white/50 group-hover:text-white" />
          </button>

          <div className="flex flex-col items-end px-3 select-none">
            <span className="text-[11px] font-bold tracking-tight text-white/90">
              {time ? format(time, 'HH:mm') : '--:--'}
            </span>
            <span className="text-[9px] font-medium text-white/40 uppercase tracking-wider">
              {time ? format(time, 'EEE d') : '---'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
