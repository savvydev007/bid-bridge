
import { UploadedDocument } from '@/contexts/bid-navigator';

// Structure for analyzed document data
export interface AnalyzedDocument extends UploadedDocument {
  basicInfo: {
    title: string;
    agency: string;
    rfpNumber: string;
    deadline: string;
    duration: string;
  };
  tocData: any[];
  requirements: any[];
  timeline: any[];
  submissionFormat: any[];
  evaluationCriteria: any[];
  pricingInfo: any[];
  contactDetails: any[];
  clarificationProcess: any[];
  requiredForms: any[];
  postSubmission: any[];
  bidEligibility: any[];
  actionItems: ActionItem[];
  insightSummary: string;
  keyFindings: string[];
  nextSteps: string[];
  solicitationDetails: any;
}

export interface ActionItem {
  id: number;
  task: string;
  description: string;
  priority: string;
  status: string;
  dueDate: string | null;
  assignedTo: string;
  notes: string;
}

export interface AnalyzedRfpData {
  basicInformation: {
    title: string;
    agency: string;
    solicitationNumber: string;
    contractDuration: string;
  };
  importantDates: {
    submissionDeadline: string;
    timeline: any[];
  };
  scopeOfWork: {
    requirements: any[];
  };
  evaluationCriteria: {
    criteria: any[];
  };
  submissionRequirements: {
    format: any[];
    clarificationProcess: any[];
    requiredForms: any[];
  };
  termsAndConditions: {
    pricingInfo: any[];
    postSubmission: any[];
  };
  bidEligibility: {
    requirements: any[];
  };
  contactInformation: {
    contacts: any[];
  };
  tableOfContents: any[];
  insights: {
    summary: string;
    keyFindings: string[];
    nextSteps: string[];
  };
}
