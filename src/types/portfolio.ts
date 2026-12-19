export type ProjectCategory = "Extensions" | "Python" | "Web / Product" | "Dev Tools";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  href: string;
  icon: string;
  featured: boolean;
}

export interface SkillPillar {
  title: string;
  description: string;
  icon: string;
  technologies: string[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  bio: string;
  pillars: SkillPillar[];
}
