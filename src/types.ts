export interface GitHubProject {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  demoUrl?: string;
  imageUrl?: string;
  language: string;
  techStack: string[];
  skills?: string[];
  category?: string;
  categories: string[];
  isCustom?: boolean;
  isFeatured?: boolean;
  isOpenSource?: boolean;
  highlights?: string[];
  createdAt?: string;
}

export interface LiveDeployment {
  id: string;
  name: string;
  type: string;
  url: string;
  tech: string;
  badge: string;
  stars?: number;
  isFeatured?: boolean;
}

export interface Skill {
  id?: string;
  name: string;
  level: number; // 0 - 100
  rating?: number; // 1 - 5 stars rating
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'architecture' | 'systems' | string;
  yearsOfExperience?: string;
  featured?: boolean;
}

export interface Experience {
  id?: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface PersonalInfoStats {
  completedProjects: string | number;
  githubCommits: string | number;
  openSourceContribs: string | number;
  clientSatisfaction: string;
  yearsExperience?: string | number;
}

export interface ReferenceItem {
  name: string;
  role: string;
  contact: string;
}

export type AvatarShape = 'circle' | 'squircle' | 'hexagon' | 'octagon' | 'diamond' | 'square';

export interface PersonalInfo {
  name: string;
  username?: string;
  title: string;
  location: string;
  email: string;
  phone?: string;
  whatsAppPhone: string;
  github: string;
  linkedIn: string;
  education: string;
  certification?: string;
  availabilityStatus?: string;
  bio: string;
  shortTagline?: string;
  avatarUrl?: string;
  avatarShape?: AvatarShape;
  languages?: { name: string; proficiency: string }[];
  coreStrengths?: string[];
  references?: ReferenceItem[];
  stats: PersonalInfoStats;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startYear: string;
  endYear: string;
  grade?: string;
  activities?: string;
  description?: string;
  location?: string;
  isCurrent?: boolean;
  isFeatured?: boolean;
}

export interface WhatsAppReadyLink {
  id: string;
  title: string;
  description: string;
  message: string;
}

export type PublicRoute = 'overview' | 'projects' | 'deployments' | 'skills' | 'experience' | 'contact';
export type AppRoute = PublicRoute;
