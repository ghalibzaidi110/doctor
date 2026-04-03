// src/types/index.ts

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Service {
  id: string;
  icon: string;
  name: string;
  description: string;
  category: "diagnostic" | "treatment" | "preventive" | "virtual";
  accentColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  initials: string;
  treatment: string;
  rating: number;
  quote: string;
}

export interface WhyChooseTab {
  id: string;
  label: string;
  heading: string;
  description: string;
  bullets: string[];
}

export interface Step {
  number: number;
  icon: string;
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  category: string;
  categoryColor: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
}

export interface Award {
  label: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface DoctorInfo {
  name: string;
  title: string;
  specialty: string;
  tagline: string;
  bio1: string;
  bio2: string;
  education: EducationItem[];
  affiliations: string[];
}
