"use client";

import { ExternalLink, Github, Code2, Layers, Cpu, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const PROJECTS = [
  {
    id: 1,
    title: 'DevOS',
    desc: 'A browser-based portfolio operating system simulating a desktop environment with window management and file system.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Firebase'],
    img: 'https://picsum.photos/seed/devos/600/400',
    icon: Layers,
    github: 'https://github.com/TechyGuy69/DevOS'
  },
  {
    id: 2,
    title: 'Student Management System',
    desc: 'Java GUI application designed to manage student information and records with OOP principles.',
    tags: ['Java', 'Swing', 'OOP'],
    img: 'https://picsum.photos/seed/sms/600/400',
    icon: Code2
  },
  {
    id: 3,
    title: 'ATM Simulation',
    desc: 'A graphical ATM interface simulation built with Java for secure transaction processing.',
    tags: ['Java', 'GUI'],
    img: 'https://picsum.photos/seed/atm/600/400',
    icon: Cpu
  },
  {
    id: 4,
    title: 'Swift Money',
    desc: 'Personal finance tracking application for monitoring expenses and managing financial habits. IndeHub Hackathon 2025 project.',
    tags: ['React', 'Finance', 'UI'],
    img: 'https://picsum.photos/seed/swift/600/400',
    icon: Database
  },
  {
    id: 5,
    title: 'Hand Tracker',
    desc: 'Python application that tracks hand gestures to control media or system actions using Computer Vision.',
    tags: ['Python', 'CV', 'AI'],
    img: 'https://picsum.photos/seed/hand/600/400',
    icon: Cpu
  },
  {
    id: 6,
    title: 'SQL Result Management',
    desc: 'Oracle SQL database system for managing student results and calculating GPA automatically.',
    tags: ['SQL', 'PL/SQL', 'Oracle'],
    img: 'https://picsum.photos/seed/sql/600/400',
    icon: Database
  }
];

export function Projects() {
  return (
    <div className="p-4 md:p-8 h-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative glass rounded-2xl overflow-hidden border-white/5 hover:border-primary/30 transition-all flex flex-col bg-white/[0.02]"
          >
            <div className="relative h-40 md:h-48 w-full overflow-hidden">
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 p-2 rounded-xl glass bg-white/10">
                <project.icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
              </div>
            </div>
            
            <div className="p-5 md:p-6 space-y-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start">
                <h3 className="text-lg md:text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" title="View Source">
                      <Github className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
                    </a>
                  )}
                  <a href="#" target="_blank" rel="noreferrer" title="View Live Demo">
                    <ExternalLink className="w-5 h-5 text-white/40 hover:text-white transition-colors cursor-pointer" />
                  </a>
                </div>
              </div>
              
              <p className="text-xs md:text-sm text-white/60 leading-relaxed flex-1">{project.desc}</p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] md:text-[10px] font-bold text-white/40 tracking-wider uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
