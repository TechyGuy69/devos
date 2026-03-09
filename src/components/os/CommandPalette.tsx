
"use client";

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, Command } from 'lucide-react';
import { APPLICATIONS } from '@/lib/os-data';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (id: string, name: string) => void;
}

export function CommandPalette({ isOpen, onClose, onOpenApp }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredApps = APPLICATIONS.filter(app => 
    app.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredApps.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredApps.length) % filteredApps.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredApps[selectedIndex]) {
        onOpenApp(filteredApps[selectedIndex].id, filteredApps[selectedIndex].name);
        onClose();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-lg glass-dark rounded-2xl overflow-hidden shadow-2xl neon-border"
          >
            <div className="flex items-center px-5 py-4 border-b border-white/10">
              <Search className="w-5 h-5 text-white/40 mr-4" />
              <input 
                ref={inputRef}
                className="bg-transparent border-none outline-none text-white w-full text-lg placeholder:text-white/20"
                placeholder="Search for an app or command..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
              />
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/5 border border-white/10 ml-2">
                <span className="text-[10px] font-bold text-white/40 uppercase">Esc</span>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto p-2 custom-scrollbar">
              {filteredApps.length > 0 ? (
                <div className="space-y-1">
                  {filteredApps.map((app, index) => {
                    const Icon = app.icon;
                    const isActive = index === selectedIndex;
                    return (
                      <button 
                        key={app.id}
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={() => {
                          onOpenApp(app.id, app.name);
                          onClose();
                        }}
                        className={cn(
                          "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group text-left",
                          isActive ? "bg-primary/20 border border-primary/30" : "bg-transparent border border-transparent hover:bg-white/5"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                            isActive ? "bg-primary/20" : "bg-white/5"
                          )}>
                            <Icon className="w-5 h-5" style={{ color: app.color }} />
                          </div>
                          <div>
                            <span className={cn(
                              "block font-bold text-sm",
                              isActive ? "text-white" : "text-white/80"
                            )}>
                              {app.name}
                            </span>
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">
                              Application
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isActive && (
                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest mr-2">
                              Enter to Open
                            </span>
                          )}
                          <ChevronRight className={cn(
                            "w-4 h-4 transition-colors",
                            isActive ? "text-primary" : "text-white/10"
                          )} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="p-4 rounded-full bg-white/5 border border-white/10">
                    <Command className="w-8 h-8 text-white/20" />
                  </div>
                  <p className="text-white/40 text-sm font-medium italic">No apps found matching "{query}"</p>
                </div>
              )}
            </div>

            <div className="px-5 py-3 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded-md bg-white/10 text-[9px] text-white/60 font-bold border border-white/10">↑↓</kbd>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider">Navigate</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded-md bg-white/10 text-[9px] text-white/60 font-bold border border-white/10">↵</kbd>
                  <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider">Open</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] text-white/20 font-bold uppercase tracking-widest">Command Palette</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
