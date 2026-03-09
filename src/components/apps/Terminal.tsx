
"use client";

import { useState, useRef, useEffect } from 'react';

const INITIAL_LINES = [
  "Welcome to DevOS Terminal v1.0.4",
  "Type 'help' to see available commands.",
  ""
];

export function Terminal() {
  const [lines, setLines] = useState<string[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase().trim();
    let response = "";

    switch (cmd) {
      case 'help':
        response = "Available commands: help, clear, about, projects, contact, skills, whoami";
        break;
      case 'about':
        response = "I am a senior developer building high-performance web systems.";
        break;
      case 'whoami':
        response = "user@devos_system: current user is root.";
        break;
      case 'clear':
        setLines([]);
        setInput('');
        return;
      default:
        response = `Command not found: ${cmd}`;
    }

    setLines(prev => [...prev, `> ${input}`, response, ""]);
    setInput('');
  };

  return (
    <div 
      className="flex flex-col h-full bg-black/90 p-4 font-code text-sm text-green-400 overflow-hidden"
      onClick={() => document.getElementById('terminal-input')?.focus()}
    >
      <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-1 scrollbar-none">
        {lines.map((line, i) => (
          <div key={i} className="whitespace-pre-wrap">{line}</div>
        ))}
      </div>
      <form onSubmit={handleCommand} className="flex items-center mt-2">
        <span className="mr-2 text-primary">➜</span>
        <input
          id="terminal-input"
          autoFocus
          className="flex-1 bg-transparent border-none outline-none text-green-400 caret-primary"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
