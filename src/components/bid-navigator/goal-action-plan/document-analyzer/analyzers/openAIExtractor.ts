import { SolicitationDetails } from '../../types';
import { supabase } from '@/integrations/supabase/client';

/**
 * Extract solicitation details using OpenAI API via edge function
 * With fallback mechanism for API quota errors
 */
export const extractWithOpenAI = async (content: string, cleaned_rfp_text?: string): Promise<Partial<SolicitationDetails>> => {
  try {
    // console.log('Starting OpenAI extraction...');
    
    // Use the cleaned text if available, otherwise use the original content
    const textToAnalyze = cleaned_rfp_text || content;
    
    if (!textToAnalyze || textToAnalyze.length < 50) {
      console.error('Text content too short for analysis:', textToAnalyze?.length || 0);
      throw new Error('Document content is too short for analysis');
    }
    
    // Limit content size for analysis to prevent timeouts and quota issues
    const maxContentLength = 25000; // 25K chars to avoid excessive token usage
    const truncatedContent = textToAnalyze.length > maxContentLength 
      ? textToAnalyze.substring(0, maxContentLength) 
      : textToAnalyze;
    
    // Log size of content for debugging
    // console.log(`Text size for analysis: ${truncatedContent.length} characters (truncated from ${textToAnalyze.length})`);
    
    // Call the analyze-document edge function with the text content
    const { data, error } = await supabase.functions.invoke('analyze-rfp', {
      body: { 
        content: truncatedContent,
        documentType: 'rfp',
        action: 'analyze-document'
      }
    });
    
    if (error) {
      console.error('Error calling analyze-rfp function:', error);
      
      // Check if it's a quota error
      if (error.message && error.message.includes('quota')) {
        console.warn('OpenAI quota exceeded, falling back to local extraction');
        return fallbackExtraction(truncatedContent);
      }
      
      throw new Error(`OpenAI extraction failed: ${error.message}`);
    }
    
    if (!data) {
      console.error('No data returned from analyze-rfp function');
      return fallbackExtraction(truncatedContent);
    }
    
    // console.log('OpenAI extraction completed successfully');
    // console.log('OpenAI extraction data sample:', Object.keys(data));
    
    // Transform data into SolicitationDetails format
    const solicitationDetails: Partial<SolicitationDetails> = {
      title: data.basicInformation?.title || null,
      agency: data.basicInformation?.agency || null,
      rfpNumber: data.basicInformation?.solicitationNumber || null,
      solicitationType: data.basicInformation?.type || null,
      contractType: data.basicInformation?.contractType || null,
      closingDate: data.basicInformation?.dueDate || null,
      startDate: data.basicInformation?.startDate || null,
      endDate: data.basicInformation?.endDate || null,
      awardDate: data.basicInformation?.awardDate || null,
      contractLength: data.basicInformation?.contractDuration || null,
      optionPeriods: data.basicInformation?.optionPeriods || null,
      location: data.basicInformation?.location || null,
      exactLocation: data.basicInformation?.exactLocation || null
    };
    
    return solicitationDetails;
  } catch (error) {
    console.error('Error during OpenAI extraction:', error);
    return fallbackExtraction(content);
  }
};

/**
 * Simple fallback extraction method when OpenAI is unavailable
 * Uses regex patterns to extract basic solicitation details
 */
const fallbackExtraction = (content: string): Partial<SolicitationDetails> => {
  // console.log('Using fallback extraction method');
  
  // Basic regex patterns to extract common information
  const titleMatch = content.match(/title[:\s]+([^\n\.]+)/i) || 
                    content.match(/subject[:\s]+([^\n\.]+)/i);
  
  const agencyMatch = content.match(/agency[:\s]+([^\n\.]+)/i) || 
                     content.match(/department[:\s]+([^\n\.]+)/i) ||
                     content.match(/issued\s+by[:\s]+([^\n\.]+)/i);
  
  const rfpMatch = content.match(/solicitation\s+number[:\s]+([^\n\.]+)/i) ||
                  content.match(/rfp\s+number[:\s]+([^\n\.]+)/i) ||
                  content.match(/rfp\s+#[:\s]+([^\n\.]+)/i);
  
  const dueDateMatch = content.match(/due\s+date[:\s]+([^\n\.]+)/i) ||
                      content.match(/closing\s+date[:\s]+([^\n\.]+)/i) ||
                      content.match(/proposal\s+due[:\s]+([^\n\.]+)/i);
  
  // Return extracted details with fallback values
  return {
    title: titleMatch ? titleMatch[1].trim() : 'Untitled Solicitation',
    agency: agencyMatch ? agencyMatch[1].trim() : null,
    rfpNumber: rfpMatch ? rfpMatch[1].trim() : null,
    solicitationType: content.toLowerCase().includes('request for proposal') ? 'RFP' : 
                     content.toLowerCase().includes('request for quotation') ? 'RFQ' :
                     content.toLowerCase().includes('request for information') ? 'RFI' : 'Unknown',
    closingDate: dueDateMatch ? dueDateMatch[1].trim() : null,
    // Other fields set to null for fallback
    startDate: null,
    endDate: null,
    contractType: null,
    awardDate: null,
    contractLength: null,
    optionPeriods: null,
    location: null,
    exactLocation: null
  };
};
