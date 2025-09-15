
/**
 * Extract clarification process information from document content
 */
export const extractClarificationProcess = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect clarification sections in the document
  const clarificationPatterns = [
    /clarification process/i,
    /questions from bidders/i,
    /vendor questions/i,
    /clarifications and questions/i,
    /request for clarification/i
  ];
  
  // Try to find clarification sections
  for (const pattern of clarificationPatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Clarification Process',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
