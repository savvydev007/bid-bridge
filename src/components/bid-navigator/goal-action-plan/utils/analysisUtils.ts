
import { UploadedDocument } from '@/contexts/bid-navigator/types';
import { KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { analyzeDocumentContent } from '../document-analyzer/analyzeDocumentContent';
import { documentHasValidContent } from './documentUtils';

/**
 * Analyzes document content locally without AI
 */
export const analyzeDocument = async (
  mainDocument: UploadedDocument | KnowledgeBankDocument,
  setGenerationProgress: (value: number) => void,
  progressSteps: number[]
): Promise<any> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if ('file_name' in mainDocument) {
    // For knowledge bank documents - create a compatible object
    return analyzeDocumentContent({
      id: mainDocument.id,
      name: mainDocument.file_name,
      type: mainDocument.document_type,
      size: mainDocument.file_size,
      uploadDate: new Date(mainDocument.created_at),
      file: new File([new Blob([''])], mainDocument.file_name),
      isMainDocument: mainDocument.is_main_document || false,
      file_url: mainDocument.file_url
    });
  } else if ('name' in mainDocument) {
    // For uploaded documents
    return analyzeDocumentContent(mainDocument);
  }
  
  throw new Error('Invalid document format');
};

/**
 * Validates if the analysis results contain meaningful data
 */
export const validateAnalysisResults = (analyzedDocument: any): boolean => {
  const hasMeaningfulData = analyzedDocument && 
    analyzedDocument.basicInfo && 
    analyzedDocument.basicInfo.title && 
    !analyzedDocument.basicInfo.title.includes('SAMPLE DATA');
  
  return hasMeaningfulData;
};

/**
 * Verify document contents are valid for analysis
 */
export const verifyDocumentContent = (
  mainDocument: UploadedDocument | KnowledgeBankDocument | null
): void => {
  if (!mainDocument) {
    console.error('No document selected for analysis');
    throw new Error('No document selected for analysis');
  }
  
  const hasValidContent = documentHasValidContent(mainDocument);
  
  if (!hasValidContent) {
    console.error('Document file URL missing:', 
      'file_name' in mainDocument ? mainDocument.file_name : mainDocument.name);
    throw new Error('The selected document lacks a valid file URL for analysis');
  }
};
