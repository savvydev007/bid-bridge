export interface AnalyzeRequest {
  fileUrl: string;
  projectId: string;
  documentId: string;
}

export interface AnalyzeResponse {
  success: boolean;
  error?: string;
  data?: ExtractionResponse;
}

export interface ExtractionResponse {
  basicInformation: {
    title: string;
    agency: string;
    solicitationNumber: string;
    type: string;
    dueDate: string;
    startDate: string;
    contractDuration: string;
  };
  contactInformation: { data: string[] };
  locationServiceArea: { data: string[] };
  importantDates: { data: string[] };
  submissionRules: { data: string[] };
  evaluationCriteria: { data: string[] };
  proposalStructure: { data: string[] };
  requiredForms: { data: string[] };
  scopeOfWork: { data: string[] };
  solicitationAttachments: { data: string[] };
  pastPerformance: { data: string[] };
  attachmentsAndExhibits: { data: string[] };
  packagingAndLabeling: { data: string[] };
}

export interface TimelineEntry {
  date: string;
  description: string;
}

export interface Contact {
  name: string;
  role: string;
  email: string;
  phone: string;
} 