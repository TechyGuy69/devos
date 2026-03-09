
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
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

export default function OSPage() {
  const os = useOS();

  const renderAppContent = (win: any) => {
    switch (win.appId) {
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'skills': return <Skills />;
      case 'terminal': return <Terminal openApp={os.openApp} />;
      case 'github': return <Github />;
      case 'ai': return <AI />;
      case 'contact': return <Contact />;
      case 'editor': return <TextEditor fileId={win.metadata?.fileId} />;
      case 'explorer': return <FileExplorer folderId={win.metadata?.folderId} />;
      default: return <div className="p-8">Application not found.</div>;
    }
  };

  // Prevent hydration flicker and blank screen by waiting for system initialization
  if (!os.isSystemInitialized) {
    return <div className="w-screen h-screen bg-black" />;
  }

  return (
    <main 
      className="relative w-screen h-screen overflow-hidden font-body bg-black"
      style={{ '--primary': os.accentColor } as React.CSSProperties}
    >
      {/* Immersive background remains visible once system starts or is running */}
      <AnimatePresence>
        {os.powerState !== 'poweredOff' && (
          <Wallpaper key="global-wallpaper" wallpaperId={os.currentWallpaperId} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {os.powerState === 'poweredOff' && (
          <PowerOffScreen key="power-off" onPowerOn={os.powerOn} />
        )}

        {os.powerState === 'booting' && (
          <BootScreen key="boot" onComplete={os.setRunning} />
        )}

        {os.powerState === 'shuttingDown' && (
          <ShutdownScreen key="shutdown" onComplete={os.setPoweredOff} />
        )}

        {os.powerState === 'running' && (
          <motion.div 
            key="os-running-ui"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full z-10"
          >
            {/* Desktop Layer */}
            <Desktop 
              onOpenApp={os.openApp} 
              fileSystem={os.fileSystem}
              createItem={os.createItem}
              deleteItem={os.deleteItem}
              renameItem={os.renameItem}
              updateItemPosition={os.updateItemPosition}
              onRefresh={() => console.log('System refreshed')}
              onWallpaperChange={() => {
                const wallpaperIds = PlaceHolderImages.map(img => img.id);
                const currentIdx = wallpaperIds.indexOf(os.currentWallpaperId);
                const nextIdx = (currentIdx + 1) % wallpaperIds.length;
                os.setCurrentWallpaperId(wallpaperIds[nextIdx]);
              }}
              onAccentChange={os.setAccentColor}
              onShutdown={os.shutdown}
            />

            {/* Window Management Layer */}
            <div className="absolute inset-0 pointer-events-none z-20">
              <AnimatePresence>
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

            {/* UI Overlays Layer */}
            <div className="z-30 relative h-full pointer-events-none">
              <StartMenu 
                isOpen={os.isStartMenuOpen} 
                onClose={() => os.setIsStartMenuOpen(false)} 
                onOpenApp={os.openApp}
                onShutdown={os.shutdown}
              />

              <CommandPalette 
                isOpen={os.isCommandPaletteOpen} 
                onClose={() => os.setIsCommandPaletteOpen(false)} 
                onOpenApp={os.openApp} 
              />

              <Dock 
                openWindows={os.openWindows} 
                activeWindowId={os.activeWindowId}
                onFocus={os.focusWindow}
                onOpenApp={os.openApp}
                onStartToggle={() => os.setIsStartMenuOpen(!os.isStartMenuOpen)}
                onSearchToggle={() => os.setIsCommandPaletteOpen(true)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
