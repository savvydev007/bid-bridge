
import { UploadedDocument, KnowledgeBankDocument } from '@/contexts/bid-navigator/types';

/**
 * Common interface for properties needed during document analysis
 * Helps when handling both UploadedDocument and KnowledgeBankDocument
 */
export interface DocumentBase {
  id: string;
  file_url: string;
}

/**
 * Type guard to check if a document is a KnowledgeBankDocument
 */
export function isKnowledgeBankDocument(doc: UploadedDocument | KnowledgeBankDocument): doc is KnowledgeBankDocument {
  return 'file_name' in doc && 'document_type' in doc;
}

/**
 * Type guard to check if a document is an UploadedDocument
 */
export function isUploadedDocument(doc: UploadedDocument | KnowledgeBankDocument): doc is UploadedDocument {
  return 'isMainDocument' in doc && 'file' in doc;
}

/**
 * Adapts different document types to a common structure
 * This simplifies working with multiple document sources
 */
export function normalizeDocument(doc: UploadedDocument | KnowledgeBankDocument) {
  if (isKnowledgeBankDocument(doc)) {
    return {
      id: doc.id,
      name: doc.file_name,
      type: doc.document_type,
      isMain: doc.is_main_document,
      fileUrl: doc.file_url,
    };
  } else {
    return {
      id: doc.id,
      name: doc.name,
      type: doc.type, 
      isMain: doc.isMainDocument,
      fileUrl: doc.file_url,
    };
  }
}
