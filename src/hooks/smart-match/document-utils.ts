
import { SmartMatchDocument } from './types';

/**
 * Utility functions for document processing in smart match
 */

/**
 * Check if document content is valid for processing
 */
export const hasValidDocumentContent = (document: SmartMatchDocument | null): boolean => {
  if (!document) return false;
  
  // Check if document has a file URL
  if (!document.fileUrl && !document.file_url) {
    return false;
  }
  
  // Check if filename exists
  if (!document.fileName && !document.file_name) {
    return false;
  }
  
  return true;
};

/**
 * Extract text from a File object
 */
export const extractTextFromFile = async (file: File): Promise<string> => {
  // For text files
  if (file.type === 'text/plain') {
    return await file.text();
  }
  
  // For other file types, attempt to read as text but handle errors
  try {
    const text = await file.text();
    return text;
  } catch (error) {
    console.error('Error extracting text from file:', error);
    return '';
  }
};

/**
 * Process and clean document content
 */
export const cleanupDocumentText = (text: string): string => {
  if (!text) return '';
  
  // Remove excessive whitespace
  let cleaned = text.replace(/\s+/g, ' ');
  
  // Remove common encoding issues
  cleaned = cleaned.replace(/â€/g, '"');
  cleaned = cleaned.replace(/â€/g, '"');
  cleaned = cleaned.replace(/â€™/g, "'");
  cleaned = cleaned.replace(/â€"/g, "—");
  
  // Remove form feed characters
  cleaned = cleaned.replace(/\f/g, '\n');
  
  // Normalize line breaks
  cleaned = cleaned.replace(/\r\n/g, '\n');
  
  // Remove repeated line breaks
  cleaned = cleaned.replace(/\n\s*\n\s*\n/g, '\n\n');
  
  return cleaned;
};
