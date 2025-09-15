
import { UploadedDocument } from '@/contexts/bid-navigator';
import { AnalyzedDocument } from './types';

/**
 * Handles errors that occur during document analysis
 * Returns a baseline document with error information
 */
export const handleAnalysisError = (error: any, document: UploadedDocument): AnalyzedDocument => {
  console.error('Document analysis error:', error);
  
  // Create basic document with error state
  return {
    ...document,
    basicInfo: {
      title: document.name || '',
      agency: '',
      rfpNumber: '',
      deadline: '',
      duration: ''
    },
    tocData: [],
    requirements: [],
    timeline: [],
    submissionFormat: [],
    evaluationCriteria: [],
    pricingInfo: [],
    contactDetails: [],
    clarificationProcess: [],
    requiredForms: [],
    postSubmission: [],
    bidEligibility: [],
    actionItems: [{
      id: 1,
      task: 'Review Document Manually',
      description: 'Automatic analysis failed - review document manually',
      priority: 'high',
      status: 'not_started',
      dueDate: null,
      assignedTo: '',
      notes: `Analysis error: ${error.message || 'Unknown error'}`
    }],
    insightSummary: 'Unable to analyze document. Please review manually.',
    keyFindings: ['Document analysis failed'],
    nextSteps: ['Review document manually', 'Contact support if issue persists'],
    solicitationDetails: null
  };
};
