
/**
 * Sanitizes HTML content for safe display
 * @param html HTML content to sanitize
 * @returns Sanitized HTML
 */
export const sanitizeHtml = (html: string): string => {
  if (!html) return '';
  
  // Basic sanitization - remove scripts, iframes, etc.
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/<link\b[^<]*(?:(?!>)<[^<]*)*>/gi, '')
    .replace(/javascript:/gi, '');
};

/**
 * Takes plain text and returns it with basic HTML formatting
 * @param text Plain text
 * @returns Text with basic HTML formatting
 */
export const formatTextAsHtml = (text: string): string => {
  if (!text) return '';
  
  return text
    .replace(/\n\n/g, '</p><p>') // Double line breaks become paragraph breaks
    .replace(/\n/g, '<br>') // Single line breaks become <br>
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // **bold**
    .replace(/\*(.*?)\*/g, '<em>$1</em>'); // *italic*
};
