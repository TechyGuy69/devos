
"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { WALLPAPERS } from '@/lib/os-data';

export type PowerState = 'booting' | 'running' | 'shuttingDown' | 'poweredOff' | 'restarting';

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

interface OSContextType {
  openWindows: WindowInstance[];
  activeWindowId: string | null;
  openApp: (appId: string, title: string, metadata?: WindowInstance['metadata']) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  focusWindow: (id: string) => void;
  isStartMenuOpen: boolean;
  setIsStartMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  isCommandPaletteOpen: boolean;
  setIsCommandPaletteOpen: (open: boolean) => void;
  powerState: PowerState;
  shutdown: () => void;
  restart: () => void;
  powerOn: () => void;
  setRunning: () => void;
  setPoweredOff: () => void;
  isSystemInitialized: boolean;
  fileSystem: FSItem[];
  createItem: (type: 'folder' | 'file', parentId: string, x?: number, y?: number) => FSItem;
  deleteItem: (id: string) => void;
  renameItem: (id: string, name: string) => void;
  updateItemPosition: (id: string, x: number, y: number) => void;
  updateFileContent: (id: string, content: string) => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
  currentWallpaperId: string;
  setCurrentWallpaperId: (id: string) => void;
}

const OSContext = createContext<OSContextType | null>(null);

const WINDOW_BASE_Z = 600;
const WINDOW_MAX_Z = 799;

