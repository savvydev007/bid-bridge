/**
 * Define document types for better categorization
 */
export type DocumentType = 'RFP' | 'RFQ' | 'RFI' | 'Amendment' | 'Q&A' | 'Pricing' | 'Technical' | 'Contract' | 'Other';

export const getDocumentType = (fileName: string): DocumentType => {
  const lowerFileName = fileName.toLowerCase();
  
  // Check for RFP indicators
  if (lowerFileName.includes('rfp') || 
      lowerFileName.includes('request for proposal') ||
      lowerFileName.includes('solicitation')) {
    return 'RFP';
  }
  
  // Check for RFQ indicators
  if (lowerFileName.includes('rfq') || 
      lowerFileName.includes('request for quote') ||
      lowerFileName.includes('quotation')) {
    return 'RFQ';
  }
  
  // Check for RFI indicators
  if (lowerFileName.includes('rfi') || 
      lowerFileName.includes('request for information')) {
    return 'RFI';
  }
  
  // Check for amendment indicators
  if (lowerFileName.includes('amendment') || 
      lowerFileName.includes('addendum') ||
      lowerFileName.includes('modification')) {
    return 'Amendment';
  }
  
  // Check for Q&A indicators
  if (lowerFileName.includes('q&a') || 
      lowerFileName.includes('q and a') ||
      lowerFileName.includes('questions') ||
      lowerFileName.includes('answers')) {
    return 'Q&A';
  }
  
  // Check for pricing indicators
  if (lowerFileName.includes('pricing') || 
      lowerFileName.includes('cost') ||
      lowerFileName.includes('price')) {
    return 'Pricing';
  }
  
  // Check for technical indicators
  if (lowerFileName.includes('technical') || 
      lowerFileName.includes('specs') ||
      lowerFileName.includes('specification')) {
    return 'Technical';
  }
  
  // Check for contract indicators
  if (lowerFileName.includes('contract') || 
      lowerFileName.includes('agreement') ||
      lowerFileName.includes('terms')) {
    return 'Contract';
  }
  
  // Default to Other
  return 'Other';
};

// Label documents for internal references
export const getDocumentLabel = (type: DocumentType, isMainDocument: boolean = false): string => {
  if (isMainDocument) {
    if (type === 'RFP' || type === 'RFQ') {
      return 'main_solicitation';
    }
  }
  
  // Default labels based on type
  switch (type) {
    case 'RFP': return 'rfp_document';
    case 'RFQ': return 'rfq_document';
    case 'RFI': return 'rfi_document';
    case 'Amendment': return 'amendment_document';
    case 'Q&A': return 'qa_document';
    case 'Pricing': return 'pricing_document';
    case 'Technical': return 'technical_document';
    case 'Contract': return 'contract_document';
    default: return 'supporting_document';
  }
};

// Add the missing DOCUMENT_TYPE_OPTIONS constant
export const DOCUMENT_TYPE_OPTIONS = [
  { value: 'RFP', label: 'Request for Proposal (RFP)' },
  { value: 'RFQ', label: 'Request for Quote (RFQ)' },
  { value: 'RFI', label: 'Request for Information (RFI)' },
  { value: 'Amendment', label: 'Amendment/Addendum' },
  { value: 'Q&A', label: 'Questions & Answers' },
  { value: 'Pricing', label: 'Pricing Document' },
  { value: 'Technical', label: 'Technical Document' },
  { value: 'Contract', label: 'Contract Document' },
  { value: 'Other', label: 'Other Document Type' }
];

// Add the missing COMMON_KEYWORDS constant
export const COMMON_KEYWORDS = [
  { id: '1', name: 'rfp' },
  { id: '2', name: 'federal' },
  { id: '3', name: 'proposal' },
  { id: '4', name: 'government' },
  { id: '5', name: 'contract' },
  { id: '6', name: 'solicitation' },
  { id: '7', name: 'requirement' },
  { id: '8', name: 'compliance' },
  { id: '9', name: 'bid' },
  { id: '10', name: 'deadline' },
  { id: '11', name: 'scope' },
  { id: '12', name: 'technical' },
  { id: '13', name: 'security' },
  { id: '14', name: 'budget' },
  { id: '15', name: 'pricing' }
];
