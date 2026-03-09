
"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FileText, Trash2, Edit2, ExternalLink } from 'lucide-react';
import { FSItem } from '@/hooks/use-os';
import { cn } from '@/lib/utils';

interface DesktopItemProps {
  item: FSItem;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
  onPositionChange: (id: string, x: number, y: number) => void;
  onOpen: () => void;
}

export function DesktopItem({ item, onRename, onDelete, onPositionChange, onOpen }: DesktopItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(item.name);
  const [isContextMenuOpen, setIsContextMenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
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

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuPos({ x: e.clientX, y: e.clientY });
    setIsContextMenuOpen(true);
  };

  return (
    <>
      <motion.div
        drag
        dragMomentum={false}
        onDragEnd={(_, info) => onPositionChange(item.id, item.x + info.offset.x, item.y + info.offset.y)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        className="absolute flex flex-col items-center gap-1 group w-20 cursor-default select-none z-[200]"
        style={{ left: item.x, top: item.y }}
        onDoubleClick={onOpen}
        onContextMenu={handleRightClick}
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

      <AnimatePresence>
        {isContextMenuOpen && (
          <>
            <div className="fixed inset-0 z-[849]" onClick={() => setIsContextMenuOpen(false)} onContextMenu={(e) => { e.preventDefault(); setIsContextMenuOpen(false); }} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed z-[850] glass-dark rounded-xl border border-white/10 shadow-2xl py-1 min-w-[140px]"
              style={{ left: menuPos.x, top: menuPos.y }}
            >
              <button onClick={() => { setIsContextMenuOpen(false); onOpen(); }} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-white/80 hover:bg-primary hover:text-white transition-colors outline-none">
                <ExternalLink className="w-3.5 h-3.5" /> Open
              </button>
              <button onClick={() => { setIsContextMenuOpen(false); setIsEditing(true); }} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-white/80 hover:bg-primary hover:text-white transition-colors outline-none">
                <Edit2 className="w-3.5 h-3.5" /> Rename
              </button>
              <div className="h-px bg-white/5 my-1" />
              <button onClick={() => { setIsContextMenuOpen(false); onDelete(item.id); }} className="w-full flex items-center gap-2 px-3 py-2 text-[11px] text-destructive hover:bg-destructive hover:text-white transition-colors outline-none">
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
