
/**
 * Validates document content for analysis
 */
export const validateDocumentContent = (fileUrl: string): boolean => {
  // Basic validation - check if fileUrl is present
  if (!fileUrl) {
    console.warn('Document file URL is empty');
    return false;
  }
  
  return true;
};

/**
 * Validates if a document is suitable for analysis
 */
export const validateDocument = (document: any): boolean => {
  if (!document) {
    console.warn('Document is null or undefined');
    return false;
  }
  
  // Check if the document has file_url
  const hasFileUrl = !!document.file_url;
  
  if (!hasFileUrl) {
    console.warn('Document has no file URL:', document.id || document.name);
    return false;
  }
  
  return true;
};
