
/**
 * Extract evaluation criteria from document content
 */
export const extractEvaluationCriteria = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect evaluation criteria sections in the document
  const evaluationPatterns = [
    /evaluation criteria/i,
    /selection criteria/i,
    /scoring criteria/i,
    /award criteria/i,
    /proposal evaluation/i
  ];
  
  // Try to find evaluation criteria sections
  for (const pattern of evaluationPatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Evaluation Criteria',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
