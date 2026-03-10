
"use client";

import { motion } from 'framer-motion';
import { X, Minus, Square, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface WindowFrameProps {
  id: string;
  title: string;
  isActive: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: ReactNode;
  icon?: any;
}

const windowVariants = {
  initial: { 
    scale: 0.9, 
    opacity: 0,
    y: 20
  },
  open: { 
    scale: 1, 
    opacity: 1, 
    y: 0,
    visibility: "visible" as const,
    pointerEvents: "auto" as const,
    transition: { 
      type: "spring", 
      damping: 25, 
      stiffness: 300 
    }
  },
  minimized: { 
    scale: 0.9, 
    opacity: 0,
    y: 40,
    visibility: "hidden" as const,
    pointerEvents: "none" as const,
    transition: { 
      duration: 0.2 
    }
  },
  exit: { 
    scale: 0.9, 
    opacity: 0, 
    y: 40,
    transition: { 
      duration: 0.2 
    }
  }
};

export function WindowFrame({
  title,
  isActive,
  isMinimized,
  isMaximized,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children,
  icon: Icon
}: WindowFrameProps) {
  const isMobile = useIsMobile();
  const effectiveMaximized = isMaximized || isMobile;

  return (
    <motion.div
      initial="initial"
      animate={isMinimized ? "minimized" : "open"}
      exit="exit"
      variants={windowVariants}
      drag={!effectiveMaximized && !isMinimized}
      dragMomentum={false}
      onMouseDown={onFocus}
      style={{ zIndex }}
      className={cn(
        "fixed flex flex-col overflow-hidden glass-dark transition-[box-shadow,border,width,height,top,left] duration-300 pointer-events-auto",
        effectiveMaximized 
          ? "inset-0 md:inset-4 rounded-none md:rounded-2xl shadow-2xl" 
          : "top-[10%] left-[5%] md:left-[15%] w-[90%] md:w-[880px] h-[80%] md:h-[580px] rounded-2xl shadow-xl",
        isActive 
          ? "ring-1 ring-primary/40 shadow-primary/10" 
          : "opacity-95 grayscale-[0.05]"
      )}
    >
      {/* Enhanced Title Bar */}
      <div 
        className="h-12 flex items-center justify-between px-5 bg-white/[0.04] border-b border-white/[0.08] cursor-default select-none shrink-0"
        onDoubleClick={onMaximize}
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="p-1.5 rounded-lg bg-white/5 border border-white/10">
              <Icon className="w-3.5 h-3.5 text-primary" />
            </div>
          )}
          <span className="text-xs font-bold tracking-widest text-white/60 uppercase truncate max-w-[150px] md:max-w-none">
            {title}
          </span>
        </div>
        
        <div className="flex items-center gap-1.5">
          {!isMobile && (
            <>
              <button 
                onClick={(e) => { e.stopPropagation(); onMinimize(); }}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors text-white/40 hover:text-white outline-none"
                title="Minimize"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onMaximize(); }}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors text-white/40 hover:text-white outline-none"
                title={effectiveMaximized ? "Restore" : "Maximize"}
              >
                {effectiveMaximized ? <Copy className="w-3.5 h-3.5 rotate-180" /> : <Square className="w-3.5 h-3.5" />}
              </button>
            </>
          )}
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-destructive/20 transition-colors text-white/40 hover:text-destructive outline-none"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Window Content - This part scrolls */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden bg-black/60 backdrop-blur-md custom-scrollbar">
        {children}
      </div>

      {/* Active Status Glow Border */}
      {isActive && !isMobile && (
        <div className="absolute inset-0 pointer-events-none border border-primary/20 rounded-2xl" />
      )}
    </motion.div>
  );
}
