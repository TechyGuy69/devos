
"use client";

import { useOS } from '@/hooks/use-os';
import { Desktop } from '@/components/os/Desktop';
import { Taskbar } from '@/components/os/Taskbar';
import { WindowFrame } from '@/components/os/WindowFrame';
import { StartMenu } from '@/components/os/StartMenu';
import { CommandPalette } from '@/components/os/CommandPalette';
import { AnimatePresence } from 'framer-motion';
import { APPLICATIONS } from '@/lib/os-data';

// App dynamic imports
import { About } from '@/components/apps/About';
import { Projects } from '@/components/apps/Projects';
import { Skills } from '@/components/apps/Skills';
import { Terminal } from '@/components/apps/Terminal';
import { Github } from '@/components/apps/Github';
import { AI } from '@/components/apps/AI';
import { Contact } from '@/components/apps/Contact';

export default function OSPage() {
  const os = useOS();

  const renderAppContent = (appId: string) => {
    switch (appId) {
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'skills': return <Skills />;
      case 'terminal': return <Terminal />;
      case 'github': return <Github />;
      case 'ai': return <AI />;
      case 'contact': return <Contact />;
      default: return <div className="p-8">Application not found.</div>;
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-background">
      {/* Desktop Layer */}
      <Desktop onOpenApp={os.openApp} />

      {/* Windows Layer */}
      <AnimatePresence>
        {os.openWindows.map((win) => {
          const app = APPLICATIONS.find(a => a.id === win.appId);
          return (
            <WindowFrame
              key={win.id}
              id={win.id}
              title={win.title}
              icon={app?.icon}
              isActive={os.activeWindowId === win.id}
              isMinimized={win.isMinimized}
              zIndex={win.zIndex}
              onFocus={() => os.focusWindow(win.id)}
              onClose={() => os.closeWindow(win.id)}
              onMinimize={() => os.minimizeWindow(win.id)}
            >
              {renderAppContent(win.appId)}
            </WindowFrame>
          );
        })}
      </AnimatePresence>

      {/* Start Menu Overlay */}
      <StartMenu 
        isOpen={os.isStartMenuOpen} 
        onClose={() => os.setIsStartMenuOpen(false)} 
        onOpenApp={os.openApp}
      />

      {/* Command Palette Overlay */}
      <CommandPalette 
        isOpen={os.isCommandPaletteOpen} 
        onClose={() => os.setIsCommandPaletteOpen(false)} 
        onOpenApp={os.openApp} 
      />

      {/* UI Overlay (Taskbar) */}
      <Taskbar 
        openWindows={os.openWindows} 
        activeWindowId={os.activeWindowId}
        onFocus={os.focusWindow}
        onStartToggle={() => os.setIsStartMenuOpen(!os.isStartMenuOpen)}
        onSearchToggle={() => os.setIsCommandPaletteOpen(true)}
      />
    </main>
  );
}
