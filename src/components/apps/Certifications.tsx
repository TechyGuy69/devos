
"use client";

import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const CERTIFICATIONS = [
  {
    name: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM',
    icon: Award,
    color: 'text-blue-400'
  },
  {
    name: 'Scientific Computing with Python',
    issuer: 'freeCodeCamp',
    icon: Award,
    color: 'text-secondary'
  },
  {
    name: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    icon: Award,
    color: 'text-primary'
  },
  {
    name: 'Front End Development Libraries',
    issuer: 'freeCodeCamp',
    icon: Award,
    color: 'text-green-400'
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    icon: Award,
    color: 'text-accent'
  },
  {
    name: 'Introduction to Java and Object-Oriented Programming',
    issuer: 'Saylor Academy',
    icon: Award,
    color: 'text-orange-400'
  }
];

export function Certifications() {
  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl glass bg-primary/10 flex items-center justify-center">
          <Award className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-3xl font-headline font-bold">Certifications</h2>
          <p className="text-white/40 text-sm">Verified technical achievements and specialized programs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="glass p-5 rounded-2xl border-white/5 flex items-start gap-4 hover:bg-white/[0.03] transition-all group cursor-default"
          >
            <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center shrink-0 ${cert.color.replace('text', 'bg')}/10`}>
              <ShieldCheck className={`w-6 h-6 ${cert.color}`} />
            </div>
            <div className="flex-1 space-y-1">
              <h3 className="text-sm font-bold text-white leading-snug group-hover:text-primary transition-colors">
                {cert.name}
              </h3>
              <p className="text-[10px] uppercase font-bold text-white/40 tracking-widest">
                {cert.issuer}
              </p>
            </div>
            <ExternalLink className="w-4 h-4 text-white/10 group-hover:text-white/40 transition-colors" />
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-2xl glass border-primary/20 bg-primary/5 flex items-center gap-6">
        <Award className="w-12 h-12 text-primary opacity-50 shrink-0" />
        <div>
          <h4 className="text-white font-bold text-lg">Continuous Learning</h4>
          <p className="text-white/60 text-sm leading-relaxed">
            I am dedicated to expanding my technical repertoire through industry-leading certifications and practical learning platforms.
          </p>
        </div>
      </div>
    </div>
  );
}
