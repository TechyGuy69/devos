
"use client";

import { useState, useCallback, useEffect, useRef } from 'react';

export type PowerState = 'booting' | 'running' | 'shuttingDown' | 'poweredOff';

export interface FSItem {
  id: string;
  name: string;
  type: 'folder' | 'file';
  content?: string;
  parentId: string | 'desktop';
  x: number;
  y: number;
}

export interface WindowInstance {
  id: string;
  appId: string;
  title: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  metadata?: {
    fileId?: string;
    folderId?: string;
  };
}

export function useOS() {
  const [openWindows, setOpenWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [powerState, setPowerState] = useState<PowerState>('poweredOff');
  const [isSystemInitialized, setIsSystemInitialized] = useState(false);
  
  // File System State
  const [fileSystem, setFileSystem] = useState<FSItem[]>([]);
  const [accentColor, setAccentColor] = useState('255 91% 65%'); 
  const [currentWallpaperId, setCurrentWallpaperId] = useState('desktop-wallpaper');

  // Initialize and Load Persistence
  useEffect(() => {
    if (isSystemInitialized) return;
    
    // Check if system was already running in this session
    const isRunning = sessionStorage.getItem('portfolio_running');
    if (isRunning === 'true') {
      setPowerState('running');
    }

    // Load File System
    const savedFS = localStorage.getItem('devos_fs');
    if (savedFS) {
      try {
        const parsed = JSON.parse(savedFS);
        // Ensure clean slate as requested (filter legacy items if any)
        const filtered = parsed.filter((item: FSItem) => 
          item.name !== 'README.txt' && 
          item.name !== 'My Projects' &&
          item.name !== 'readme.text' &&
          item.name !== 'my project'
        );
        setFileSystem(filtered);
      } catch (e) {
        setFileSystem([]);
      }
    }

    const savedAccent = localStorage.getItem('devos_accent');
    if (savedAccent) setAccentColor(savedAccent);

    const savedWallpaper = localStorage.getItem('devos_wallpaper');
    if (savedWallpaper) setCurrentWallpaperId(savedWallpaper);
    
    setIsSystemInitialized(true);
  }, [isSystemInitialized]);

  // Save Persistence
  useEffect(() => {
    if (isSystemInitialized) {
      localStorage.setItem('devos_fs', JSON.stringify(fileSystem));
    }
  }, [fileSystem, isSystemInitialized]);

  useEffect(() => {
    if (isSystemInitialized) {
      localStorage.setItem('devos_accent', accentColor);
    }
  }, [accentColor, isSystemInitialized]);

  useEffect(() => {
    if (isSystemInitialized) {
      localStorage.setItem('devos_wallpaper', currentWallpaperId);
    }
  }, [currentWallpaperId, isSystemInitialized]);

  const focusWindow = useCallback((id: string) => {
    setOpenWindows((prev) => {
      const maxZ = Math.max(0, ...prev.map((w) => w.zIndex));
      return prev.map((w) => {
        if (w.id === id) {
          return { ...w, zIndex: maxZ + 1, isMinimized: false };
        }
        return w;
      });
    });
    setActiveWindowId(id);
  }, []);

  const openApp = useCallback((appId: string, title: string, metadata?: WindowInstance['metadata']) => {
    let existingId: string | null = null;
    
    setOpenWindows((prev) => {
      const existing = prev.find((w) => {
        if (appId === 'editor' && metadata?.fileId) return w.metadata?.fileId === metadata.fileId;
        if (appId === 'explorer' && metadata?.folderId) return w.metadata?.folderId === metadata.folderId;
        return w.appId === appId;
      });

      if (existing) {
        existingId = existing.id;
        return prev;
      }

      const newId = `${appId}-${Date.now()}`;
      const maxZ = Math.max(0, ...prev.map((w) => w.zIndex));
      const newWindow: WindowInstance = {
        id: newId,
        appId,
        title,
        isMinimized: false,
        isMaximized: false,
        zIndex: maxZ + 1,
        metadata
      };
      setActiveWindowId(newId);
      return [...prev, newWindow];
    });

    if (existingId) {
      focusWindow(existingId);
    }
    
    setIsStartMenuOpen(false);
  }, [focusWindow]);

  const closeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((current) => (current === id ? null : current));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    setActiveWindowId((current) => (current === id ? null : current));
  }, []);

  const toggleMaximize = useCallback((id: string) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized, isMinimized: false } : w))
    );
    focusWindow(id);
  }, [focusWindow]);

  const shutdown = useCallback(() => {
    setIsStartMenuOpen(false);
    setIsCommandPaletteOpen(false);
    setPowerState('shuttingDown');
    sessionStorage.removeItem('portfolio_running');
  }, []);

  const powerOn = useCallback(() => {
    setPowerState('booting');
  }, []);

  const setRunning = useCallback(() => {
    setPowerState('running');
    sessionStorage.setItem('portfolio_running', 'true');
  }, []);

  const setPoweredOff = useCallback(() => {
    setOpenWindows([]);
    setActiveWindowId(null);
    setPowerState('poweredOff');
  }, []);

  // File System Actions
  const createItem = useCallback((type: 'folder' | 'file', parentId: string | 'desktop', x: number = 100, y: number = 100) => {
    const newItem: FSItem = {
      id: `item-${Date.now()}`,
      type,
      name: type === 'folder' ? 'New Folder' : 'New File.txt',
      content: type === 'file' ? '' : undefined,
      parentId,
      x,
      y
    };
    setFileSystem(prev => [...prev, newItem]);
    return newItem;
  }, []);

  const deleteItem = useCallback((id: string) => {
    setFileSystem(prev => {
      const toDelete = new Set([id]);
      const findChildren = (pid: string) => {
        prev.filter(i => i.parentId === pid).forEach(child => {
          toDelete.add(child.id);
          if (child.type === 'folder') findChildren(child.id);
        });
      };
      findChildren(id);
      return prev.filter(item => !toDelete.has(item.id));
    });
  }, []);

  const renameItem = useCallback((id: string, newName: string) => {
    setFileSystem(prev => prev.map(item => item.id === id ? { ...item, name: newName } : item));
  }, []);

  const updateItemPosition = useCallback((id: string, x: number, y: number) => {
    setFileSystem(prev => prev.map(item => item.id === id ? { ...item, x, y } : item));
  }, []);

  const updateFileContent = useCallback((id: string, content: string) => {
    setFileSystem(prev => prev.map(item => item.id === id ? { ...item, content } : item));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (powerState === 'running') {
          setIsCommandPaletteOpen(prev => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [powerState]);

  return {
    openWindows,
    activeWindowId,
    openApp,
    closeWindow,
    minimizeWindow,
    toggleMaximize,
    focusWindow,
    isStartMenuOpen,
    setIsStartMenuOpen,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    powerState,
    shutdown,
    powerOn,
    setRunning,
    setPoweredOff,
    isSystemInitialized,
    // File System
    fileSystem,
    createItem,
    deleteItem,
    renameItem,
    updateItemPosition,
    updateFileContent,
    accentColor,
    setAccentColor,
    currentWallpaperId,
    setCurrentWallpaperId
  };
}
