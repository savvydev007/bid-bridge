
import { AnalyzedRfpData, SolicitationDetails } from '../../types';
import { toast } from 'sonner';

/**
 * Basic extractor that returns information without OpenAI
 */
export const extractSolicitationDetails = async (
  rfpData: AnalyzedRfpData
): Promise<SolicitationDetails> => {
  try {
    // Return basic data that was already extracted
    return {
      title: rfpData.basicInfo?.title || null,
      agency: rfpData.basicInfo?.agency || null,
      rfpNumber: rfpData.basicInfo?.rfpNumber || null,
      solicitationType: rfpData.basicInfo?.type || 'Main Solicitation',
      contractType: null,
      closingDate: rfpData.basicInfo?.deadline || null,
      startDate: null,
      endDate: null,
      awardDate: null,
      contractLength: rfpData.basicInfo?.duration || null,
      optionPeriods: null,
      location: null,
      exactLocation: null
    };
  } catch (error) {
    console.error('Error extracting solicitation details:', error);
    toast.error('Could not extract solicitation details');
    
    // Return minimal data
    return {
      title: rfpData.basicInfo?.title || null,
      agency: rfpData.basicInfo?.agency || null,
      rfpNumber: rfpData.basicInfo?.rfpNumber || null,
      solicitationType: null,
      contractType: null,
      closingDate: rfpData.basicInfo?.deadline || null,
      startDate: null,
      endDate: null,
      awardDate: null,
      contractLength: null,
      optionPeriods: null,
      location: null,
      exactLocation: null
    };
  }
};
