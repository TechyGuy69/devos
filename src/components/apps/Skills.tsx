
"use client";

import { motion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    color: 'text-primary',
    skills: ['C', 'Python', 'JavaScript', 'SQL', 'Java (Basic)']
  },
  {
    title: 'Web Development',
    color: 'text-secondary',
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design', 'Next.js', 'TailwindCSS']
  },
  {
    title: 'Tools & Technologies',
    color: 'text-accent',
    skills: ['Git', 'GitHub', 'Microsoft Power BI', 'Microsoft Office', 'Database Systems', 'Firebase']
  },
  {
    title: 'Core Concepts',
    color: 'text-green-400',
    skills: ['OOP', 'Web Development', 'Data Representation', 'Agile Testing']
  },
  {
    title: 'Creative & Misc',
    color: 'text-yellow-400',
    skills: ['Poster Design', 'Document Formatting', 'Typing']
  }
];

export function Skills() {
  return (
    <div className="p-8 space-y-8 h-full overflow-y-auto custom-scrollbar">
      {SKILL_CATEGORIES.map((cat, catIdx) => (
        <div key={cat.title} className="space-y-4">
          <h3 className={`text-xs font-bold uppercase tracking-[0.2em] ${cat.color} flex items-center gap-2`}>
            <div className={`w-1 h-4 rounded-full ${cat.color.replace('text', 'bg')}`} />
            {cat.title}
          </h3>
          <div className="flex flex-wrap gap-3">
            {cat.skills.map((skill, idx) => (
              <motion.div 
                key={skill}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (catIdx * 0.1) + (idx * 0.05) }}
                className="group relative px-4 py-2 rounded-xl glass border-white/5 hover:border-white/20 transition-all hover:-translate-y-1 cursor-default bg-white/[0.02]"
              >
                <span className="text-sm font-medium text-white/80 group-hover:text-white">{skill}</span>
                <div className={`absolute -inset-0.5 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity -z-10 ${cat.color.replace('text', 'bg')}`} />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
