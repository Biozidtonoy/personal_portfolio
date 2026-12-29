export type ArticleStatus = "published" | "draft";

export interface ArticleCodeBlock {
  title: string;
  language: string;
  code: string;
  isIllustrative?: boolean;
}

export interface ArticleStep {
  id: string;
  heading: string;
  body: string[];
  codeBlock?: ArticleCodeBlock;
  callout?: {
    type: "note" | "tip" | "caution";
    text: string;
  };
}

export interface ArticleDiagram {
  title: string;
  caption: string;
  imageUrl?: string;
  asciiDiagram?: string;
}

export interface ArticleReference {
  label: string;
  url?: string;
  note?: string;
}

export interface JournalArticle {
  slug: string;
  aliases?: string[];
  title: string;
  subtitle: string;
  status: ArticleStatus;
  scopeLabel: string;
  publishedAt: string;
  updatedAt?: string;
  category: string;
  tags: string[];
  readingTime: string;
  shortDescription: string;

  introduction: string[];
  problemStatement: string;
  objectives: string[];
  toolsAndEnvironment: string[];
  steps: ArticleStep[];
  diagrams?: ArticleDiagram[];
  findingsAndAnalysis: string[];
  lessonsLearned: string[];
  references: ArticleReference[];
}
