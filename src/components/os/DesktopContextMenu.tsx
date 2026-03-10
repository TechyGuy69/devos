
"use client";

import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderPlus, 
  FilePlus, 
  RefreshCw, 
  Image as ImageIcon, 
  Palette, 
  Power, 
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onAction: (action: string, payload?: any) => void;
}

export function DesktopContextMenu({ x, y, onClose, onAction }: ContextMenuProps) {
  const menuItems = [
    { 
      label: 'New', 
      icon: PlusIcon, 
      submenu: [
        { label: 'Folder', icon: FolderPlus, action: 'new-folder' },
        { label: 'Text File', icon: FilePlus, action: 'new-file' },
      ]
    },
    { label: 'Refresh', icon: RefreshCw, action: 'refresh' },
    { separator: true },
    { label: 'Change Wallpaper', icon: ImageIcon, action: 'change-wallpaper' },
    { 
      label: 'Accent Color', 
      icon: Palette, 
      submenu: [
        { label: 'Default Purple', color: '255 91% 65%', action: 'set-color' },
        { label: 'Sky Blue', color: '204 100% 76%', action: 'set-color' },
        { label: 'Neon Green', color: '142 70% 55%', action: 'set-color' },
        { label: 'Hot Pink', color: '330 90% 65%', action: 'set-color' },
        { label: 'Solar Orange', color: '24 95% 60%', action: 'set-color' },
      ]
    },
    { separator: true },
    { label: 'Shutdown', icon: Power, action: 'shutdown', destructive: true },
  ];

  return (
    <>
      <div className="fixed inset-0 z-[799]" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.1 }}
        className="fixed z-[800] glass-dark rounded-xl border border-white/10 shadow-2xl py-1.5 min-w-[180px] overflow-visible"
        style={{ left: x, top: y }}
      >
        {menuItems.map((item, idx) => {
          if (item.separator) return <div key={idx} className="h-px bg-white/5 my-1.5 mx-1" />;
          
          return (
            <div key={idx} className="relative group/item">
              <button
                onClick={() => !item.submenu && onAction(item.action!)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors hover:bg-primary hover:text-white outline-none",
                  item.destructive ? "text-destructive hover:bg-destructive" : "text-white/80"
                )}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <item.icon className="w-3.5 h-3.5" />}
                  <span>{item.label}</span>
                </div>
                {item.submenu && <ChevronRight className="w-3 h-3 opacity-40" />}
              </button>

              {item.submenu && (
                <div className="absolute left-full top-0 ml-0.5 hidden group-hover/item:block">
                  <div className="glass-dark rounded-xl border border-white/10 shadow-2xl py-1.5 min-w-[140px]">
                    {item.submenu.map((sub, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => onAction(sub.action!, sub.color)}
                        className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-white/80 transition-colors hover:bg-primary hover:text-white outline-none"
                      >
                        {sub.icon && <sub.icon className="w-3.5 h-3.5" />}
                        {sub.color && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: `hsl(${sub.color})` }} />}
                        <span>{sub.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </motion.div>
    </>
  );
}

function PlusIcon(props: any) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
