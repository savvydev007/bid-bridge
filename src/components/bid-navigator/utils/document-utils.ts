
/**
 * Utility functions for document processing
 */

/**
 * Detect if the content is likely raw PDF data
 */
export function isPdfContent(content: string): boolean {
  if (!content || typeof content !== 'string') return false;
  
  // Check for common PDF markers
  if (content.startsWith('%PDF') || 
      content.includes('/Type/Catalog') || 
      content.includes('/StructTreeRoot') ||
      (content.includes('/Contents') && content.includes('/Resources') && content.includes('/Page'))) {
    
    // Check the ratio of non-printable characters
    const nonPrintable = content.match(/[^\x20-\x7E\n\r\t]/g) || [];
    const nonPrintableRatio = nonPrintable.length / content.length;
    
    return nonPrintableRatio > 0.1; // If more than 10% is non-printable, likely PDF data
  }
  
  return false;
}

/**
 * Clean PDF content to extract readable text
 */
export function cleanPdfContent(content: string): string {
  // If the content appears to be binary or raw PDF data
  if (isPdfContent(content)) {
    // Try to extract readable text portions
    const textMatches = content.match(/\(([^)]{4,})\)/g) || [];
    let extractedText = textMatches
      .map(match => match.substring(1, match.length - 1)) // Remove the parentheses
      .filter(text => {
        // Filter out binary data and gibberish
        const nonPrintableRatio = (text.replace(/[\x20-\x7E\n\r\t]/g, '').length) / text.length;
        return nonPrintableRatio < 0.3 && text.length > 5;
      })
      .join(' ');
      
    // If we got meaningful text, return it
    if (extractedText.length > 100) {
      return extractedText;
    }
    
    // Otherwise try a different approach - look for text between BT and ET tags
    const btEtMatches = content.match(/BT\s*(.*?)\s*ET/gs) || [];
    extractedText = btEtMatches
      .map(match => {
        // Try to extract readable text from BT/ET blocks
        const textParts = match.match(/\[(.*?)\]/g) || [];
        return textParts
          .map(part => part.replace(/[\[\]\(\)\\]/g, ''))
          .join(' ');
      })
      .join('\n');
      
    if (extractedText.length > 50) {
      return extractedText;
    }
    
    // Last resort - just extract any readable sequences
    const readableChunks = content.match(/[A-Za-z\s.,;:]{5,}/g) || [];
    return readableChunks.join(' ');
  }
  
  return content; // Return original if not PDF data
}

/**
 * Extract plain text from HTML content
 */
export function extractPlainTextFromHTML(htmlContent: string): string {
  if (!htmlContent) return '';
  
  try {
    // Create a DOMParser to parse the HTML content
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    
    // Extract the text content
    return doc.body.textContent || '';
  } catch (error) {
    console.error('Error extracting text from HTML:', error);
    
    // Fallback: simple regex-based HTML tag removal
    return htmlContent
      .replace(/<[^>]+>/g, ' ') // Replace HTML tags with spaces
      .replace(/\s+/g, ' ')     // Replace multiple spaces with a single space
      .trim();
  }
}

/**
 * Check if a document exists in the database
 */
export async function checkDocumentExists(supabase: any, documentId: string): Promise<boolean> {
  if (!documentId) return false;
  
  try {
    const { data, error } = await supabase
      .from('knowledge_bank_documents')
      .select('id')
      .eq('id', documentId)
      .maybeSingle();
      
    if (error) {
      console.error('Error checking if document exists:', error);
      return false;
    }
    
    return !!data;
  } catch (err) {
    console.error('Exception checking if document exists:', err);
    return false;
  }
}
