
"use client";

import { Mail, Github, Linkedin, Send, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export function Contact() {
  const socialLinks = [
    { 
      icon: Mail, 
      label: 'Email', 
      val: 'banerjeeusnish2@gmail.com',
      href: 'mailto:banerjeeusnish2@gmail.com',
      color: 'text-primary'
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      val: 'in/usnishb',
      href: 'https://www.linkedin.com/in/usnishb/',
      color: 'text-secondary'
    },
    { 
      icon: Github, 
      label: 'GitHub', 
      val: '@TechyGuy69',
      href: 'https://github.com/TechyGuy69',
      color: 'text-white'
    },
    { 
      icon: MapPin, 
      label: 'Location', 
      val: 'Kolkata, WB, India',
      href: '#',
      color: 'text-red-400'
    }
  ];

  return (
    <div className="p-8 h-full flex flex-col md:flex-row gap-12 overflow-y-auto custom-scrollbar">
      <div className="flex-1 space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-headline font-bold">Let's connect</h2>
          <p className="text-white/60 text-lg leading-relaxed">
            I'm currently a BCA student and always looking for new opportunities to learn and collaborate. Reach out if you want to talk about Web Dev, AI, or creative tech!
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {socialLinks.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center gap-5 p-4 rounded-2xl glass hover:bg-white/5 border-white/5 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center group-hover:scale-110 transition-transform ${item.color.replace('text', 'bg')}/10`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em]">{item.label}</div>
                <div className="text-md text-white/80 font-medium">{item.val}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-white/10 group-hover:text-white/40 transition-colors" />
            </motion.a>
          ))}
        </div>
      </div>

      <div className="flex-1 glass p-8 rounded-3xl border-white/5 space-y-6 h-fit bg-white/[0.01]">
        <h3 className="text-xl font-headline font-bold text-primary">Send a message</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Your Name</label>
            <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all" placeholder="Enter your name" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Email Address</label>
            <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all" placeholder="name@example.com" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-white/40 tracking-widest">Message</label>
            <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm h-32 resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 transition-all" placeholder="How can I help you?" />
          </div>
          <button className="w-full py-4 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center gap-3 hover:bg-primary/80 transition-all shadow-lg neon-glow">
            <Send className="w-4 h-4" />
            Send System Message
          </button>
        </div>
      </div>
    </div>
  );
}
