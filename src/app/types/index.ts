import type { ComponentType } from "react";

export interface NavItem {
  label: string;
  href: string;
}

export interface SkillItem {
  name: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type?: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer?: string;
  year: string;
  details: string;
  certificateUrl?: string;
}

export interface ProjectData {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category?: string;
  status?: "Completed";
  github?: string;
  live?: string;
}

export interface ContactItem {
  label: string;
  icon: ComponentType<{ className?: string }>;
  value: string;
  href: string;
  external?: boolean;
}
