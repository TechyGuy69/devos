
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';
import { Power, RefreshCcw, UserCircle, Briefcase, LayoutGrid, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (id: string, name: string) => void;
  onShutdown: () => void;
  onRestart?: () => void;
}

export function StartMenu({ isOpen, onClose, onOpenApp, onShutdown, onRestart }: StartMenuProps) {
  const portfolioApps = APPLICATIONS.filter(app => app.category === 'portfolio');
  const applicationApps = APPLICATIONS.filter(app => app.category === 'app');

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-[649] bg-transparent pointer-events-auto" 
            onClick={onClose} 
          />
          
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-[90px] left-[20px] w-[450px] max-h-[75vh] glass-dark rounded-2xl shadow-2xl border border-white/10 z-[650] flex flex-col overflow-hidden pointer-events-auto"
            style={{ 
              backgroundColor: 'rgba(10, 10, 12, 0.95)',
              backdropFilter: 'blur(24px)',
            }}
          >
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar space-y-8">
              {/* User Header */}
              <div className="flex items-center gap-4 p-4 glass rounded-xl border-white/5 bg-white/[0.02]">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <UserCircle className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <div className="font-headline font-bold text-white">Usnish Banerjee</div>
                  <div className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">Portfolio OS v1.1.0</div>
                </div>
              </div>

              {/* Portfolio Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <Briefcase className="w-3.5 h-3.5 text-secondary" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Portfolio</span>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {portfolioApps.map((app) => (
                    <button 
                      key={app.id}
                      onClick={() => onOpenApp(app.id, app.name)}
                      className="flex flex-col items-center gap-2 group outline-none"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl glass flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-white/10"
                        style={{ borderColor: `${app.color}22` }}
                      >
                        <app.icon className="w-6 h-6" style={{ color: app.color }} />
                      </div>
                      <span className="text-[9px] font-bold text-white/60 group-hover:text-white uppercase tracking-tight text-center line-clamp-1">{app.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Applications Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-1">
                  <LayoutGrid className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Applications</span>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {applicationApps.map((app) => (
                    <button 
                      key={app.id}
                      onClick={() => onOpenApp(app.id, app.name)}
                      className="flex flex-col items-center gap-2 group outline-none"
                    >
                      <div 
                        className="w-12 h-12 rounded-xl glass flex items-center justify-center transition-all group-hover:scale-110 group-hover:bg-white/10"
                        style={{ borderColor: `${app.color}22` }}
                      >
                        <app.icon className="w-6 h-6" style={{ color: app.color }} />
                      </div>
                      <span className="text-[9px] font-bold text-white/60 group-hover:text-white uppercase tracking-tight text-center line-clamp-1">{app.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* System Footer */}
            <div className="px-6 py-4 border-t border-white/5 bg-white/5 flex justify-between items-center shrink-0">
              <div className="flex gap-4">
                <button 
                  onClick={onRestart}
                  className="flex items-center gap-2 p-2 hover:bg-white/10 rounded-lg transition-colors group"
                  title="Restart"
                >
                  <RefreshCcw className="w-4 h-4 text-white/40 group-hover:text-white" />
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest hidden group-hover:inline">Restart</span>
                </button>
              </div>
              <button 
                onClick={onShutdown}
                className="p-2 px-4 hover:bg-destructive/20 rounded-lg transition-colors flex items-center gap-2 group"
              >
                <span className="text-[10px] font-bold text-destructive uppercase tracking-widest opacity-60 group-hover:opacity-100">Shutdown</span>
                <Power className="w-4 h-4 text-destructive" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
