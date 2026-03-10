
"use client";

import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const EXPERIENCE_DATA = [
  {
    role: 'Web Development Intern',
    company: 'CodSoft',
    period: 'Feb 2025 – Mar 2025',
    type: 'Internship',
    details: 'Worked on real-world web development projects focusing on frontend technologies such as HTML, CSS, and JavaScript.'
  },
  {
    role: 'AI Ambassador / Beta Tester',
    company: 'Plansom',
    period: 'Apr 2025 – Aug 2025',
    type: 'Role',
    details: 'Tested AI tools and provided feedback to improve system functionality.'
  },
  {
    role: 'Artificial Intelligence Internship',
    company: 'Edunet Foundation',
    period: 'Aug 2025 – Sep 2025',
    type: 'Internship',
    details: 'Worked on AI concepts, data analysis, and model development.'
  },
  {
    role: 'AI-ML Virtual Internship',
    company: 'EduSkills / Google Program',
    period: 'Jul 2025 – Sep 2025',
    type: 'Virtual Internship',
    details: 'Gained hands-on experience with machine learning concepts, AI models, and data analysis.'
  }
];

export function Experience() {
  return (
    <div className="p-8 h-full overflow-y-auto custom-scrollbar space-y-8">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-2xl glass bg-primary/10 flex items-center justify-center">
          <Briefcase className="w-6 h-6 text-primary" />
        </div>
        <h2 className="text-3xl font-headline font-bold">Experience</h2>
      </div>

      <div className="space-y-6">
        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={exp.period}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass p-6 rounded-3xl border-white/5 space-y-5 group bg-white/[0.02] hover:bg-white/[0.04] transition-all"
          >
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-block px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[9px] font-bold text-primary uppercase tracking-[0.2em] mb-2">
                  {exp.type}
                </div>
                <h3 className="text-xl font-headline font-bold text-white group-hover:text-primary transition-colors">
                  {exp.role}
                </h3>
                <div className="flex items-center gap-2 text-secondary font-medium">
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm">{exp.company}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-white/40 text-xs font-bold uppercase tracking-widest whitespace-nowrap h-fit md:mt-6">
                <Calendar className="w-3.5 h-3.5" />
                {exp.period}
              </div>
            </div>

            <div className="flex gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
              <p className="text-sm text-white/60 leading-relaxed italic">
                {exp.details}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
