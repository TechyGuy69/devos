
"use client";

import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const EDUCATION_DATA = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Techno Main Salt Lake',
    period: '2023 – Present',
    location: 'Kolkata, India',
    details: 'Focusing on Computer Science fundamentals, software development, and modern web technologies.',
    current: true
  },
  {
    degree: 'Higher Secondary (Computer Science)',
    institution: 'Ashoknagar Boys\' Secondary School',
    period: '2021 – 2023',
    location: 'West Bengal, India',
    details: 'Completed Higher Secondary education with a focus on Computer Science.',
    grade: 'A'
  }
];

export function Education() {
  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar space-y-8">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl glass bg-primary/10 flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-3xl font-headline font-bold">Education History</h2>
      </div>

      <div className="space-y-6">
        {EDUCATION_DATA.map((item, idx) => (
          <motion.div
            key={item.period}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-6 rounded-3xl border-white/5 space-y-4 relative overflow-hidden group bg-white/[0.02]"
          >
            {item.current && (
              <div className="absolute top-0 right-0 px-4 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-bl-xl">
                Current
              </div>
            )}
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <h3 className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">
                {item.degree}
              </h3>
              <div className="flex items-center gap-1.5 text-white/40 text-xs font-bold uppercase tracking-widest">
                <Calendar className="w-3.5 h-3.5" />
                {item.period}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-secondary font-medium">
                <span className="text-sm">{item.institution}</span>
                <span className="text-white/20">•</span>
                <div className="flex items-center gap-1 text-xs text-white/40">
                  <MapPin className="w-3 h-3" />
                  {item.location}
                </div>
              </div>
              
              <p className="text-sm text-white/60 leading-relaxed max-w-2xl italic">
                {item.details}
              </p>

              {item.grade && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-bold uppercase tracking-widest">
                  <Award className="w-3.5 h-3.5" />
                  Grade: {item.grade}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