export function OSProvider({ children }: { children: ReactNode }) {
  const [openWindows, setOpenWindows] = useState<WindowInstance[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [powerState, setPowerState] = useState<PowerState>('poweredOff');
  const [isSystemInitialized, setIsSystemInitialized] = useState(false);
  
  const [fileSystem, setFileSystem] = useState<FSItem[]>([]);
  const [accentColor, setAccentColor] = useState('255 91% 65%'); 
  const [currentWallpaperId, setCurrentWallpaperId] = useState('aurora');

  // Initialize and Load Persistence
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const savedFS = localStorage.getItem('devos_fs');
    if (savedFS) {
      try {
        const parsed = JSON.parse(savedFS);
        if (Array.isArray(parsed)) {
          setFileSystem(parsed);
        } else {
          setFileSystem([]);
        }
      } catch (e) {
        setFileSystem([]);
      }
    } else {
      // Default file on desktop
      setFileSystem([{
        id: 'resume-file',
        name: 'Resume.txt',
        type: 'file',
        parentId: 'desktop',
        x: 40,
        y: 240,
        content: "Usnish Banerjee\nFull-Stack Developer\n\nContact: banerjeeusnish2@gmail.com\nLocation: Kolkata, India\n\nSkills: React, Next.js, Node.js, Firebase, Java, Python\nEducation: BCA Student at Techno Main Salt Lake"
      }]);
    }

    const savedAccent = localStorage.getItem('devos_accent');
    if (savedAccent) setAccentColor(savedAccent);

    const savedWallpaper = localStorage.getItem('devos_wallpaper');
    if (savedWallpaper && WALLPAPERS.some(w => w.id === savedWallpaper)) {
      setCurrentWallpaperId(savedWallpaper);
    }

    const isRunning = sessionStorage.getItem('portfolio_running');
    if (isRunning === 'true') {
      setPowerState('running');
    }
    
    setIsSystemInitialized(true);
  }, []);

  // Save Persistence
  useEffect(() => {
    if (isSystemInitialized) {
      localStorage.setItem('devos_fs', JSON.stringify(fileSystem));
      localStorage.setItem('devos_accent', accentColor);
      localStorage.setItem('devos_wallpaper', currentWallpaperId);
    }
  }, [fileSystem, accentColor, currentWallpaperId, isSystemInitialized]);

  const focusWindow = useCallback((id: string) => {
    setOpenWindows((prev) => {
      const currentMax = Math.max(WINDOW_BASE_Z, ...prev.map((w) => w.zIndex));
      const nextZ = currentMax >= WINDOW_MAX_Z ? WINDOW_BASE_Z : currentMax + 1;
      
      return prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w));
    });
    setActiveWindowId(id);
  }, []);

  const openApp = useCallback((appId: string, title: string, metadata?: WindowInstance['metadata']) => {
    setIsStartMenuOpen(false); 
    setIsCommandPaletteOpen(false);

    setOpenWindows((prev) => {
      const existing = prev.find((w) => {
        if (appId === 'editor' && metadata?.fileId) return w.metadata?.fileId === metadata.fileId;
        if (appId === 'explorer' && metadata?.folderId) return w.metadata?.folderId === metadata.folderId;
        return w.appId === appId;
      });

      if (existing) {
        setTimeout(() => focusWindow(existing.id), 0);
        return prev;
      }

      const newId = `${appId}-${Date.now()}`;
      const currentMax = Math.max(WINDOW_BASE_Z, ...prev.map((w) => w.zIndex));
      const nextZ = currentMax >= WINDOW_MAX_Z ? WINDOW_BASE_Z : currentMax + 1;
      
      const newWindow: WindowInstance = {
        id: newId, appId, title, isMinimized: false, isMaximized: false, zIndex: nextZ, metadata
      };
      
      return [...prev, newWindow];
    });

    setTimeout(() => {
      setOpenWindows(prev => {
        const win = prev.find(w => {
          if (appId === 'editor' && metadata?.fileId) return w.metadata?.fileId === metadata.fileId;
          if (appId === 'explorer' && metadata?.folderId) return w.metadata?.folderId === metadata.folderId;
          return w.appId === appId;
        });
        if (win) {
          setActiveWindowId(win.id);
          return prev.map(w => w.id === win.id ? { ...w, isMinimized: false } : w);
        }
        return prev;
      });
    }, 0);

  }, [focusWindow]);

  const closeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id));
    setActiveWindowId((current) => (current === id ? null : current));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)));
    setActiveWindowId((current) => (current === id ? null : current));
  }, []);

  const toggleMaximize = useCallback((id: string) => {
    setOpenWindows((prev) => prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized, isMinimized: false } : w)));
    focusWindow(id);
  }, [focusWindow]);

  const shutdown = useCallback(() => {
    setIsStartMenuOpen(false);
    setIsCommandPaletteOpen(false);
    setPowerState('shuttingDown');
    sessionStorage.removeItem('portfolio_running');
  }, []);

  const restart = useCallback(() => {
    setIsStartMenuOpen(false);
    setIsCommandPaletteOpen(false);
    setPowerState('shuttingDown');
    setTimeout(() => {
      setPowerState('booting');
    }, 2000);
  }, []);

  const powerOn = useCallback(() => setPowerState('booting'), []);

  const setRunning = useCallback(() => {
    setPowerState('running');
    sessionStorage.setItem('portfolio_running', 'true');
  }, []);

  const setPoweredOff = useCallback(() => {
    setOpenWindows([]);
    setActiveWindowId(null);
    setPowerState('poweredOff');
  }, []);

  const createItem = useCallback((type: 'folder' | 'file', parentId: string, x: number = 100, y: number = 100) => {
    const newItem: FSItem = {
      id: `item-${Date.now()}`,
      type,
      name: type === 'folder' ? 'New Folder' : 'New File.txt',
      content: type === 'file' ? '' : undefined,
      parentId, x, y
    };
    setFileSystem(prev => [...prev, newItem]);
    return newItem;
  }, []);

  const deleteItem = useCallback((id: string) => {
    setFileSystem(prev => prev.filter(item => item.id !== id));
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
        if (powerState === 'running') {
          e.preventDefault();
          setIsStartMenuOpen(false);
          setIsCommandPaletteOpen(prev => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [powerState]);

  const value = {
    openWindows, activeWindowId, openApp, closeWindow, minimizeWindow, toggleMaximize, focusWindow,
    isStartMenuOpen, setIsStartMenuOpen, isCommandPaletteOpen, setIsCommandPaletteOpen,
    powerState, shutdown, restart, powerOn, setRunning, setPoweredOff, isSystemInitialized,
    fileSystem, createItem, deleteItem, renameItem, updateItemPosition, updateFileContent,
    accentColor, setAccentColor, currentWallpaperId, setCurrentWallpaperId
  };

  return <OSContext.Provider value={value}>{children}</OSContext.Provider>;
}

export function useOS() {
  const context = useContext(OSContext);
  if (!context) throw new Error('useOS must be used within an OSProvider');
  return context;
}
