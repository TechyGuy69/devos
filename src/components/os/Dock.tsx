
"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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

const DOCK_APPS = ['terminal', 'projects', 'ai', 'explorer'];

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
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-[500] pointer-events-none px-4">
      <div className="flex items-center gap-2 pointer-events-auto glass-dock px-3 py-2 rounded-[28px] border border-white/10 shadow-2xl">
        {/* Start Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onStartToggle();
          }}
          className="p-3 rounded-2xl hover:bg-white/10 transition-all group relative outline-none"
          title="Start Menu"
        >
          <LayoutGrid className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary/40 blur-sm" />
        </button>

        <div className="w-px h-8 bg-white/10 mx-1" />

        {/* Application Icons */}
        <div className="flex items-center gap-1.5 px-1">
          {APPLICATIONS.filter(app => DOCK_APPS.includes(app.id)).map((app) => {
            const window = openWindows.find(w => w.appId === app.id);
            const isOpen = !!window;
            const isActive = window?.id === activeWindowId;
            const Icon = app.icon;

            return (
              <motion.button
                key={app.id}
                whileHover={{ y: -10, scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  if (window) onFocus(window.id);
                  else onOpenApp(app.id, app.name);
                }}
                className={cn(
                  "relative flex flex-col items-center p-2.5 rounded-2xl transition-all duration-300 outline-none",
                  isActive ? "bg-white/15" : "hover:bg-white/10"
                )}
              >
                <Icon className="w-6 h-6" style={{ color: app.color }} />
                
                {/* Status Indicators */}
                {isOpen && (
                  <motion.div 
                    layoutId={`indicator-${app.id}`}
                    className={cn(
                      "absolute -bottom-1.5 w-1 h-1 rounded-full",
                      isActive ? "bg-primary shadow-[0_0_8px_rgba(var(--primary),0.8)]" : "bg-white/40"
                    )}
                  />
                )}
                
                {/* Active Highlight Glow */}
                {isActive && (
                  <motion.div 
                    layoutId="dock-active-glow"
                    className="absolute inset-0 border border-primary/20 rounded-2xl bg-primary/5"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="w-px h-8 bg-white/10 mx-1" />

        {/* System & Clock */}
        <div className="flex items-center gap-2 px-1">
          <button 
            onClick={onSearchToggle}
            className="p-3 rounded-2xl hover:bg-white/10 transition-all group outline-none"
            title="Search (Ctrl+K)"
          >
            <Search className="w-5 h-5 text-white/60 group-hover:text-white" />
          </button>

          <div className="flex flex-col items-end px-3 select-none">
            <span className="text-[11px] font-bold tracking-tight text-white/90">
              {time ? format(time, 'HH:mm') : '--:--'}
            </span>
            <span className="text-[9px] font-medium text-white/30 uppercase tracking-widest">
              {time ? format(time, 'EEE d') : '---'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
