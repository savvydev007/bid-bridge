
/**
 * Utility functions for extracting specific data from solicitation documents
 */

// Import all extractors
import { extractPostSubmissionInfo } from './document-extraction/postSubmissionExtractor';
import { extractContactDetails } from './document-extraction/contactExtractor';
import { extractRequiredForms } from './document-extraction/formsExtractor';
import { extractTimeline } from './document-extraction/timelineExtractor';
import { extractBidEligibility } from './document-extraction/bidEligibilityExtractor';
import { extractEvaluationCriteria } from './document-extraction/evaluationExtractor';
import { extractContractType } from './document-extraction/contractExtractor';
import { extractClarificationProcess } from './document-extraction/clarificationExtractor';
import { 
  extractTitle, 
  extractAgency, 
  extractRfpNumber, 
  extractDeadline, 
  extractDuration 
} from './document-extraction/basicExtractors';

// Export all extractors
export { 
  extractTitle, 
  extractAgency, 
  extractRfpNumber, 
  extractDeadline, 
  extractDuration,
  extractPostSubmissionInfo,
  extractContactDetails,
  extractRequiredForms,
  extractTimeline,
  extractBidEligibility,
  extractEvaluationCriteria,
  extractClarificationProcess,
  extractContractType
};

/**
 * Extract the solicitation type (RFP, RFQ, etc)
 */
export const extractSolicitationType = (content: string): string | null => {
  if (!content) return null;
  
  // Try to find document type from the content
  if (content.includes('Request for Proposal') || content.includes('RFP')) {
    return 'RFP';
  } else if (content.includes('Request for Quote') || content.includes('Request for Quotation') || content.includes('RFQ')) {
    return 'RFQ';
  } else if (content.includes('Request for Information') || content.includes('RFI')) {
    return 'RFI';
  } else if (content.includes('Invitation for Bid') || content.includes('IFB')) {
    return 'IFB';
  } else if (content.includes('Request for Bid') || content.includes('RFB')) {
    return 'RFB';
  }
  
  return null;
};
