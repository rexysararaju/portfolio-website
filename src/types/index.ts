export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0–100
}

export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "database"
  | "tools";

export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  email: string;
  location?: string;
  links: SocialLinks;
  education: Education[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface Education {
  degree: string;
  institution?: string;
  year?: string;
  current: boolean;
}
