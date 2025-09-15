
/**
 * Extract post-submission information from document content
 */
export const extractPostSubmissionInfo = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect post-submission sections in the document
  const postSubmissionPatterns = [
    /after submission/i,
    /post-submission/i,
    /evaluation process/i,
    /award process/i,
    /notification of award/i,
    /contract award/i
  ];
  
  // Try to find post-submission sections
  for (const pattern of postSubmissionPatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Post Submission',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
