
import { toast } from 'sonner';
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';
import { findMainDocument2, documentHasValidContent } from './documentUtils';

/**
 * Validates document availability and returns the main document
 */
export const validateDocuments = (
  selectedProjectId: string | null,
  knowledgeBankDocuments: KnowledgeBankDocument[],
  selectedRfpDocument: UploadedDocument | null,
  uploadedDocuments: UploadedDocument[]
): {isValid: boolean; mainDocument: UploadedDocument | KnowledgeBankDocument | null} => {
  // Find main document (either selected or first in the list)
  const mainDocument = findMainDocument2(selectedProjectId, knowledgeBankDocuments, selectedRfpDocument, uploadedDocuments);
  
  // console.log('Document validation - Main document found:', mainDocument?.id || 'none');
  
  // For projects, we want to allow GAP generation even if there's only a basic project
  // So we'll consider validation successful if we have a selected project ID
  const isValid = !!mainDocument || !!selectedProjectId;
  
  // Debug logs to help identify document availability
  // console.log('Document validation - Uploaded docs:', uploadedDocuments?.length || 0);
  // console.log('Document validation - Knowledge bank docs:', knowledgeBankDocuments?.length || 0);
  // console.log('Document validation - Selected project ID:', selectedProjectId);
  // console.log('Document validation - Has valid main document or project:', isValid);

  return { isValid, mainDocument };
};

/**
 * Verify document content is valid for analysis
 */
export const verifyDocumentContent = (
  document: UploadedDocument | KnowledgeBankDocument | null
): boolean => {
  if (!document) {
    console.warn('No document selected for analysis - will try to use project ID only');
    return false;
  }
  
  const hasValidContent = documentHasValidContent(document);
  // console.log('Document has valid content:', hasValidContent);
  
  if (!hasValidContent) {
    console.warn('Document content missing or too short:', 
      'file_name' in document ? document.file_name : document.name);
    return false;
  }
  
  return true;
};
