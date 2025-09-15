// Request types
export interface AnalyzeRequest {
  fileUrl: string;
  documentType?: string;
  action?: string;
  projectId: string;
  documentId: string;
}

// Response types
export interface AnalyzeResponse {
  success: boolean;
  data?: any;
  error?: string;
}

// Extraction response types
export interface BasicInformation {
  title: string;
  agency: string;
  solicitationNumber: string;
  type: string;
  dueDate: string;
  startDate: string;
  contractDuration: string;
}

export interface TimelineEntry {
  date: string;
  event: string;
}

export interface Contact {
  name: string;
  email?: string;
  phone?: string;
}

export interface ExtractionResponse {
  basicInformation: BasicInformation;
  contactInformation: {
    data: string[];
  };
  locationServiceArea: {
    data: string[];
  };
  importantDates: {
    data: string[];
  };
  submissionRules: {
    data: string[];
  };
  evaluationCriteria: {
    data: string[];
  };
  proposalStructure: {
    data: string[];
  };
  requiredForms: {
    data: string[];
  };
  scopeOfWork: {
    data: string[];
  };
  solicitationAttachments: {
    data: string[];
  };
  pastPerformance: {
    data: string[];
  };
  attachmentsAndExhibits: {
    data: string[];
  };
  packagingAndLabeling: {
    data: string[];
  }
} 