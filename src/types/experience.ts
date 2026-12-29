export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  logoUrl?: string;
  period: string;
  location?: string;
  isPlaceholder?: boolean;
  summary: string;
  responsibilities: string[];
  tools: string[];
}
