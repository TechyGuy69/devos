
"use client";

import { useOS } from '@/hooks/use-os';
import { Folder, FileText, ChevronRight, Plus, Search, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DesktopItem } from '../os/DesktopItem';

interface FileExplorerProps {
  folderId?: string;
}

export function FileExplorer({ folderId }: FileExplorerProps) {
  const os = useOS();
  const folder = os.fileSystem.find(f => f.id === folderId);
  const items = os.fileSystem.filter(i => i.parentId === folderId);

  if (!folder) return <div className="p-8 text-white/40 italic">Folder not found.</div>;

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c]/60">
      {/* Toolbar */}
      <div className="flex items-center gap-4 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-white/40">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1 text-[11px] font-bold text-white/40 uppercase tracking-widest">
            Root <ChevronRight className="w-3 h-3" /> {folder.name}
          </div>
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <button 
            onClick={() => os.createItem('folder', folderId!)}
            className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-white/60 flex items-center gap-1.5 text-[10px] font-bold uppercase"
          >
            <Plus className="w-4 h-4" /> Folder
          </button>
          <button 
            onClick={() => os.createItem('file', folderId!)}
            className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-white/60 flex items-center gap-1.5 text-[10px] font-bold uppercase"
          >
            <Plus className="w-4 h-4" /> File
          </button>
        </div>
      </div>

      {/* Grid View */}
      <div className="flex-1 p-6 relative overflow-auto custom-scrollbar">
        {items.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white/10 space-y-4">
            <Folder className="w-16 h-16 opacity-20" />
            <p className="text-sm font-medium tracking-widest uppercase">This folder is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-8 items-start">
            <AnimatePresence>
              {items.map(item => (
                <div key={item.id} className="relative scale-90">
                  <DesktopItem 
                    item={{...item, x: 0, y: 0}} 
                    onRename={os.renameItem}
                    onDelete={os.deleteItem}
                    onPositionChange={() => {}} // Relative in explorer
                    onOpen={() => {
                      if (item.type === 'folder') {
                        os.openApp('explorer', item.name, { folderId: item.id });
                      } else {
                        os.openApp('editor', item.name, { fileId: item.id });
                      }
                    }}
                  />
                </div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="px-4 py-1.5 border-t border-white/5 bg-white/[0.01] flex justify-between items-center">
        <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
          {items.length} items
        </span>
      </div>
    </div>
  );
}
