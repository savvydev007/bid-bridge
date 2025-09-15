
export interface CompileData {
  projectId: string;
  projectTitle: string;
  companyName: string;
  coverPageData?: any;
  completedSections: CompletedSection[];
  documentStyle: 'elegant' | 'professional' | 'standard' | 'basic';
  includeTableOfContents: boolean;
}

export interface CompletedSection {
  proposalType: string;
  title: string;
  responses: Record<string, any>;
  order: number;
}

export interface CompiledDocument {
  title: string;
  htmlContent: string;
  sections: DocumentSection[];
  hasCoverPage: boolean;
  hasTOC: boolean;
  totalPages: number;
  wordCount: number;
}

export interface DocumentSection {
  id: string;
  title: string;
  content: string;
  pageNumber: number;
  type: 'cover' | 'toc' | 'content';
}

export interface TOCEntry {
  title: string;
  pageNumber: number;
  level: number;
}
