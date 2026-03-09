
"use client";

import { useState, useRef, useEffect } from 'react';
import { APPLICATIONS } from '@/lib/os-data';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'success';
  content: string;
}

interface TerminalProps {
  openApp?: (appId: string, title: string) => void;
}

export function Terminal({ openApp }: TerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'output', content: 'Welcome to DevOS Terminal v1.1.0' },
    { type: 'output', content: "Type 'help' to see available commands." },
    { type: 'output', content: '' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const processCommand = (cmdText: string) => {
    const cmd = cmdText.toLowerCase().trim();
    const newLines: TerminalLine[] = [{ type: 'input', content: `➜ ${cmdText}` }];

    if (cmd === '') return;

    setHistory(prev => [cmdText, ...prev]);
    setHistoryIndex(-1);

    switch (cmd) {
      case 'help':
        newLines.push({ type: 'output', content: 'Available commands:' });
        newLines.push({ type: 'output', content: '  about    - Open the About window' });
        newLines.push({ type: 'output', content: '  projects - Open the Projects window' });
        newLines.push({ type: 'output', content: '  skills   - Open the Skills window' });
        newLines.push({ type: 'output', content: '  contact  - Open the Contact window' });
        newLines.push({ type: 'output', content: '  clear    - Clear the terminal screen' });
        newLines.push({ type: 'output', content: '  help     - Show this help message' });
        break;

      case 'clear':
        setLines([]);
        return;

      case 'about':
      case 'projects':
      case 'skills':
      case 'contact':
        const app = APPLICATIONS.find(a => a.id === cmd);
        if (app && openApp) {
          openApp(app.id, app.name);
          newLines.push({ type: 'success', content: `Opening ${app.name} application...` });
        }
        break;

      case 'whoami':
        newLines.push({ type: 'output', content: 'guest@devos_system: current user is root' });
        break;

      default:
        newLines.push({ type: 'error', content: `Command not found: ${cmd}. Type 'help' for options.` });
    }

    newLines.push({ type: 'output', content: '' });
    setLines(prev => [...prev, ...newLines]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div 
      className="flex flex-col h-full bg-black/95 p-4 font-mono text-[13px] leading-relaxed selection:bg-primary/40"
      onClick={() => inputRef.current?.focus()}
    >
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto space-y-0.5 custom-scrollbar"
      >
        {lines.map((line, i) => (
          <div 
            key={i} 
            className={`whitespace-pre-wrap ${
              line.type === 'input' ? 'text-white font-bold' : 
              line.type === 'error' ? 'text-destructive' :
              line.type === 'success' ? 'text-primary' :
              'text-green-400/90'
            }`}
          >
            {line.content}
          </div>
        ))}
        
        <div className="flex items-center group">
          <span className="mr-2 text-primary font-bold">➜</span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              autoFocus
              className="w-full bg-transparent border-none outline-none text-green-400 caret-transparent"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              spellCheck="false"
            />
            {/* Custom Blinking Cursor */}
            <div 
              className="absolute pointer-events-none h-[1.2em] w-2 bg-primary/80 animate-pulse"
              style={{ 
                left: `${input.length * 7.8}px`, // Approximate width of a monospace char
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
