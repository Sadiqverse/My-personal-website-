export interface HeroConfig {
  name: string;
  title: string;
  location: string;
  bio: string;
  avatarStyle: 'gradient' | 'initials' | 'tech' | 'minimalist' | 'creative';
  avatarColor: string;
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
  resumeUrl: string;
}

export interface SkillItem {
  name: string;
  category: string;
  level: number; // 0 - 100
}

export interface EducationItem {
  degree: string;
  school: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface AboutConfig {
  extendedBio: string;
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
  category: string;
  imageStyle: 'abstract' | 'code' | 'circuit' | 'gradient' | 'chart';
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
}

export interface PortfolioTheme {
  id: string;
  name: string;
  primary: string;       // e.g. "indigo-600" or "emerald-500"
  primaryHex: string;    // e.g. "#4f46e5" or "#10b981"
  bg: string;            // e.g. "slate-900" or "white"
  bgHex: string;         // e.g. "#0f172a" or "#ffffff"
  text: string;          // e.g. "slate-100" or "slate-900"
  textHex: string;       // e.g. "#f1f5f9" or "#0f172a"
  cardBg: string;        // e.g. "slate-800" or "slate-50"
  cardBgHex: string;     // e.g. "#1e293b" or "#f8fafc"
  border: string;        // e.g. "slate-700" or "slate-200"
  borderHex: string;     // e.g. "#334155" or "#e2e8f0"
  fontSans: string;      // Google Font name or system-ui
  isDark: boolean;
}

export interface PortfolioConfig {
  hero: HeroConfig;
  about: AboutConfig;
  projects: ProjectItem[];
  blogs: BlogItem[];
  themeId: string;
}
