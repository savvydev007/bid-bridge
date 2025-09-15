
import { UploadedDocument } from '@/contexts/bid-navigator';
import { getFallbackData } from '../fallbackData';
import { AnalyzedDocument } from './types';

export const createFallbackDocument = (document: UploadedDocument): AnalyzedDocument => {
  // console.log('Creating fallback document due to analysis failure');
  const fallbackData = getFallbackData();
  
  return {
    ...document,
    basicInfo: fallbackData.basicInfo,
    tocData: fallbackData.tocData,
    requirements: fallbackData.requirements,
    timeline: fallbackData.timeline,
    submissionFormat: fallbackData.submissionFormat,
    evaluationCriteria: fallbackData.evaluationCriteria,
    pricingInfo: fallbackData.pricingInfo,
    contactDetails: fallbackData.contactDetails,
    clarificationProcess: fallbackData.clarificationProcess,
    requiredForms: fallbackData.requiredForms,
    postSubmission: fallbackData.postSubmission,
    bidEligibility: fallbackData.bidEligibility,
    actionItems: fallbackData.actionItems,
    insightSummary: "This is a sample summary based on fallback data. The actual document couldn't be analyzed properly.",
    keyFindings: [
      "This is using fallback data - please review the document manually",
      "Consider re-uploading the document in a different format",
      "Key dates and requirements should be manually identified"
    ],
    nextSteps: [
      "Review the original document carefully",
      "Set up manual tracking for key requirements",
      "Create a timeline based on key dates from the document",
      "Identify team members responsible for each response section"
    ],
    solicitationDetails: null
  };
};
