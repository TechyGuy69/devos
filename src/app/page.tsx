
"use client";

import { useOS } from '@/hooks/use-os';
import { Desktop } from '@/components/os/Desktop';
import { Dock } from '@/components/os/Dock';
import { WindowFrame } from '@/components/os/WindowFrame';
import { StartMenu } from '@/components/os/StartMenu';
import { CommandPalette } from '@/components/os/CommandPalette';
import { Wallpaper } from '@/components/os/Wallpaper';
import { BootScreen } from '@/components/os/BootScreen';
import { ShutdownScreen } from '@/components/os/ShutdownScreen';
import { PowerOffScreen } from '@/components/os/PowerOffScreen';
import { AnimatePresence, motion } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';

// App components
import { About } from '@/components/apps/About';
import { Projects } from '@/components/apps/Projects';
import { Skills } from '@/components/apps/Skills';
import { Terminal } from '@/components/apps/Terminal';
import { Github } from '@/components/apps/Github';
import { AI } from '@/components/apps/AI';
import { Contact } from '@/components/apps/Contact';
import { TextEditor } from '@/components/apps/TextEditor';
import { FileExplorer } from '@/components/apps/FileExplorer';
import { WallpaperSelector } from '@/components/apps/WallpaperSelector';
import { Education } from '@/components/apps/Education';
import { Experience } from '@/components/apps/Experience';
import { Certifications } from '@/components/apps/Certifications';

const Trash = () => {
  const TrashIcon = APPLICATIONS.find(a => a.id === 'trash')?.icon;
  
  return (
    <div className="h-full flex flex-col items-center justify-center text-white/20 p-8 space-y-4">
      <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
        {TrashIcon && <TrashIcon className="w-10 h-10" />}
      </div>
      <p className="text-sm font-medium tracking-widest uppercase">The Recycle Bin is empty</p>
    </div>
  );
};

export default function OSPage() {
  const os = useOS();

  const renderAppContent = (win: any) => {
    switch (win.appId) {
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'skills': return <Skills />;
      case 'experience': return <Experience />;
      case 'education': return <Education />;
      case 'certifications': return <Certifications />;
      case 'terminal': return <Terminal openApp={os.openApp} />;
      case 'github': return <Github />;
      case 'ai': return <AI />;
      case 'contact': return <Contact />;
      case 'editor': return <TextEditor fileId={win.metadata?.fileId} />;
      case 'explorer': return <FileExplorer folderId={win.metadata?.folderId} />;
      case 'wallpaper-selector': return <WallpaperSelector />;
      case 'trash': return <Trash />;
      default: return <div className="p-8">Application not found.</div>;
    }
  };

  if (!os.isSystemInitialized) {
    return <div className="w-screen h-screen bg-black" />;
  }

  return (
    <main 
      className="relative w-screen h-screen overflow-hidden font-body bg-black"
      style={{ '--primary': os.accentColor } as React.CSSProperties}
    >
      <AnimatePresence mode="sync">
        {os.powerState === 'poweredOff' && (
          <PowerOffScreen key="power-off" onPowerOn={os.powerOn} />
        )}

        {os.powerState === 'booting' && (
          <BootScreen key="boot" onComplete={os.setRunning} />
        )}

        {os.powerState === 'running' && (
          <motion.div 
            key="os-running-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* 1. Wallpaper Layer (z-0) */}
            <div className="absolute inset-0 z-0">
              <Wallpaper wallpaperId={os.currentWallpaperId} />
            </div>

            {/* 2. Desktop Icons Layer (z-100) */}
            <div className="absolute inset-0 z-[100]">
              <Desktop 
                onOpenApp={os.openApp} 
                fileSystem={os.fileSystem}
                createItem={os.createItem}
                deleteItem={os.deleteItem}
                renameItem={os.renameItem}
                updateItemPosition={os.updateItemPosition}
                onRefresh={() => {}}
                onWallpaperChange={() => os.openApp('wallpaper-selector', 'Settings')}
                onAccentChange={os.setAccentColor}
                onShutdown={os.shutdown}
              />
            </div>

            {/* 3. Window Manager Layer (z-600) */}
            <div className="absolute inset-0 z-[600] pointer-events-none">
              <AnimatePresence mode="popLayout">
                {os.openWindows.map((win) => {
                  const app = APPLICATIONS.find(a => a.id === win.appId);
                  return (
                    <div key={win.id} className="pointer-events-auto">
                      <WindowFrame
                        id={win.id}
                        title={win.title}
                        icon={app?.icon}
                        isActive={os.activeWindowId === win.id}
                        isMinimized={win.isMinimized}
                        isMaximized={win.isMaximized}
                        zIndex={win.zIndex}
                        onFocus={() => os.focusWindow(win.id)}
                        onClose={() => os.closeWindow(win.id)}
                        onMinimize={() => os.minimizeWindow(win.id)}
                        onMaximize={() => os.toggleMaximize(win.id)}
                      >
                        {renderAppContent(win)}
                      </WindowFrame>
                    </div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* 4. Start Menu Layer (z-800) */}
            <div className="z-[800] relative pointer-events-none">
              <StartMenu 
                isOpen={os.isStartMenuOpen} 
                onClose={() => os.setIsStartMenuOpen(false)} 
                onOpenApp={os.openApp}
                onShutdown={os.shutdown}
                onRestart={os.restart}
              />
            </div>

            {/* 5. Dock & Command Palette Layer (z-900) */}
            <div className="z-[900] relative h-full pointer-events-none">
              <div className="absolute inset-0 pointer-events-none">
                <CommandPalette 
                  isOpen={os.isCommandPaletteOpen} 
                  onClose={() => os.setIsCommandPaletteOpen(false)} 
                  onOpenApp={os.openApp} 
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 pointer-events-auto">
                <Dock 
                  openWindows={os.openWindows} 
                  activeWindowId={os.activeWindowId}
                  onFocus={os.focusWindow}
                  onOpenApp={os.openApp}
                  onStartToggle={() => os.setIsStartMenuOpen(!os.isStartMenuOpen)}
                  onSearchToggle={() => os.setIsCommandPaletteOpen(true)}
                />
              </div>
            </div>
          </motion.div>
        )}

        {(os.powerState === 'shuttingDown' || os.powerState === 'restarting') && (
          <ShutdownScreen key="shutdown" onComplete={os.setPoweredOff} />
        )}
      </AnimatePresence>
    </main>
  );
}
