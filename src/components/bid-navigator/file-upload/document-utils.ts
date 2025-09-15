
// Plain text extraction utility for HTML content
export const extractPlainTextFromHTML = (content: string): string => {
  if (!content) return '';
  
  try {
    // Create a temporary DOM element
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    
    // Remove scripts and styles
    const scripts = tempDiv.querySelectorAll('script, style');
    for (let i = 0; i < scripts.length; i++) {
      scripts[i].remove();
    }
    
    // Get text content
    let text = tempDiv.textContent || tempDiv.innerText || '';
    
    // Clean up whitespace
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
  } catch (error) {
    // Simple HTML tag stripper fallback if DOM manipulation fails
    return content.replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
};

// Re-export from the other utility files in this directory
export * from './document-types';
export * from './file-validation';
export * from './document-processor';
