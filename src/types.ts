export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'learning'
  | 'projects'
  | 'micro-grants'
  | 'news'
  | 'get-involved'
  | 'support'
  | 'contact';

export type ServiceSlug =
  | 'zichron-shloimy-library'
  | 'judaica-gemach'
  | 'the-kosher-box'
  | 'youth-jharts'
  | 'seniors-sisterhood'
  | 'community-micro-grants';

export interface NavItem {
  id: PageId;
  label: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  index: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  whoItServes: string;
  highlights: string[];
  howToAccess: string;
  photo?: string;
  photoAlt?: string;
  targetPage: PageId;
}

export interface PriorityItem {
  id: string;
  title: string;
  description: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  category: 'Heritage & Archives' | 'Kosher Culinary Arts' | 'Arts & Creativity' | 'Youth J-HARTS' | 'Intergenerational';
  format: string;
  accessibility: string;
  audience: string;
  schedule: string;
  description: string;
}

export interface ProjectPathway {
  id: string;
  index: string;
  title: string;
  focus: string;
  description: string;
  outcomes: string[];
}

export interface NewsArticle {
  id: string;
  category: 'Announcement' | 'Upcoming Event' | 'Cultural Heritage';
  date: string;
  location: string;
  title: string;
  summary: string;
  body: string[];
  photo?: string;
  photoAlt?: string;
}

export interface GivingTier {
  amount: number;
  label: string;
  program: string;
  impact: string;
}
