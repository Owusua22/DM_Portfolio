// Shared TypeScript types for the hardcoded portfolio

export type SourceType = "case_study" | "project" | "design";

export interface PortfolioTab {
  key: SourceType;
  label: string;
}

export interface PortfolioItem {
  id: string;
  image: string;
  title: string;
  description: string;
  summary?: string;
  category: string;
  sourceType: SourceType;
  projectUrl?: string;
  driveUrl?: string;
  date?: string;
  client?: string;
  year?: string;
  role?: string;
  tools?: string[];
  services?: string[];
  situation?: string;
  task?: string;
  action?: string;
  results?: string;
  result?: string;
  impactLabel?: string;
  isFeatured?: boolean;
  galleryImages: string[];
}

export type SkillIconName =
  | "seo"
  | "content"
  | "social"
  | "analytics"
  | "campaign"
  | "audience"
  | "conversion"
  | "strategy";

export interface SkillItem {
  name: string;
  description: string;
  value: number;
  icon: SkillIconName;
  color: string;
  delay: number;
}

export interface TimelineItem {
  company: string;
  period: string;
  position: string;
  description: string;
  achievements?: string[];
  delay: string;
}

export interface TestimonialItem {
  title: string;
  text: string;
  image: string;
  name: string;
  role: string;
}

export interface ContactMethodItem {
  icon: string;
  label: string;
  value: string;
  href: string | null;
  badge?: string;
}
