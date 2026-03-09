
"use client";

import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const PROJECTS = [
  {
    id: 1,
    title: 'Neon Commerce',
    desc: 'High-performance e-commerce engine with real-time inventory.',
    tags: ['Next.js', 'Stripe', 'Redis'],
    img: 'https://picsum.photos/seed/p1/400/250'
  },
  {
    id: 2,
    title: 'Cyber Dashboard',
    desc: 'Real-time analytics for decentralized financial protocols.',
    tags: ['React', 'D3.js', 'Ethers'],
    img: 'https://picsum.photos/seed/p2/400/250'
  },
  {
    id: 3,
    title: 'AI ChatOS',
    desc: 'An operating system interface for interacting with LLMs.',
    tags: ['TypeScript', 'GenKit', 'Gemini'],
    img: 'https://picsum.photos/seed/p3/400/250'
  }
];

export function Projects() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {PROJECTS.map((project) => (
        <div key={project.id} className="group relative glass rounded-2xl overflow-hidden border-white/5 hover:border-primary/30 transition-all">
          <div className="relative h-44 w-full">
            <img 
              src={project.img} 
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-start">
              <h3 className="text-lg font-headline font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
              <div className="flex gap-2">
                <Github className="w-4 h-4 text-white/40 hover:text-white cursor-pointer" />
                <ExternalLink className="w-4 h-4 text-white/40 hover:text-white cursor-pointer" />
              </div>
            </div>
            <p className="text-sm text-white/60 line-clamp-2 leading-relaxed">{project.desc}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 tracking-wider">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
