
"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import { APPLICATIONS } from '@/lib/os-data';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (id: string, name: string) => void;
}

export function CommandPalette({ isOpen, onClose, onOpenApp }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  const filtered = APPLICATIONS.filter(app => 
    app.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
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
          <div className="flex items-center px-4 py-3 border-b border-white/10">
            <Search className="w-5 h-5 text-white/40 mr-3" />
            <input 
              autoFocus
              className="bg-transparent border-none outline-none text-white w-full text-lg placeholder:text-white/20"
              placeholder="Type a command or app name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filtered.length > 0 ? filtered.map((app) => (
              <button 
                key={app.id}
                onClick={() => { onOpenApp(app.id, app.name); onClose(); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-colors group text-left"
              >
                <div className="flex items-center gap-3">
                  <app.icon className="w-5 h-5" style={{ color: app.color }} />
                  <span className="font-medium text-white/80 group-hover:text-white">{app.name}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white/40 transition-colors" />
              </button>
            )) : (
              <div className="px-4 py-8 text-center text-white/40 italic">No apps found matching your query.</div>
            )}
          </div>
          <div className="px-4 py-2 border-t border-white/5 bg-white/5 flex justify-end gap-2">
            <kbd className="px-2 py-0.5 rounded-md bg-white/10 text-[10px] text-white/40 font-bold uppercase tracking-widest">Esc to close</kbd>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
