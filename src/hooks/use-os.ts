
"use client";

import { useState, useCallback, useEffect } from 'react';

export type PowerState = 'booting' | 'running' | 'shuttingDown' | 'poweredOff';

export interface WindowInstance {
  id: string;
  appId: string;
  title: string;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export interface DesktopItem {
  id: string;
  type: 'folder' | 'file';
  name: string;
  x: number;
  y: number;
}

export function useOS() {
  const [openWindows, setOpenWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [powerState, setPowerState] = useState<PowerState>('poweredOff');
  
  // Desktop & Customization State
  const [desktopItems, setDesktopItems] = useState<DesktopItem[]>([]);
  const [accentColor, setAccentColor] = useState('255 91% 65%'); // Default primary #7F55F7
  const [currentWallpaperId, setCurrentWallpaperId] = useState('desktop-wallpaper');

  // Initialize power state based on session
  useEffect(() => {
    const isRunning = sessionStorage.getItem('portfolio_running');
    if (isRunning === 'true') {
      setPowerState('running');
    }
  }, []);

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

  const openApp = useCallback((appId: string, title: string) => {
    let existingId: string | null = null;
    
    setOpenWindows((prev) => {
      const existing = prev.find((w) => w.appId === appId);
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

  // Desktop Actions
  const addDesktopItem = useCallback((type: 'folder' | 'file', x: number, y: number) => {
    const newItem: DesktopItem = {
      id: `item-${Date.now()}`,
      type,
      name: type === 'folder' ? 'New Folder' : 'New Text File.txt',
      x,
      y
    };
    setDesktopItems(prev => [...prev, newItem]);
  }, []);

  const removeDesktopItem = useCallback((id: string) => {
    setDesktopItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const renameDesktopItem = useCallback((id: string, newName: string) => {
    setDesktopItems(prev => prev.map(item => item.id === id ? { ...item, name: newName } : item));
  }, []);

  const updateItemPosition = useCallback((id: string, x: number, y: number) => {
    setDesktopItems(prev => prev.map(item => item.id === id ? { ...item, x, y } : item));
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
    // Desktop stuff
    desktopItems,
    addDesktopItem,
    removeDesktopItem,
    renameDesktopItem,
    updateItemPosition,
    accentColor,
    setAccentColor,
    currentWallpaperId,
    setCurrentWallpaperId
  };
}
