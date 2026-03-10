
"use client";

import { useState, useEffect, useRef } from 'react';
import { Save, FileText, Check, FilePlus, FolderOpen, Download, Type, Monitor } from 'lucide-react';
import { useOS } from '@/hooks/use-os';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TextEditorProps {
  fileId?: string;
}

export function TextEditor({ fileId }: TextEditorProps) {
  const { fileSystem, updateFileContent, createItem, renameItem, openApp } = useOS();
  
  // App State
  const [activeFileId, setActiveFileId] = useState<string | null>(fileId || null);
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('Untitled.txt');
  const [isSaved, setIsSaved] = useState(true);
  const [showFilePicker, setShowFilePicker] = useState(false);
  const [saveAsMode, setSaveAsMode] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Load file content when fileId changes or on initial mount
  useEffect(() => {
    if (activeFileId) {
      const file = fileSystem.find(f => f.id === activeFileId);
      if (file) {
        setContent(file.content || '');
        setFileName(file.name);
        setIsSaved(true);
      }
    } else {
      setContent('');
      setFileName('Untitled.txt');
      setIsSaved(true);
    }
  }, [activeFileId, fileSystem]);

  const handleSave = () => {
    if (activeFileId) {
      updateFileContent(activeFileId, content);
      setIsSaved(true);
      setTimeout(() => setIsSaved(true), 2000);
    } else {
      setSaveAsMode(true);
      setNewFileName('Untitled.txt');
    }
  };

  const handleNew = () => {
    setActiveFileId(null);
    setContent('');
    setFileName('Untitled.txt');
    setIsSaved(true);
  };

  const handleSaveAs = () => {
    const item = createItem('file', 'desktop', 100, 100);
    renameItem(item.id, newFileName.endsWith('.txt') ? newFileName : `${newFileName}.txt`);
    updateFileContent(item.id, content);
    setActiveFileId(item.id);
    setSaveAsMode(false);
  };

  const openExistingFile = (id: string) => {
    setActiveFileId(id);
    setShowFilePicker(false);
  };

  const txtFiles = fileSystem.filter(item => item.type === 'file' && item.name.toLowerCase().endsWith('.txt'));

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c]/90 text-white/90 font-sans">
      {/* Menu Bar */}
      <div className="flex items-center px-2 py-1 bg-white/[0.03] border-b border-white/5 select-none">
        <DropdownMenu>
          <DropdownMenuTrigger className="px-3 py-1 text-[11px] font-medium hover:bg-white/5 rounded transition-colors outline-none">
            File
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-dark border-white/10 min-w-[160px]">
            <DropdownMenuItem onClick={handleNew} className="text-xs flex items-center gap-2">
              <FilePlus className="w-3.5 h-3.5" /> New
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setShowFilePicker(true)} className="text-xs flex items-center gap-2">
              <FolderOpen className="w-3.5 h-3.5" /> Open...
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem onClick={handleSave} className="text-xs flex items-center gap-2">
              <Save className="w-3.5 h-3.5" /> Save
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSaveAsMode(true)} className="text-xs flex items-center gap-2">
              <Download className="w-3.5 h-3.5" /> Save As...
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger className="px-3 py-1 text-[11px] font-medium hover:bg-white/5 rounded transition-colors outline-none">
            Edit
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-dark border-white/10 min-w-[160px]">
            <DropdownMenuItem className="text-xs" onClick={() => document.execCommand('undo')}>Undo</DropdownMenuItem>
            <DropdownMenuItem className="text-xs" onClick={() => document.execCommand('redo')}>Redo</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="text-xs" onClick={() => {
              textareaRef.current?.select();
              document.execCommand('copy');
            }}>Copy</DropdownMenuItem>
            <DropdownMenuItem className="text-xs" onClick={() => {
              textareaRef.current?.focus();
              document.execCommand('paste');
            }}>Paste</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger className="px-3 py-1 text-[11px] font-medium hover:bg-white/5 rounded transition-colors outline-none">
            View
          </DropdownMenuTrigger>
          <DropdownMenuContent className="glass-dark border-white/10 min-w-[160px]">
            <DropdownMenuItem className="text-xs flex items-center gap-2">
              <Monitor className="w-3.5 h-3.5" /> Status Bar
            </DropdownMenuItem>
            <DropdownMenuItem className="text-xs flex items-center gap-2">
              <Type className="w-3.5 h-3.5" /> Word Wrap
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex-1" />
        
        <div className="flex items-center gap-2 pr-4">
          <span className={cn(
            "text-[9px] font-bold uppercase tracking-widest transition-opacity duration-300",
            isSaved ? "text-primary opacity-100" : "text-white/20 opacity-40"
          )}>
            {isSaved ? "Saved" : "Unsaved Changes"}
          </span>
        </div>
      </div>

      {/* Editor Surface */}
      <div className="flex-1 relative overflow-hidden">
        <textarea
          ref={textareaRef}
          className="w-full h-full bg-transparent p-6 text-white/80 font-mono text-[13px] leading-relaxed outline-none resize-none custom-scrollbar"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setIsSaved(false);
          }}
          placeholder="Start typing your notes here..."
          spellCheck="false"
          autoFocus
        />

        {/* Save As Dialog Overlay */}
        <AnimatePresence>
          {saveAsMode && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-8 bg-black/60 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-sm glass-dark p-6 rounded-2xl border border-white/10 shadow-2xl space-y-6"
              >
                <div className="space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Save File As</h3>
                  <p className="text-[10px] text-white/40">Enter a name for your text document.</p>
                </div>
                
                <input 
                  autoFocus
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  placeholder="filename.txt"
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveAs()}
                />

                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={() => setSaveAsMode(false)}
                    className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSaveAs}
                    className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary/80 text-xs font-bold transition-all shadow-lg neon-glow"
                  >
                    Save
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Open File Dialog Overlay */}
        <AnimatePresence>
          {showFilePicker && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center p-8 bg-black/60 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="w-full max-w-md glass-dark p-6 rounded-2xl border border-white/10 shadow-2xl space-y-4"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-bold uppercase tracking-widest text-secondary">Open Document</h3>
                  <button onClick={() => setShowFilePicker(false)} className="text-white/20 hover:text-white transition-colors text-xs font-bold">Close</button>
                </div>

                <div className="max-h-[300px] overflow-y-auto space-y-1 custom-scrollbar pr-2">
                  {txtFiles.length > 0 ? txtFiles.map(file => (
                    <button
                      key={file.id}
                      onClick={() => openExistingFile(file.id)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-white/80 group-hover:text-white transition-colors">{file.name}</div>
                        <div className="text-[9px] text-white/20 uppercase font-bold tracking-tighter">Text Document</div>
                      </div>
                    </button>
                  )) : (
                    <div className="py-12 text-center space-y-4 opacity-30">
                      <FileText className="w-12 h-12 mx-auto" />
                      <p className="text-xs font-medium tracking-widest uppercase">No text files found on desktop</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer / Status Bar */}
      <div className="px-4 py-1.5 border-t border-white/5 bg-white/[0.01] flex justify-between items-center select-none">
        <div className="flex items-center gap-6">
          <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
            Ln 1, Col 1
          </span>
          <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
            {content.length} characters
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
            Windows (CRLF)
          </span>
          <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
            UTF-8
          </span>
        </div>
      </div>
    </div>
  );
}
