
/**
 * Extract required forms information from document content
 */
export const extractRequiredForms = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect forms sections in the document
  const formsPatterns = [
    /required forms/i,
    /forms to be submitted/i,
    /submission forms/i,
    /attachments required/i,
    /forms and certifications/i
  ];
  
  // Try to find forms sections
  for (const pattern of formsPatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Required Form',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
