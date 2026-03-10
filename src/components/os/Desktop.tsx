
"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';
import { DesktopContextMenu } from './DesktopContextMenu';
import { DesktopItem } from './DesktopItem';
import { cn } from '@/lib/utils';
import { FSItem } from '@/hooks/use-os';

interface DesktopProps {
  onOpenApp: (appId: string, name: string, metadata?: any) => void;
  fileSystem: FSItem[];
  createItem: (type: 'folder' | 'file', parentId: string, x: number, y: number) => void;
  deleteItem: (id: string) => void;
  renameItem: (id: string, name: string) => void;
  updateItemPosition: (id: string, x: number, y: number) => void;
  onRefresh: () => void;
  onWallpaperChange: () => void;
  onAccentChange: (color: string) => void;
  onShutdown: () => void;
}

const DESKTOP_SHORTCUTS = ['about', 'projects', 'trash'];

export function Desktop({ 
  onOpenApp, 
  fileSystem,
  createItem,
  deleteItem,
  renameItem,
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
        createItem('folder', 'desktop', contextMenu?.x || 100, contextMenu?.y || 100);
        break;
      case 'new-file':
        createItem('file', 'desktop', contextMenu?.x || 100, contextMenu?.y || 100);
        break;
      case 'refresh':
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 500);
        onRefresh();
        break;
      case 'change-wallpaper':
        onOpenApp('wallpaper-selector', 'Settings');
        break;
      case 'set-color':
        onAccentChange(payload);
        break;
      case 'shutdown':
        onShutdown();
        break;
    }
  };

  const desktopItems = fileSystem.filter(item => item.parentId === 'desktop');

  return (
    <div 
      className="relative w-full h-full overflow-hidden"
      onContextMenu={handleContextMenu}
    >
      {/* Important Shortcuts Grid */}
      <div className={cn("desktop-grid transition-opacity duration-300", isRefreshing && "opacity-40 scale-[0.99]")}>
        {APPLICATIONS.filter(a => DESKTOP_SHORTCUTS.includes(a.id)).map((app) => {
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

      {/* Dynamic File System Items (e.g. Resume.txt) */}
      <AnimatePresence>
        {desktopItems.map(item => (
          <DesktopItem 
            key={item.id} 
            item={item} 
            onRename={renameItem}
            onDelete={deleteItem}
            onPositionChange={updateItemPosition}
            onOpen={() => {
              if (item.type === 'folder') {
                onOpenApp('explorer', item.name, { folderId: item.id });
              } else {
                onOpenApp('editor', item.name, { fileId: item.id });
              }
            }}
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
