
/**
 * Extract bid eligibility requirements from document content
 */
export const extractBidEligibility = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect eligibility sections in the document
  const eligibilityPatterns = [
    /eligibility criteria/i,
    /qualified bidders/i,
    /minimum requirements/i,
    /contractor requirements/i,
    /vendor qualifications/i,
    /bidder qualifications/i
  ];
  
  // Try to find eligibility sections
  for (const pattern of eligibilityPatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Eligibility Requirement',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
