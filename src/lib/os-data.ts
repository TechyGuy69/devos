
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
  Image as ImageIcon,
  GraduationCap,
  Award,
  Gamepad2,
  Trash2
} from 'lucide-react';

export interface AppDefinition {
  id: string;
  name: string;
  icon: any;
  color: string;
  component: string;
  category?: 'portfolio' | 'app' | 'system';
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
  { id: 'about', name: 'About Me', icon: User, color: '#7F55F7', component: 'About', category: 'portfolio' },
  { id: 'skills', name: 'Skills', icon: Cpu, color: '#F75590', component: 'Skills', category: 'portfolio' },
  { id: 'experience', name: 'Experience', icon: Briefcase, color: '#4ADE80', component: 'Experience', category: 'portfolio' },
  { id: 'education', name: 'Education', icon: GraduationCap, color: '#84CEFF', component: 'Education', category: 'portfolio' },
  { id: 'certifications', name: 'Certifications', icon: Award, color: '#FB923C', component: 'Certifications', category: 'portfolio' },
  { id: 'projects', name: 'Projects', icon: Gamepad2, color: '#FACC15', component: 'Projects', category: 'portfolio' },
  { id: 'terminal', name: 'Terminal', icon: TerminalIcon, color: '#4ADE80', component: 'Terminal', category: 'app' },
  { id: 'github', name: 'GitHub', icon: Github, color: '#FFFFFF', component: 'Github', category: 'app' },
  { id: 'ai', name: 'AI Assistant', icon: Code2, color: '#A78BFA', component: 'AI', category: 'app' },
  { id: 'contact', name: 'Contact', icon: Mail, color: '#FB923C', component: 'Contact', category: 'portfolio' },
  { id: 'editor', name: 'Text Editor', icon: FileText, color: '#7F55F7', component: 'TextEditor', category: 'app' },
  { id: 'explorer', name: 'Explorer', icon: FolderOpen, color: '#84CEFF', component: 'FileExplorer', category: 'app' },
  { id: 'wallpaper-selector', name: 'Settings', icon: ImageIcon, color: '#38BDF8', component: 'WallpaperSelector', category: 'app' },
  { id: 'trash', name: 'Recycle Bin', icon: Trash2, color: '#94a3b8', component: 'Trash', category: 'system' },
];

export const DEVELOPER_CONTEXT = `
Name: Usnish Banerjee
Pronouns: He/Him
Role: BCA Student & Full-Stack Developer
Education: Bachelor of Computer Applications (BCA) at Techno Main Salt Lake, Kolkata (2023 - Present)
Location: Kolkata, West Bengal, India

About Usnish:
Usnish is passionate about technology, programming, and building creative software solutions. He enjoys developing web applications, experimenting with AI technologies, and creating tools that combine functionality with modern UI design.

Technical Skills:
- Languages: C, Python, JavaScript, SQL, Java (Basic)
- Web: HTML, CSS, JavaScript, Responsive Design
- Tools: Git, GitHub, Microsoft Power BI, Microsoft Office, SQL Databases
- Concepts: OOP, Web Dev, Data Representation, Agile Testing
- Creative: Poster Design, Document Formatting, Typing

Experience:
- Web Development Intern at CodSoft (Feb 2025 - Mar 2025): Worked on real-world frontend projects.
- AI Ambassador / Beta Tester at Plansom (Apr 2025 - Aug 2025): Tested AI tools and provided feedback.
- AI Internship at Edunet Foundation (Aug 2025 - Sep 2025): Focused on AI concepts and data analysis.
- AI-ML Virtual Internship at EduSkills / Google Program (Jul 2025 - Sep 2025): Hands-on experience with ML models.

Key Projects:
1. DevOS: A browser-based portfolio OS simulating a desktop environment (Next.js, TypeScript, Tailwind, Firebase).
2. Student Management System: Java GUI app for managing student records using Swing and OOP.
3. ATM Simulation: Java-based ATM interface with a graphical GUI.
4. Hand Tracker: Python app using Computer Vision to track gestures.
5. Typing Tester: Web tool for measuring keyboard performance.
6. SQL Result Management: Oracle SQL Plus system for automated GPA calculation.
7. Swift Money (Hackathon Project): Personal finance tracking app from IndeHub Hackathon 2025.

Certifications:
- IBM Artificial Intelligence Fundamentals
- freeCodeCamp: Scientific Computing with Python, JavaScript Algorithms, Front End Development Libraries, Responsive Web Design
- Saylor Academy: Introduction to Java and OOP
`;
