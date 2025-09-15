
import { UploadedDocument } from '@/contexts/bid-navigator';
import { AnalyzedDocument } from './types';
import { validateExtractedData } from './validation';
import { analyzeContent } from './contentAnalyzer';
import { generateInsights } from './insightsGenerator';
import { extractDetailedSolicitationInfo } from './solicitationExtractor';
import { toast } from 'sonner';

/**
 * Extract and analyze data from document content
 */
export const extractDocumentData = async (
  document: UploadedDocument, 
  fileUrl: string,
  metadata?: Record<string, any>
): Promise<AnalyzedDocument> => {
  // console.log('Extracting data from document file URL...');
  
  try {
    // Step 1: Analyze content using various analyzers, enhanced with metadata if available
    const rfpData = await analyzeContent(fileUrl);
    
    // Step 2: Extract detailed solicitation information
    const solicitationDetails = await extractDetailedSolicitationInfo(rfpData);
    
    // Step 3: Generate insights, findings and next steps
    const { insightSummary, keyFindings, nextSteps } = await generateInsights(rfpData);
    
    // Step 4: Combine all analyzed data with the original document
    const analyzedDocument: AnalyzedDocument = {
      ...document,
      basicInfo: rfpData.basicInfo,
      tocData: rfpData.tocData,
      requirements: rfpData.requirements,
      timeline: rfpData.timeline,
      submissionFormat: rfpData.submissionFormat,
      evaluationCriteria: rfpData.evaluationCriteria,
      pricingInfo: rfpData.pricingInfo,
      contactDetails: rfpData.contactDetails,
      clarificationProcess: rfpData.clarificationProcess,
      requiredForms: rfpData.requiredForms,
      postSubmission: rfpData.postSubmission,
      bidEligibility: rfpData.bidEligibility,
      actionItems: rfpData.actionItems,
      insightSummary,
      keyFindings,
      nextSteps,
      solicitationDetails
    };

    return analyzedDocument;
  } catch (error) {
    console.error('Error during document analysis:', error);
    toast.error('Error analyzing document', {
      description: 'Failed to extract complete information from document'
    });
    throw error;
  }
};

// Re-export validation function for external use
export { validateExtractedData } from './validation';
