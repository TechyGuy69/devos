
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Square, Maximize2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReactNode, useState } from 'react';

interface WindowFrameProps {
  id: string;
  title: string;
  isActive: boolean;
  isMinimized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onFocus: () => void;
  children: ReactNode;
  icon?: any;
}

export function WindowFrame({
  title,
  isActive,
  isMinimized,
  zIndex,
  onClose,
  onMinimize,
  onFocus,
  children,
  icon: Icon
}: WindowFrameProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  if (isMinimized) return null;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      drag={!isMaximized}
      dragMomentum={false}
      onMouseDown={onFocus}
      style={{ zIndex }}
      className={cn(
        "fixed transition-shadow duration-200",
        isMaximized 
          ? "inset-0 m-0 rounded-none w-full h-[calc(100vh-48px)]" 
          : "top-[15%] left-[20%] w-[800px] h-[500px] rounded-xl overflow-hidden glass-dark neon-border",
        isActive ? "shadow-2xl ring-1 ring-primary/30" : "opacity-90 shadow-lg grayscale-[0.2]"
      )}
    >
      {/* Title Bar */}
      <div 
        className="h-10 flex items-center justify-between px-4 bg-white/5 border-b border-white/10 cursor-default select-none"
        onDoubleClick={() => setIsMaximized(!isMaximized)}
      >
        <div className="flex items-center gap-2">
          {Icon && <Icon className="w-4 h-4 text-primary" />}
          <span className="text-sm font-headline tracking-tight text-white/80">{title}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="p-1.5 rounded-md hover:bg-white/10 transition-colors"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}
            className="p-1.5 rounded-md hover:bg-white/10 transition-colors"
          >
            {isMaximized ? <Square className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="p-1.5 rounded-md hover:bg-destructive/80 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto h-[calc(100%-40px)] bg-black/40">
        {children}
      </div>
    </motion.div>
  );
}
