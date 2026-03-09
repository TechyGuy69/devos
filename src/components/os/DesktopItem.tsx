
"use client";

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Folder, FileText } from 'lucide-react';
import { DesktopItem as DesktopItemType } from '@/hooks/use-os';
import { cn } from '@/lib/utils';

interface DesktopItemProps {
  item: DesktopItemType;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onPositionChange: (id: string, x: number, y: number) => void;
}

export function DesktopItem({ item, onRename, onDelete, onPositionChange }: DesktopItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(item.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    onRename(item.id, tempName);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setIsEditing(false);
      onRename(item.id, tempName);
    }
    if (e.key === 'Escape') {
      setIsEditing(false);
      setTempName(item.name);
    }
  };

  return (
    <motion.div
      drag
      dragMomentum={false}
      onDragEnd={(_, info) => onPositionChange(item.id, item.x + info.offset.x, item.y + info.offset.y)}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="absolute flex flex-col items-center gap-1 group w-20 cursor-default select-none z-10"
      style={{ left: item.x, top: item.y }}
      onDoubleClick={() => setIsEditing(true)}
    >
      <div className="w-14 h-14 rounded-xl glass flex items-center justify-center transition-all group-hover:bg-white/10 group-hover:neon-glow border-white/5">
        {item.type === 'folder' ? (
          <Folder className="w-8 h-8 text-secondary" fill="currentColor" fillOpacity={0.2} />
        ) : (
          <FileText className="w-8 h-8 text-primary" />
        )}
      </div>

      {isEditing ? (
        <input
          ref={inputRef}
          value={tempName}
          onChange={(e) => setTempName(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full bg-primary/20 text-white text-[10px] text-center outline-none border border-primary/40 rounded px-1 py-0.5"
        />
      ) : (
        <span className="text-[10px] font-medium text-white text-center drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] px-1 line-clamp-2 max-w-full group-hover:bg-white/10 rounded transition-colors">
          {item.name}
        </span>
      )}
    </motion.div>
  );
}
