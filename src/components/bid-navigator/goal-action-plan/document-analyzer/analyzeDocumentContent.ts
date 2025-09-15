
import { UploadedDocument } from '@/contexts/bid-navigator';
import { processDocument } from './analysis/documentProcessor';
import { AnalyzedDocument } from './analysis/types';
import { toast } from 'sonner';

/**
 * Main entry point for document analysis
 * Analyzes a document and returns structured data
 */
export const analyzeDocumentContent = async (document: UploadedDocument): Promise<AnalyzedDocument | null> => {
  try {
    // console.log('Starting document analysis for:', document.name);
    
    // Check if document has a file URL
    if (!document.file_url) {
      console.error('No file URL available for document', document.id);
      toast.error('Document file URL is missing', {
        description: 'Please try reuploading the document.'
      });
      throw new Error('Document file URL is missing');
    }
    
    // Log the file URL
    // console.log(`Document file URL: ${document.file_url}`);
    
    // Process the document using the file URL
    // console.log('Processing document...');
    const analyzedDocument = await processDocument(document);
    
    // console.log('Document analysis complete');
    return analyzedDocument;
  } catch (error) {
    console.error('Error analyzing document content:', error);
    throw error;
  }
};
