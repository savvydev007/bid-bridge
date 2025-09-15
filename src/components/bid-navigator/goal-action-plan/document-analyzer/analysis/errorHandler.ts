
import { UploadedDocument } from '@/contexts/bid-navigator';
import { AnalyzedDocument } from './types';

/**
 * Handles errors that occur during document analysis
 */
export const handleAnalysisError = (error: any, document: UploadedDocument): AnalyzedDocument => {
  console.error('Error analyzing document:', error);
  
  // Return a basic structure with error information
  return {
    ...document,
    basicInfo: {
      title: document.name || 'Unknown document',
      agency: '',
      rfpNumber: '',
      deadline: '',
      duration: '',
    },
    tocData: [],
    requirements: [],
    timeline: [],
    submissionFormat: [],
    evaluationCriteria: [],
    clarificationProcess: [],
    contactDetails: [],
    pricingInfo: [],
    requiredForms: [],
    postSubmission: [],
    actionItems: [],
    bidEligibility: [],
    insightSummary: `Error analyzing document: ${error.message || 'Unknown error'}`,
    keyFindings: ['Unable to analyze document due to error'],
    nextSteps: ['Try uploading a different document format', 'Contact support if the issue persists'],
    solicitationDetails: null
  };
};
