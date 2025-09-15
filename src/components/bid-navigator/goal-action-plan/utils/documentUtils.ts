
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator';

/**
 * Find the main document in an array of documents
 * Returns the first document with isMainDocument or null
 */
export const findMainDocument = (documents: UploadedDocument[]): UploadedDocument | null => {
  if (!documents || documents.length === 0) return null;
  
  // First, look for documents explicitly marked as main
  const mainDocument = documents.find(doc => doc.isMainDocument === true);
  if (mainDocument) return mainDocument;
  
  // If no document is marked as main, look for RFP/RFQ documents
  const rfpDoc = documents.find(doc => 
    doc.type === 'RFP' || 
    doc.type === 'RFQ' || 
    (doc.name && doc.name.toUpperCase().includes('RFP'))
  );
  if (rfpDoc) return rfpDoc;
  
  // If still no document found, return the first one
  return documents[0];
};

/**
 * Find the main document from various document sources
 */
export const findMainDocument2 = (
  projectId: string | null,
  knowledgeBankDocuments: KnowledgeBankDocument[],
  selectedRfpDocument: UploadedDocument | null,
  uploadedDocuments: UploadedDocument[]
): UploadedDocument | KnowledgeBankDocument | null => {
  // First, check if there's a selected RFP document
  if (selectedRfpDocument) return selectedRfpDocument;
  
  // Next, check if there are any knowledge bank documents with the given project ID
  if (projectId && knowledgeBankDocuments && knowledgeBankDocuments.length > 0) {
    // Filter documents for the current project
    const projectDocuments = knowledgeBankDocuments.filter(
      doc => doc.bid_project_id === projectId
    );
    
    // Look for main document in knowledge bank
    const mainDoc = projectDocuments.find(doc => doc.is_main_document === true);
    if (mainDoc) return mainDoc;
    
    // Look for RFP/RFQ documents
    const rfpDoc = projectDocuments.find(
      doc => doc.document_type === 'RFP' || doc.document_type === 'RFQ'
    );
    if (rfpDoc) return rfpDoc;
    
    // If no specific document found, use first one
    if (projectDocuments.length > 0) return projectDocuments[0];
  }
  
  // Fall back to uploaded documents
  return findMainDocument(uploadedDocuments);
};

/**
 * Check if document has valid content for processing
 * Works with both UploadedDocument and KnowledgeBankDocument
 */
export const documentHasValidContent = (
  document: UploadedDocument | KnowledgeBankDocument
): boolean => {
  // Document should have a valid file_url
  return !!document && !!document.file_url;
};
