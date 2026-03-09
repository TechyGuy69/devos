
import { 
  User, 
  Briefcase, 
  Code2, 
  Terminal as TerminalIcon, 
  Cpu, 
  Mail, 
  Github 
} from 'lucide-react';

export interface AppDefinition {
  id: string;
  name: string;
  icon: any;
  color: string;
  component: string;
}

export const APPLICATIONS: AppDefinition[] = [
  { id: 'about', name: 'About Me', icon: User, color: '#7F55F7', component: 'About' },
  { id: 'projects', name: 'Projects', icon: Briefcase, color: '#84CEFF', component: 'Projects' },
  { id: 'skills', name: 'Skills', icon: Cpu, color: '#F75590', component: 'Skills' },
  { id: 'terminal', name: 'Terminal', icon: TerminalIcon, color: '#4ADE80', component: 'Terminal' },
  { id: 'github', name: 'GitHub Stats', icon: Github, color: '#FFFFFF', component: 'Github' },
  { id: 'ai', name: 'AI Assistant', icon: Code2, color: '#A78BFA', component: 'AI' },
  { id: 'contact', name: 'Contact', icon: Mail, color: '#FB923C', component: 'Contact' },
];

export const DEVELOPER_CONTEXT = `
I am a Senior Full-Stack Engineer specializing in React, Next.js, and Cloud Architecture.
Key Skills: TypeScript, React, Next.js, Node.js, PostgreSQL, AWS, Docker, GenAI.
Notable Projects:
- Cloud-Native E-commerce: A scalable e-commerce platform using microservices.
- AI Chat Analytics: A dashboard for analyzing LLM interactions.
- WebOS Portfolio: A desktop environment built in the browser.
Experience: 8+ years in software development. Currently focused on building intelligent user interfaces.
`;
