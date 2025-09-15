
export interface ExtractedData {
  basicInfo?: {
    title?: string;
    agency?: string;
    rfpNumber?: string;
    deadline?: string;
    type?: string;
    duration?: string;
    [key: string]: any;
  };
  basicInformation?: {
    title?: string;
    agency?: string;
    solicitationNumber?: string;
    type?: string;
    dueDate?: string;
    startDate?: string;
    contractDuration?: string;
    [key: string]: any;
  };
  importantDates?: {
    submissionDeadline?: string;
    timeline?: any[];
    [key: string]: any;
  };
  keyFindings?: string[];
  nextSteps?: string[];
  requirements?: string[];
  insights?: {
    keyFindings?: string[];
    nextSteps?: string[];
    [key: string]: any;
  };
  contactInformation?: {
    contacts?: any[];
    [key: string]: any;
  };
  [key: string]: any; // Keep only one index signature at the root level
}
