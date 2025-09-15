
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { SolicitationDetails } from '../types';
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';

/**
 * Extracts solicitation details from document using GPT-4o
 */
export const extractSection1WithAI = async (
  document: UploadedDocument | KnowledgeBankDocument
): Promise<SolicitationDetails | null> => {
  try {
    // console.log('Starting Section 1 extraction with GPT-4o...');
    
    // Get the document URL
    if (!document.file_url) {
      console.error('Document has no file URL for extraction');
      toast.error('Document has no URL for AI analysis');
      return null;
    }
    
    // console.log(`Using document URL: ${document.file_url}`);
    
    // Call the consolidated analyze-rfp edge function with the analyze-section1 action
    // console.log('Calling analyze-rfp edge function with analyze-section1 action...');
    const { data, error } = await supabase.functions.invoke('analyze-rfp', {
      body: { 
        fileUrl: document.file_url,
        action: 'analyze-section1'
      }
    });
    
    if (error) {
      console.error('Error calling analyze-rfp function:', error);
      toast.error('Error analyzing document with AI', {
        description: error.message || 'Unknown error occurred'
      });
      return null;
    }
    
    if (!data || !data.success || !data.data) {
      console.error('No valid data returned from analyze-rfp function', data);
      toast.error('AI extraction returned incomplete data');
      return null;
    }
    
    // console.log('Section 1 extraction completed successfully');
    // console.log('Extracted data:', data.data);
    
    // Convert and type-check the extracted data
    const extractedData = data.data as SolicitationDetails;
    
    // Return the fully typed solicitation details
    return {
      title: extractedData.title || null,
      agency: extractedData.agency || null,
      rfpNumber: extractedData.rfpNumber || null,
      solicitationType: extractedData.solicitationType || null,
      contractType: extractedData.contractType || null,
      closingDate: extractedData.closingDate || null,
      startDate: extractedData.startDate || null,
      endDate: extractedData.endDate || null,
      awardDate: extractedData.awardDate || null,
      contractLength: extractedData.contractLength || null,
      optionPeriods: extractedData.optionPeriods || null,
      location: extractedData.location || null,
      exactLocation: extractedData.exactLocation || null
    };
  } catch (error) {
    console.error('Error during Section 1 extraction:', error);
    toast.error('Error extracting solicitation details with AI');
    return null;
  }
};
