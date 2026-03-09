"use client";

import { motion } from 'framer-motion';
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
      initial={{ scale: 0.95, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.95, opacity: 0, y: 20 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      drag={!isMaximized}
      dragMomentum={false}
      onMouseDown={onFocus}
      style={{ zIndex }}
      className={cn(
        "fixed flex flex-col overflow-hidden glass-dark transition-shadow duration-300",
        isMaximized 
          ? "inset-0 m-0 rounded-none w-full h-[calc(100vh-80px)]" 
          : "top-[10%] left-[15%] w-[850px] h-[550px] rounded-[1.2rem] neon-border",
        isActive 
          ? "shadow-[0_20px_50px_rgba(0,0,0,0.6)] ring-1 ring-primary/30 z-50" 
          : "opacity-95 shadow-xl grayscale-[0.1]"
      )}
    >
      {/* Title Bar */}
      <div 
        className="h-11 flex items-center justify-between px-5 bg-white/[0.03] border-b border-white/[0.08] cursor-default select-none shrink-0"
        onDoubleClick={() => setIsMaximized(!isMaximized)}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-4 h-4 text-primary" />}
          <span className="text-[13px] font-headline font-bold tracking-tight text-white/70 uppercase">
            {title}
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-3 h-3 rounded-full bg-yellow-500/30 hover:bg-yellow-500/80 transition-colors border border-yellow-500/20"
          />
          <button 
            onClick={(e) => { e.stopPropagation(); setIsMaximized(!isMaximized); }}
            className="w-3 h-3 rounded-full bg-green-500/30 hover:bg-green-500/80 transition-colors border border-green-500/20"
          />
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-3 h-3 rounded-full bg-destructive/30 hover:bg-destructive/80 transition-colors border border-destructive/20"
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-black/30 backdrop-blur-md">
        {children}
      </div>

      {/* Resize Handle (only visible when not maximized) */}
      {!isMaximized && (
        <div className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize" />
      )}
    </motion.div>
  );
}
