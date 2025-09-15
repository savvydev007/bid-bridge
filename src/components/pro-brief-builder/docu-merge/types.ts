
export interface CompletedSection {
  proposalType: string;
  title?: string;
  responses: Record<string, any>;
}

export interface DocumentSection {
  title: string;
  content: string;
  type: 'cover' | 'toc' | 'proposal';
  pageNumber: number;
}

export interface MergedDocument {
  title: string;
  content: string;
  sections: DocumentSection[];
}

export interface DocuMergeData {
  projectId: string;
  projectTitle?: string;
  companyName?: string;
  coverPageData?: any;
  documentStyle: string;
  tocEnabled: boolean;
  completedSections: CompletedSection[];
  rptdrData?: {
    solicitationNumber?: string;
    issuingAgency?: string;
    submissionInstructions?: string[];
    proposalStructure?: string[];
    scopeOfWork?: string[];
  };
}
