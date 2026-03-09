
"use client";

import { useState, useCallback, useEffect } from 'react';

export interface WindowInstance {
  id: string;
  appId: string;
  title: string;
  isMinimized: boolean;
  zIndex: number;
}

export function useOS() {
  const [openWindows, setOpenWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const openApp = useCallback((appId: string, title: string) => {
    setOpenWindows((prev) => {
      const existing = prev.find((w) => w.appId === appId);
      if (existing) {
        setActiveWindowId(existing.id);
        return prev.map((w) => (w.id === existing.id ? { ...w, isMinimized: false } : w));
      }

      const newId = `${appId}-${Date.now()}`;
      const newWindow: WindowInstance = {
        id: newId,
        appId,
        title,
        isMinimized: false,
        zIndex: prev.length + 10,
      };
      setActiveWindowId(newId);
      return [...prev, newWindow];
    });
    setIsStartMenuOpen(false);
  }, []);

  const closeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id));
    if (activeWindowId === id) setActiveWindowId(null);
  }, [activeWindowId]);

  const minimizeWindow = useCallback((id: string) => {
    setOpenWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    );
    if (activeWindowId === id) setActiveWindowId(null);
  }, [activeWindowId]);

  const focusWindow = useCallback((id: string) => {
    setOpenWindows((prev) => {
      const maxZ = Math.max(0, ...prev.map((w) => w.zIndex));
      return prev.map((w) => (w.id === id ? { ...w, zIndex: maxZ + 1, isMinimized: false } : w));
    });
    setActiveWindowId(id);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return {
    openWindows,
    activeWindowId,
    openApp,
    closeWindow,
    minimizeWindow,
    focusWindow,
    isStartMenuOpen,
    setIsStartMenuOpen,
    isCommandPaletteOpen,
    setIsCommandPaletteOpen
  };
}
