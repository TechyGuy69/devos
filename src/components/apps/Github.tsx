"use client";

import { useState, useEffect } from 'react';
import { 
  Github as GithubIcon, 
  Star, 
  Users, 
  Book, 
  ExternalLink, 
  Loader2, 
  GitFork,
  Code2,
  TrendingUp
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface Repository {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
}

const COLORS = ['#7F55F7', '#84CEFF', '#F75590', '#4ADE80', '#FB923C', '#A78BFA'];

export function Github() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const username = 'TechyGuy69';
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('Failed to fetch data from GitHub API');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();

        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 text-white/40">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-sm font-medium animate-pulse">Fetching GitHub data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center">
        <div className="p-4 rounded-full bg-destructive/10 border border-destructive/20 text-destructive">
          <GithubIcon className="w-8 h-8" />
        </div>
        <p className="text-white/60 text-sm max-w-xs">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-bold uppercase tracking-widest hover:bg-primary/80 transition-all"
        >
          Try Again
        </button>
      </div>
    );
  }

  const languageStats = repos.reduce((acc: any, repo) => {
    if (repo.language) {
      acc[repo.language] = (acc[repo.language] || 0) + 1;
    }
    return acc;
  }, {});

  const chartData = Object.entries(languageStats).map(([name, value]) => ({ name, value }));

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c]/40 custom-scrollbar overflow-y-auto">
      {/* Profile Header */}
      <div className="p-8 border-b border-white/5 bg-white/[0.02]">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-3xl overflow-hidden glass neon-border p-1">
              <img 
                src={user?.avatar_url} 
                alt={user?.name || user?.login} 
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary rounded-lg p-1.5 shadow-lg">
              <GithubIcon className="w-4 h-4 text-white" />
            </div>
          </motion.div>

          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-3xl font-bold text-white font-headline">{user?.name || user?.login}</h1>
            <p className="text-white/40 text-sm font-medium">@{user?.login}</p>
            <p className="text-white/70 text-sm max-w-xl leading-relaxed">{user?.bio || "No bio available."}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
              <StatBadge icon={Users} label="Followers" value={user?.followers || 0} color="text-secondary" />
              <StatBadge icon={Book} label="Repositories" value={user?.public_repos || 0} color="text-primary" />
              <StatBadge icon={TrendingUp} label="Following" value={user?.following || 0} color="text-accent" />
            </div>
          </div>

          <a 
            href={user?.html_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white flex items-center gap-2 transition-all group"
          >
            Follow on GitHub
            <ExternalLink className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Charts */}
        <div className="lg:col-span-1 space-y-8">
          <div className="glass p-6 rounded-2xl border-white/5 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Language Distribution</h3>
            <div className="h-64 w-full">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#16141a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36} 
                      iconType="circle"
                      formatter={(value) => <span className="text-[10px] text-white/60 font-medium">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-white/20 text-[10px] uppercase tracking-widest">
                  No language data
                </div>
              )}
            </div>
          </div>

          <div className="glass p-6 rounded-2xl border-white/5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Contributions</h3>
            <ContributionHeatmap />
          </div>
        </div>

        {/* Right Column: Repositories */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Recent Repositories</h3>
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest">Sort: Updated</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {repos.length > 0 ? repos.map((repo, idx) => (
              <RepoCard key={repo.id} repo={repo} index={idx} />
            )) : (
              <div className="col-span-full py-12 text-center text-white/20 italic text-sm">
                No public repositories found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBadge({ icon: Icon, label, value, color }: any) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
      <Icon className={cn("w-3.5 h-3.5", color)} />
      <span className="text-xs font-bold text-white">{value}</span>
      <span className="text-[10px] font-medium text-white/30 uppercase tracking-wider">{label}</span>
    </div>
  );
}

function RepoCard({ repo, index }: { repo: Repository; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative glass p-5 rounded-2xl border-white/5 hover:border-primary/40 transition-all cursor-default"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-primary">
          <Book className="w-4 h-4" />
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-1 text-[10px] font-bold text-white/40">
            <Star className="w-3 h-3 text-yellow-500" />
            {repo.stargazers_count}
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-white/40">
            <GitFork className="w-3 h-3 text-secondary" />
            {repo.forks_count}
          </div>
        </div>
      </div>

      <h4 className="text-md font-bold text-white mb-2 group-hover:text-primary transition-colors truncate">
        {repo.name}
      </h4>
      <p className="text-xs text-white/50 line-clamp-2 h-8 leading-relaxed mb-4">
        {repo.description || "No description provided."}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-2">
          <Code2 className="w-3 h-3 text-primary/60" />
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{repo.language || 'Unknown'}</span>
        </div>
        <a 
          href={repo.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-white/20 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  );
}

function ContributionHeatmap() {
  const days = ['Mon', '', 'Wed', '', 'Fri', ''];
  const grid = Array.from({ length: 91 }, () => Math.floor(Math.random() * 5));

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        <div className="flex flex-col justify-between text-[8px] text-white/20 pt-4 pb-2">
          {days.map((day, i) => <span key={i} className="h-2.5 flex items-center">{day}</span>)}
        </div>
        <div className="grid grid-rows-7 grid-flow-col gap-1 flex-1">
          {grid.map((level, i) => (
            <div 
              key={i}
              className={cn(
                "w-2.5 h-2.5 rounded-sm transition-all hover:scale-125 hover:z-10",
                level === 0 ? "bg-white/[0.03]" :
                level === 1 ? "bg-primary/20" :
                level === 2 ? "bg-primary/40" :
                level === 3 ? "bg-primary/70" :
                "bg-primary"
              )}
              title={`${level * 2} contributions on this day`}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <span className="text-[8px] text-white/20 uppercase tracking-widest">Less</span>
        {[0, 1, 2, 3, 4].map(l => (
          <div 
            key={l} 
            className={cn(
              "w-2 h-2 rounded-sm",
              l === 0 ? "bg-white/[0.03]" :
              l === 1 ? "bg-primary/20" :
              l === 2 ? "bg-primary/40" :
              l === 3 ? "bg-primary/70" :
              "bg-primary"
            )} 
          />
        ))}
        <span className="text-[8px] text-white/20 uppercase tracking-widest">More</span>
      </div>
    </div>
  );
}