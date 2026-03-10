
"use client";

import { User, Terminal, Code, MapPin, Mail } from 'lucide-react';

export function About() {
  return (
    <div className="p-8 text-white/90 space-y-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-40 h-40 rounded-3xl overflow-hidden glass neon-border p-1 shrink-0">
          <img 
            src="https://picsum.photos/seed/usnish/400/400" 
            alt="Usnish Banerjee" 
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-headline font-bold text-primary mb-2">Usnish Banerjee</h1>
          <p className="text-xl text-white/60 font-medium">Full-Stack Developer & BCA Student</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary tracking-wider uppercase">He/Him</span>
            <span className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-xs font-bold text-secondary tracking-wider uppercase flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Kolkata, India
            </span>
          </div>
          <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-white/40 text-sm">
            <Mail className="w-4 h-4 text-primary" />
            <span>banerjeeusnish2@gmail.com</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <Terminal className="w-5 h-5" />
            <h3 className="font-headline font-bold">Background</h3>
          </div>
          <p className="text-sm text-white/70">Bachelor of Computer Applications (BCA) student at Techno Main Salt Lake, Kolkata.</p>
        </div>
        <div className="glass p-5 rounded-2xl border-white/5 space-y-2">
          <div className="flex items-center gap-2 text-secondary">
            <Code className="w-5 h-5" />
            <h3 className="font-headline font-bold">Passion</h3>
          </div>
          <p className="text-sm text-white/70">Building creative software solutions, experimenting with AI, and crafting modern UI/UX.</p>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <h2 className="text-xl font-headline font-bold border-l-4 border-primary pl-4">Bio</h2>
        <p className="text-white/80 leading-relaxed">
          I'm a passionate developer based in Kolkata, India. I enjoy developing web applications and exploring the cutting edge of AI technologies. My goal is to build tools that combine technical efficiency with intuitive, beautiful design.
        </p>
        <p className="text-white/80 leading-relaxed">
          Beyond programming, I have a creative side focused on design and document formatting, which helps me maintain a unique perspective on user-centric development.
        </p>
      </div>
    </div>
  );
}
