
"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';
import { DesktopContextMenu } from './DesktopContextMenu';
import { DesktopItem } from './DesktopItem';
import { cn } from '@/lib/utils';

interface DesktopProps {
  onOpenApp: (appId: string, name: string) => void;
  // Dynamic props from useOS
  desktopItems: any[];
  addDesktopItem: (type: 'folder' | 'file', x: number, y: number) => void;
  removeDesktopItem: (id: string) => void;
  renameDesktopItem: (id: string, name: string) => void;
  updateItemPosition: (id: string, x: number, y: number) => void;
  onRefresh: () => void;
  onWallpaperChange: () => void;
  onAccentChange: (color: string) => void;
  onShutdown: () => void;
}

export function Desktop({ 
  onOpenApp, 
  desktopItems,
  addDesktopItem,
  removeDesktopItem,
  renameDesktopItem,
  updateItemPosition,
  onRefresh,
  onWallpaperChange,
  onAccentChange,
  onShutdown
}: DesktopProps) {
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number } | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleAction = (action: string, payload?: any) => {
    setContextMenu(null);
    switch (action) {
      case 'new-folder':
        addDesktopItem('folder', contextMenu?.x || 100, contextMenu?.y || 100);
        break;
      case 'new-file':
        addDesktopItem('file', contextMenu?.x || 100, contextMenu?.y || 100);
        break;
      case 'refresh':
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 500);
        onRefresh();
        break;
      case 'change-wallpaper':
        onWallpaperChange();
        break;
      case 'set-color':
        onAccentChange(payload);
        break;
      case 'shutdown':
        onShutdown();
        break;
    }
  };

  return (
    <div 
      className="relative w-full h-full overflow-hidden"
      onContextMenu={handleContextMenu}
    >
      {/* Desktop Grid for Static Apps */}
      <div className={cn("desktop-grid transition-opacity duration-300", isRefreshing && "opacity-40 scale-[0.99]")}>
        {APPLICATIONS.map((app) => {
          const Icon = app.icon;
          return (
            <motion.button
              key={app.id}
              onClick={() => onOpenApp(app.id, app.name)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="flex flex-col items-center justify-start gap-2 group outline-none"
            >
              <div 
                className="w-16 h-16 rounded-2xl glass flex items-center justify-center transition-all duration-300 group-hover:neon-glow group-hover:bg-white/[0.08]"
                style={{ borderColor: `${app.color}33` }}
              >
                <Icon 
                  className="w-8 h-8 transition-transform group-hover:scale-110" 
                  style={{ color: app.color }} 
                />
              </div>
              <span className="text-[11px] font-medium text-white/90 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-1 line-clamp-2 max-w-[80px]">
                {app.name}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Dynamic File System Items */}
      <AnimatePresence>
        {desktopItems.map(item => (
          <DesktopItem 
            key={item.id} 
            item={item} 
            onRename={renameDesktopItem}
            onDelete={removeDesktopItem}
            onPositionChange={updateItemPosition}
          />
        ))}
      </AnimatePresence>

      {/* Context Menu */}
      <AnimatePresence>
        {contextMenu && (
          <DesktopContextMenu 
            x={contextMenu.x} 
            y={contextMenu.y} 
            onClose={() => setContextMenu(null)}
            onAction={handleAction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
