
"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const MOCK_STATS = [
  { name: 'Mon', count: 4 },
  { name: 'Tue', count: 7 },
  { name: 'Wed', count: 12 },
  { name: 'Thu', count: 5 },
  { name: 'Fri', count: 18 },
  { name: 'Sat', count: 2 },
  { name: 'Sun', count: 0 },
];

export function Github() {
  return (
    <div className="p-6 space-y-8">
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Stars', val: '2.4k', color: 'text-yellow-400' },
          { label: 'Commits (YTD)', val: '1,842', color: 'text-primary' },
          { label: 'Followers', val: '840', color: 'text-secondary' }
        ].map(stat => (
          <div key={stat.label} className="glass p-4 rounded-xl border-white/5 text-center">
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.val}</div>
            <div className="text-[10px] uppercase font-bold text-white/40 tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="glass p-6 rounded-2xl border-white/5">
        <h3 className="text-sm font-bold text-white/60 uppercase tracking-widest mb-6">Recent Activity (Commits)</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_STATS}>
              <XAxis dataKey="name" stroke="#ffffff44" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ background: '#1c1a20', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              />
              <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white/60 uppercase tracking-widest">Contribution Heatmap</h3>
        <div className="grid grid-cols-12 gap-1">
          {Array.from({ length: 48 }).map((_, i) => {
            const level = Math.floor(Math.random() * 4);
            const colors = ['bg-white/5', 'bg-primary/20', 'bg-primary/50', 'bg-primary'];
            return (
              <div 
                key={i} 
                className={`aspect-square rounded-sm ${colors[level]} transition-colors hover:ring-1 hover:ring-white`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
