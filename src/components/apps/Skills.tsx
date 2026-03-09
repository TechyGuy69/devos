
"use client";

import { Badge } from '@/components/ui/badge';

const SKILLS = {
  frontend: ['React', 'Next.js', 'TailwindCSS', 'Three.js', 'Framer Motion'],
  backend: ['Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'GraphQL'],
  ai: ['GenKit', 'LangChain', 'TensorFlow', 'Gemini Pro', 'Vector DBs'],
  tools: ['Docker', 'AWS', 'Git', 'Vercel', 'Firebase']
};

export function Skills() {
  return (
    <div className="p-8 space-y-8">
      {Object.entries(SKILLS).map(([cat, list]) => (
        <div key={cat} className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary/80">{cat}</h3>
          <div className="flex flex-wrap gap-3">
            {list.map(skill => (
              <div 
                key={skill} 
                className="group relative px-4 py-2 rounded-xl glass border-white/5 hover:border-primary/40 transition-all hover:-translate-y-1 cursor-default"
              >
                <span className="text-sm font-medium text-white/80 group-hover:text-white">{skill}</span>
                <div className="absolute -inset-0.5 bg-primary/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
