// Global TypeScript definitions

export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  technologies?: string[];
  category?: string;
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  level: number;
}

export interface Experience {
  id: string;
  position: string;
  company: string;
  location: string;
  current?: boolean;
  startDate?: string;
  endDate?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
}
