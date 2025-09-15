
import { supabase } from '@/integrations/supabase/client';

/**
 * Extract content from various document types
 */
export const extractContent = async (file: File): Promise<string> => {
  try {
    const fileType = file.type;
    
    // Handle different file types
    if (fileType === 'text/plain') {
      return await file.text();
    }
    
    if (fileType === 'text/html') {
      const htmlContent = await file.text();
      return extractPlainTextFromHTML(htmlContent);
    }
    
    // For PDF and other complex documents, use edge function
    if (fileType === 'application/pdf' || file.name.endsWith('.pdf')) {
      return await extractPDFContent(file);
    }
    
    // Default text extraction
    return await file.text();
  } catch (error) {
    console.error('Error extracting content:', error);
    return 'Error: Unable to extract content from document';
  }
};

/**
 * Extract plain text from HTML content
 */
const extractPlainTextFromHTML = (htmlContent: string): string => {
  // Create a temporary DOM element to parse HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;
  return tempDiv.textContent || tempDiv.innerText || '';
};

/**
 * Extract content from PDF files
 */
const extractPDFContent = async (file: File): Promise<string> => {
  try {
    // Upload file temporarily and use edge function for extraction
    const formData = new FormData();
    formData.append('file', file);
    
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('temp_documents')
      .upload(`temp_${Date.now()}_${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`, file);
    
    if (uploadError) {
      throw new Error(`Upload failed: ${uploadError.message}`);
    }
    
    // Get public URL
    const { data: publicUrlData } = await supabase.storage
      .from('temp_documents')
      .getPublicUrl(uploadData.path);
    
    // Call extraction function
    const { data: extractData, error: extractError } = await supabase.functions.invoke('document-parser', {
      body: { 
        fileUrl: publicUrlData.publicUrl,
        fileName: file.name,
        fileType: file.type
      }
    });
    
    // Clean up temporary file
    await supabase.storage
      .from('temp_documents')
      .remove([uploadData.path]);
    
    if (extractError) {
      throw new Error(`Extraction failed: ${extractError.message}`);
    }
    
    return extractData?.content || 'No content extracted';
  } catch (error) {
    console.error('PDF extraction error:', error);
    return 'Error: Unable to extract PDF content';
  }
};

/**
 * Validate extracted content
 */
export const validateExtractedContent = (content: string): boolean => {
  return content && content.trim().length > 0 && !content.startsWith('Error:');
};

/**
 * Clean up extracted text content
 */
export const cleanupExtractedText = (content: string): string => {
  return content
    .replace(/\s+/g, ' ')
    .replace(/\n\s*\n/g, '\n')
    .trim();
};
