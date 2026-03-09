
"use client";

import { Mail, Github, Twitter, Linkedin, Send } from 'lucide-react';

export function Contact() {
  return (
    <div className="p-8 flex flex-col md:flex-row gap-8">
      <div className="flex-1 space-y-6">
        <h2 className="text-3xl font-headline font-bold">Get in touch</h2>
        <p className="text-white/60">I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
        
        <div className="space-y-4">
          {[
            { icon: Mail, label: 'Email', val: 'hello@devos.io' },
            { icon: Linkedin, label: 'LinkedIn', val: 'in/developer' },
            { icon: Twitter, label: 'Twitter', val: '@devos_dev' }
          ].map(item => (
            <div key={item.label} className="flex items-center gap-4 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-white/40">{item.label}</div>
                <div className="text-sm text-white/80">{item.val}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 glass p-6 rounded-2xl border-white/5 space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-white/40">Full Name</label>
          <input className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="John Doe" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-white/40">Email Address</label>
          <input className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="john@example.com" />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold text-white/40">Message</label>
          <textarea className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm h-32 resize-none focus:outline-none focus:ring-1 focus:ring-primary/50" placeholder="Hello, I'd like to talk about..." />
        </div>
        <button className="w-full py-3 rounded-lg bg-primary text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/80 transition-all shadow-lg neon-glow">
          <Send className="w-4 h-4" />
          Send Message
        </button>
      </div>
    </div>
  );
}
