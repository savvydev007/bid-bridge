
import { toast } from 'sonner';
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { supabase } from '@/integrations/supabase/client';
import { SolicitationDetails } from '../types';
import { extractSection1WithAI } from './section1Extractor';

/**
 * Extracts data from document using AI
 */
export const extractDataWithAI = async (
  document: UploadedDocument | KnowledgeBankDocument,
  setGenerationProgress: (value: number) => void
): Promise<Partial<SolicitationDetails>> => {
  // Update progress to indicate we're using AI
  setGenerationProgress(20);
  toast.info('Using AI to analyze document', { 
    description: 'This may take a moment...',
    duration: 3000
  });
  
  try {
    // Check if we have a file URL
    if (!document.file_url) {
      console.error('Document has no file URL for AI extraction');
      toast.error('Document URL missing for AI analysis');
      return createMinimalFallback(document);
    }
    
    // First, try to get detailed Section 1 data using GPT-4o
    const section1Data = await extractSection1WithAI(document);
    
    if (section1Data) {
      setGenerationProgress(40);
      return section1Data;
    }
    
    // If Section 1 specific extraction failed, fall back to general extraction
    
    // Call the unified analyze-rfp function with analyze action
    const { data, error } = await supabase.functions.invoke('analyze-rfp', {
      body: { 
        fileUrl: document.file_url,
        documentType: 'file_name' in document ? document.document_type : document.type,
        action: 'analyze'
      }
    });
    
    if (error) {
      console.error('Error calling analyze-rfp function:', error);
      throw new Error(`AI extraction failed: ${error.message}`);
    }
    
    if (!data || !data.success || !data.data) {
      console.error('Invalid data returned from analyze-rfp function');
      throw new Error('AI extraction returned invalid data');
    }
    
    // Extract basic information from the AI response
    const basicInfo = data.data.basicInformation || {};
    
    // Map to SolicitationDetails format
    const aiExtractedData: Partial<SolicitationDetails> = {
      title: basicInfo.title || null,
      agency: basicInfo.agency || null,
      rfpNumber: basicInfo.solicitationNumber || null,
      solicitationType: basicInfo.type || null,
      contractType: basicInfo.contractType || null,
      closingDate: basicInfo.dueDate || null,
      startDate: null,
      endDate: null,
      awardDate: null,
      contractLength: basicInfo.contractDuration || null,
      optionPeriods: null,
      location: basicInfo.location || null,
      exactLocation: null
    };
    
    // If extraction didn't provide data, try to use basic info from the document
    if (!aiExtractedData.title && 'basicInfo' in document) {
      // Safely access basicInfo with proper type assertion
      if ((document as any).basicInfo) {
        const basicInfo = (document as any).basicInfo as {
          title?: string;
          agency?: string;
          rfpNumber?: string;
          deadline?: string;
          duration?: string;
        };
        
        // Use type-safe properties
        aiExtractedData.title = basicInfo.title || null;
        aiExtractedData.agency = basicInfo.agency || null;
        aiExtractedData.rfpNumber = basicInfo.rfpNumber || null;
        aiExtractedData.closingDate = basicInfo.deadline || null;
        aiExtractedData.contractLength = basicInfo.duration || null;
      }
    } else if (!aiExtractedData.title) {
      // Extract basic info from document name or properties as fallback
      aiExtractedData.title = 'name' in document ? document.name : 
                            ('file_name' in document ? document.file_name : null);
    }
    
    // Return extracted data
    return aiExtractedData;
  } catch (error) {
    console.error('Error during AI extraction:', error);
    toast.error('AI extraction encountered an issue, using basic information');
    
    return createMinimalFallback(document);
  }
};

/**
 * Create a minimal fallback with document basics
 */
const createMinimalFallback = (document: UploadedDocument | KnowledgeBankDocument): Partial<SolicitationDetails> => {
  return {
    title: 'name' in document ? document.name : 
           ('file_name' in document ? document.file_name : null),
    agency: null,
    rfpNumber: null,
    solicitationType: null,
    contractType: null,
    closingDate: null,
    startDate: null,
    endDate: null,
    awardDate: null,
    contractLength: null,
    optionPeriods: null,
    location: null,
    exactLocation: null
  };
};
