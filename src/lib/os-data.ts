
import { 
  User, 
  Briefcase, 
  Code2, 
  Terminal as TerminalIcon, 
  Cpu, 
  Mail, 
  Github,
  FileText,
  FolderOpen,
  Image as ImageIcon
} from 'lucide-react';

export interface AppDefinition {
  id: string;
  name: string;
  icon: any;
  color: string;
  component: string;
}

export interface WallpaperDefinition {
  id: string;
  name: string;
  type: 'gradient' | 'image';
  value: string;
}

export const WALLPAPERS: WallpaperDefinition[] = [
  {
    id: 'aurora',
    name: 'Aurora Blue',
    type: 'gradient',
    value: 'linear-gradient(135deg, #0f172a, #1e3a8a, #312e81)'
  },
  {
    id: 'cyber',
    name: 'Cyber Night',
    type: 'gradient',
    value: 'linear-gradient(135deg, #020617, #0f172a, #0ea5e9)'
  },
  {
    id: 'sunset',
    name: 'Purple Sunset',
    type: 'gradient',
    value: 'linear-gradient(135deg, #1e1b4b, #7c3aed, #f59e0b)'
  },
  {
    id: 'matrix',
    name: 'Matrix Green',
    type: 'gradient',
    value: 'linear-gradient(135deg, #020617, #022c22, #065f46)'
  }
];

export const APPLICATIONS: AppDefinition[] = [
  { id: 'about', name: 'About Me', icon: User, color: '#7F55F7', component: 'About' },
  { id: 'skills', name: 'Skills', icon: Cpu, color: '#F75590', component: 'Skills' },
  { id: 'terminal', name: 'Terminal', icon: TerminalIcon, color: '#4ADE80', component: 'Terminal' },
  { id: 'github', name: 'GitHub', icon: Github, color: '#FFFFFF', component: 'Github' },
  { id: 'ai', name: 'AI Assistant', icon: Code2, color: '#A78BFA', component: 'AI' },
  { id: 'contact', name: 'Contact', icon: Mail, color: '#FB923C', component: 'Contact' },
  { id: 'editor', name: 'Text Editor', icon: FileText, color: '#7F55F7', component: 'TextEditor' },
  { id: 'explorer', name: 'Explorer', icon: FolderOpen, color: '#84CEFF', component: 'FileExplorer' },
  { id: 'wallpaper-selector', name: 'Wallpapers', icon: ImageIcon, color: '#38BDF8', component: 'WallpaperSelector' },
];

export const DEVELOPER_CONTEXT = `
Name: Usnish
Role: Full-Stack Developer & BCA Student
Education: Bachelor of Computer Applications (BCA)
Technical Skills:
- Languages: Java, JavaScript, SQL
- Frontend: React, Next.js, TailwindCSS
- Backend: Node.js, Firebase, SQL Databases
- Specialized: Web Development, GenAI Integration

Key Projects:
1. RPG Creature Explorer: An immersive web application for discovering and exploring RPG creatures.
2. Cash Register Web App: A high-performance digital checkout system for retail environments.
3. File Conversion Tool: A robust utility for converting files across various formats efficiently.
4. AI Multi Assistant App: A powerful interface integrating multiple LLMs for diverse task assistance.

Bio: Usnish is a dedicated BCA student with a passion for building intelligent, user-centric web applications. He specializes in bridging the gap between complex backend logic and fluid frontend experiences.
`;
