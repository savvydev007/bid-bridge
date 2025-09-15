
import { UploadedDocument } from '@/contexts/bid-navigator';
import { processDocument } from './documentProcessor';
import { AnalyzedDocument } from './types';

/**
 * Main function to analyze document content
 */
export const analyzeDocumentContent = async (document: UploadedDocument): Promise<AnalyzedDocument> => {
  try {
    // console.log('Starting document analysis for:', document.name);
    
    // Check if we have a file URL
    if (!document.file_url) {
      console.error('Document has no file URL for analysis');
      throw new Error('Missing file URL for document analysis');
    }
    
    // Process the document using our specialized module
    return await processDocument(document);
    
  } catch (error) {
    console.error('Error in analyzeDocumentContent:', error);
    throw error; // Let the caller handle this error
  }
};
