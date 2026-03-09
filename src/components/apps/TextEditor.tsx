
"use client";

import { useState, useEffect } from 'react';
import { Save, FileText, Check } from 'lucide-react';
import { useOS } from '@/hooks/use-os';
import { motion, AnimatePresence } from 'framer-motion';

interface TextEditorProps {
  fileId?: string;
}

export function TextEditor({ fileId }: TextEditorProps) {
  const { fileSystem, updateFileContent } = useOS();
  const file = fileSystem.find(f => f.id === fileId);
  const [content, setContent] = useState(file?.content || '');
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    if (file) setContent(file.content || '');
  }, [fileId, file]);

  const handleSave = () => {
    if (fileId) {
      updateFileContent(fileId, content);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  if (!file) return <div className="p-8 text-white/40 italic">File not found.</div>;

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c]/60">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/[0.02]">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <span className="text-xs font-medium text-white/60 tracking-wider uppercase">
            {file.name}
          </span>
        </div>
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/80 transition-all shadow-lg neon-glow text-[10px] font-bold uppercase tracking-widest"
        >
          <AnimatePresence mode="wait">
            {isSaved ? (
              <motion.div 
                key="saved"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <Check className="w-3 h-3" />
                Saved
              </motion.div>
            ) : (
              <motion.div 
                key="save"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <Save className="w-3 h-3" />
                Save
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      <textarea
        className="flex-1 w-full bg-transparent p-6 text-white/80 font-mono text-sm leading-relaxed outline-none resize-none custom-scrollbar"
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          setIsSaved(false);
        }}
        placeholder="Start typing..."
        spellCheck="false"
      />

      <div className="px-4 py-1.5 border-t border-white/5 bg-white/[0.01] flex justify-between items-center">
        <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
          UTF-8 Character Count: {content.length}
        </span>
        <span className="text-[9px] text-white/20 uppercase tracking-widest font-bold">
          {file.type.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
