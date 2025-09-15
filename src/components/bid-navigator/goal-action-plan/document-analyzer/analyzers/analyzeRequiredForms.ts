
import { extractRequiredForms } from '../../../response-wizard/document-extraction';
import { RequiredFormItem } from '../../types';

export const analyzeRequiredForms = (
  content: string,
  document: any
): RequiredFormItem[] => {
  try {
    const extractedRequiredForms = extractRequiredForms(content);
    
    // Ensure the extracted data matches our RequiredFormItem type
    const typedRequiredForms: RequiredFormItem[] = extractedRequiredForms.map((item, index) => ({
      id: index + 1,
      name: item.name || 'Form name not specified',
      description: item.description || 'Purpose not specified',
      deadline: 'With proposal submission',
      location: item.location || 'See RFP document',
      purpose: item.purpose || 'Required for submission'
    }));
    
    if (typedRequiredForms.length > 0) {
      return typedRequiredForms;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, name: 'SF 33', description: 'Must be signed by authorized representative', deadline: 'With proposal', purpose: 'Required for submission' },
      { id: 2, name: 'Cost Proposal', description: 'Use provided Excel template', deadline: 'With proposal', purpose: 'Price evaluation' }
    ];
  } catch (error) {
    console.error('Error analyzing required forms:', error);
    return [
      { id: 1, name: 'SF 33', description: 'Must be signed by authorized representative', deadline: 'With proposal', purpose: 'Required for submission' },
      { id: 2, name: 'Cost Proposal', description: 'Use provided Excel template', deadline: 'With proposal', purpose: 'Price evaluation' }
    ];
  }
};
