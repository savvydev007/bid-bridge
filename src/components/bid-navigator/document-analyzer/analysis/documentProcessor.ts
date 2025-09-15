
// eslint-disable-next-line import/no-restricted-paths
// Do NOT import from 'bid-navigator-old' or reference 'bid-navigator-old' anywhere in this file.
import { UploadedDocument } from '@/contexts/bid-navigator';
import { AnalyzedDocument } from './types';
import { handleAnalysisError } from './errorHandler';
import { supabase } from '@/integrations/supabase/client';
import { generateDocumentMetadata } from '@/components/bid-navigator/file-upload/document-processor';

/**
 * Processes the document and performs the actual analysis
 * Updated to use file URL instead of content
 */
export const processDocument = async (
  document: UploadedDocument
): Promise<AnalyzedDocument> => {
  try {
    // Verify that we have a file URL
    if (!document.file_url) {
      throw new Error('Document has no file URL for analysis');
    }
    
    // console.log(`Processing document with file URL: ${document.file_url}`);
    // console.log('Document type:', document.type);
    
    // Generate document metadata to enhance analysis
    const metadata = generateDocumentMetadata(document.name);
    // console.log('Generated basic metadata:', Object.keys(metadata));
    
    // Add a small delay to prevent UI freezing and show progress updates
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Use our consolidated analyze-rfp edge function
    try {
      // console.log('Calling Edge Function for document analysis with file URL...');
      
      const { data, error } = await supabase.functions.invoke('analyze-rfp', {
        body: { 
          fileUrl: document.file_url,
          documentType: document.type || 'RFP',
          action: 'analyze-document',
          metadata: metadata // Include the metadata to enhance analysis
        }
      });
      
      if (error) {
        console.error('Error calling analyze-rfp function:', error);
        throw new Error(`Edge function analysis failed: ${error.message}`);
      }
      
      if (data && data.success && data.data) {
        // console.log('Edge function analysis successful!');
        // console.log('Data sections available:', Object.keys(data.data));
        
        // Generate insights
        const insightSummary = data.data.insights?.summary || 'Review this document carefully to identify all requirements and deadlines.';
        const keyFindings = data.data.insights?.keyFindings || ["Review the document thoroughly", "Note all deadlines and requirements", "Identify potential opportunity details"];
        const nextSteps = data.data.insights?.nextSteps || ["Create a proposal response schedule", "Assign team roles and responsibilities", "Begin drafting response approach"];
        
        // Transform the data into AnalyzedDocument format
        const analyzedDocument: AnalyzedDocument = {
          ...document,
          basicInfo: {
            title: data.data.basicInformation?.title || metadata.title || '',
            agency: data.data.basicInformation?.agency || metadata.agency || '',
            rfpNumber: data.data.basicInformation?.solicitationNumber || metadata.rfpNumber || '',
            deadline: data.data.importantDates?.submissionDeadline || metadata.deadline || '',
            duration: data.data.basicInformation?.contractDuration || '',
          },
          tocData: data.data.tableOfContents || [],
          requirements: data.data.scopeOfWork?.requirements || [],
          timeline: data.data.importantDates?.timeline || [],
          submissionFormat: data.data.submissionRequirements?.format || [],
          evaluationCriteria: data.data.evaluationCriteria?.criteria || [],
          pricingInfo: data.data.termsAndConditions?.pricingInfo || [],
          contactDetails: data.data.contactInformation?.contacts || [],
          clarificationProcess: data.data.submissionRequirements?.clarificationProcess || [],
          requiredForms: data.data.submissionRequirements?.requiredForms || [],
          postSubmission: data.data.termsAndConditions?.postSubmission || [],
          bidEligibility: data.data.bidEligibility?.requirements || [],
          actionItems: [],
          insightSummary,
          keyFindings,
          nextSteps,
          solicitationDetails: null
        };
        
        // Generate action items based on the data
        analyzedDocument.actionItems = generateActionItems(analyzedDocument);
        
        return analyzedDocument;
      }
    } catch (edgeFunctionError) {
      console.error('Edge function analysis failed:', edgeFunctionError);
      throw edgeFunctionError;
    }
    
    // If we get here, there was an issue with the analysis
    throw new Error('Document analysis did not return valid results');
    
  } catch (error) {
    return handleAnalysisError(error, document);
  }
};

/**
 * Generate action items based on the analyzed document
 */
const generateActionItems = (document: AnalyzedDocument) => {
  const actionItems = [];
  
  // Add standard action items
  actionItems.push({
    id: 1,
    task: 'Review Submission Deadline',
    description: 'Ensure all deadlines are noted and scheduled',
    priority: 'high',
    status: 'not_started',
    dueDate: document.basicInfo.deadline || null,
    assignedTo: '',
    notes: 'Important to meet all deadlines'
  });
  
  actionItems.push({
    id: 2,
    task: 'Analyze Evaluation Criteria',
    description: 'Review all scoring criteria to optimize proposal',
    priority: 'high',
    status: 'not_started',
    dueDate: null,
    assignedTo: '',
    notes: 'Focus on highest weighted criteria'
  });
  
  // Add more action items based on the document content
  if (document.requiredForms && document.requiredForms.length > 0) {
    actionItems.push({
      id: 3,
      task: 'Complete Required Forms',
      description: `Complete ${document.requiredForms.length} required forms`,
      priority: 'medium',
      status: 'not_started',
      dueDate: document.basicInfo.deadline || null,
      assignedTo: '',
      notes: 'Complete all required forms'
    });
  }
  
  return actionItems;
};
