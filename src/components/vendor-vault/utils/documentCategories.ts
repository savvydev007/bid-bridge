
import { Document } from '@/types/vendor-vault';

export const categorizeDocument = (document: Document): 'proposal' | 'general' => {
  const fileName = document.fileName.toLowerCase();
  const name = document.name.toLowerCase();
  
  // Check if document comes from ProBrief Builder (Cover Page Template)
  if (fileName.includes('cover page template') || name.includes('cover page template')) {
    return 'proposal';
  }
  
  // All other documents are considered General Documents
  return 'general';
};

export const filterDocumentsByType = (
  documents: Document[], 
  filter: 'all' | 'proposals' | 'general'
): Document[] => {
  if (filter === 'all') return documents;
  
  return documents.filter(doc => {
    const category = categorizeDocument(doc);
    return filter === 'proposals' ? category === 'proposal' : category === 'general';
  });
};

export const getDocumentCounts = (documents: Document[]) => {
  const proposalCount = documents.filter(doc => categorizeDocument(doc) === 'proposal').length;
  const generalCount = documents.filter(doc => categorizeDocument(doc) === 'general').length;
  
  return {
    proposalCount,
    generalCount,
    totalCount: documents.length
  };
};
