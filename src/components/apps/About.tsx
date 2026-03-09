
"use client";

import { User, Terminal, Code, Heart } from 'lucide-react';

export function About() {
  return (
    <div className="p-8 text-white/90 space-y-6">
      <div className="flex items-start gap-6">
        <div className="w-32 h-32 rounded-3xl overflow-hidden glass neon-border p-1 shrink-0">
          <img 
            src="https://picsum.photos/seed/dev/200/200" 
            alt="Developer" 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary mb-2">Senior Developer</h1>
          <p className="text-lg text-white/60 font-medium">Crafting immersive digital experiences.</p>
          <div className="flex gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-wider uppercase">Open for Work</span>
            <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold text-secondary tracking-wider uppercase">London, UK</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4">
        <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Terminal className="w-5 h-5" />
            <h3 className="font-headline font-bold">Experience</h3>
          </div>
          <p className="text-sm text-white/70">8+ years of building robust applications for startups and enterprise clients.</p>
        </div>
        <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
          <div className="flex items-center gap-2 text-secondary">
            <Code className="w-5 h-5" />
            <h3 className="font-headline font-bold">Tech Stack</h3>
          </div>
          <p className="text-sm text-white/70">Next.js, TypeScript, Node.js, and GenAI integrations.</p>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-headline font-bold">Bio</h2>
        <p className="text-white/80 leading-relaxed">
          Passionate about bridge the gap between human intuition and machine efficiency. 
          I specialize in building intelligent user interfaces that feel alive and responsive. 
          When I'm not coding, you'll find me exploring the intersection of design and technology.
        </p>
      </div>
    </div>
  );
}
