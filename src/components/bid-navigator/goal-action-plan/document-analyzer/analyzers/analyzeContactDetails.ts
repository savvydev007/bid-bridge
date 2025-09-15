
import { extractContactDetails } from '@/components/bid-navigator/response-wizard/document-extraction';

// Define the expected output type
interface ContactDetailItem {
  id: number;
  name: string;
  title: string;
  email: string;
  phone: string;
  department: string;
  details: string;
}

export const analyzeContactDetails = async (content: string): Promise<ContactDetailItem[]> => {
  try {
    const extractedContactDetails = extractContactDetails(content);
    
    // Create a default contact if we have a name
    if (extractedContactDetails && extractedContactDetails.officialContactName) {
      return [
        {
          id: 1,
          name: extractedContactDetails.officialContactName || 'Contact Person',
          title: extractedContactDetails.contactTitle || 'Staff',
          email: extractedContactDetails.submissionAddress || 'contact@agency.gov',
          phone: '(555) 555-5555',
          department: 'Procurement',
          details: extractedContactDetails.questionSubmissionProcess || 'No additional details'
        }
      ];
    }
    
    // Return fallback data if extraction failed
    return [
      {
        id: 1,
        name: 'Procurement Officer',
        title: 'Procurement Officer',
        email: 'procurement@agency.gov',
        phone: '(555) 555-5555',
        department: 'Procurement',
        details: 'Questions must be submitted in writing'
      }
    ];
  } catch (error) {
    console.error('Error analyzing contact details:', error);
    
    // Return fallback data on error
    return [
      {
        id: 1,
        name: 'Contact Person',
        title: 'Staff',
        email: 'contact@agency.gov',
        phone: '(555) 555-5555',
        department: 'Procurement',
        details: 'No details available'
      }
    ];
  }
};
