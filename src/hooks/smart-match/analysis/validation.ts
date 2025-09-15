
import { SmartMatchProfile } from '@/hooks/use-smart-match-profile';
import { SmartMatchDocument } from '../types';

export interface FormDataFields {
  companyDescription: string;
  servicesOffered: string;
  workType: string;
  preferredLocations: string[];
  certifications: string[];
}

export const validateAnalysisInputs = (
  profileOrFormData: SmartMatchProfile | FormDataFields,
  document: SmartMatchDocument | null
): { valid: boolean; error?: string } => {
  // Validate profile/form data
  if (!profileOrFormData) {
    return { valid: false, error: 'Missing company information' };
  }
  
  const missingFields = [];
  
  if (!profileOrFormData.companyDescription || profileOrFormData.companyDescription.trim() === '') {
    missingFields.push('Company Description');
  }
  
  if (!profileOrFormData.servicesOffered || profileOrFormData.servicesOffered.trim() === '') {
    missingFields.push('Services/Products Offered');
  }
  
  if (!profileOrFormData.workType || profileOrFormData.workType.trim() === '') {
    missingFields.push('Work Type');
  }
  
  if (missingFields.length > 0) {
    return { 
      valid: false, 
      error: `Please complete the following required fields: ${missingFields.join(', ')}` 
    };
  }
  
  // Validate document
  if (!document) {
    return { valid: false, error: 'Please upload a document for analysis' };
  }
  
  if (!document.fileUrl && !document.file_url) {
    return { valid: false, error: 'The uploaded document has no accessible URL' };
  }
  
  return { valid: true };
};
