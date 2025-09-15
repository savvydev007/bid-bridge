
import { UploadedDocument } from '@/contexts/bid-navigator';

/**
 * Define the shape of an analyzed document
 * Compatible with UploadedDocument plus additional analyzed data
 */
export interface AnalyzedDocument extends Omit<UploadedDocument, 'tocData'> {
  basicInfo: {
    title: string;
    agency: string;
    rfpNumber: string;
    deadline: string;
    duration?: string;
  };
  tocData: any[];
  requirements: any[];
  timeline: any[];
  submissionFormat: any[];
  evaluationCriteria: any[];
  clarificationProcess: any[];
  contactDetails: any[];
  pricingInfo: any[];
  requiredForms: any[];
  postSubmission: any[];
  actionItems: any[];
  insightSummary: string;
  keyFindings: string[];
  nextSteps: string[];
  bidEligibility: any[];
  solicitationDetails: null | {
    [key: string]: any;
  };
}
