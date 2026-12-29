export type ProjectKind = "security-developed" | "security-lab" | "software";

export interface ProjectTerminalExample {
  title: string;
  command: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  kind: ProjectKind;
  kindLabel: string;
  shortDescription: string;
  description: string;

  technologies: string[];
  highlights: string[];

  problemStatement?: string;
  architecture?: string[];
  implementation?: string[];
  keyFindings?: string[];
  scopeNote?: string;
  terminalExample?: ProjectTerminalExample;

  githubUrl?: string;
  liveUrl?: string;
  images?: string[];
}
