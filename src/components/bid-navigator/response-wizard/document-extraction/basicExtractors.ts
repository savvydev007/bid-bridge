
/**
 * Extract basic information from document content
 */

/**
 * Extract document title
 */
export const extractTitle = (content: string): string | null => {
  if (!content) return null;
  
  // Common title patterns
  const titlePatterns = [
    /title\s*(?::|of|for|is)\s*([^.\n]+)/i,
    /subject\s*(?::|of|for|is)\s*([^.\n]+)/i,
    /re\s*(?::|of|for|is)\s*([^.\n]+)/i,
    /request for\s+(?:proposals?|quotations?|bids?|information)\s+(?:for|to)\s+([^.\n]+)/i
  ];
  
  // Try to find document title
  for (const pattern of titlePatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  // If no specific title patterns match, try to extract from the beginning of the document
  const firstLines = content.split('\n').slice(0, 5).join(' ');
  const firstLineMatch = firstLines.match(/(?:request for\s+(?:proposals?|quotations?|bids?|information)|RFP|RFQ|RFI|IFB)\s+(?:for|to)?\s*([^.\n]+)/i);
  
  if (firstLineMatch && firstLineMatch[1]) {
    return firstLineMatch[1].trim();
  }
  
  return null;
};

/**
 * Extract agency/organization name
 */
export const extractAgency = (content: string): string | null => {
  if (!content) return null;
  
  // Common agency patterns
  const agencyPatterns = [
    /(?:issued by|issuing agency|issuing office|contracting agency|agency)\s*(?::|is)?\s*([^.\n]+)/i,
    /(?:prepared for|submitted to|buyer)\s*(?::|is)?\s*([^.\n]+)/i
  ];
  
  // Try to find agency
  for (const pattern of agencyPatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  return null;
};

/**
 * Extract RFP number
 */
export const extractRfpNumber = (content: string): string | null => {
  if (!content) return null;
  
  // Common RFP number patterns
  const rfpNumberPatterns = [
    /(?:rfp|rfi|rfq|ifb|solicitation|bid|contract)(?:\s+number|\s+no\.?|\s+id|\s+reference|\s+#)?\s*(?::|is|=)?\s*([a-z0-9][\w\-\.\/]+)/i,
    /(?:number|no\.?|#)\s*(?::|is|=)?\s*([a-z0-9][\w\-\.\/]+)/i
  ];
  
  // Try to find RFP number
  for (const pattern of rfpNumberPatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  return null;
};

/**
 * Extract deadline information
 */
export const extractDeadline = (content: string): string | null => {
  if (!content) return null;
  
  // Common deadline patterns
  const deadlinePatterns = [
    /(?:due date|deadline|closing date|submission deadline|proposals? (?:is|are) due|responses? (?:is|are) due|bids? (?:is|are) due)\s*(?::|is|by|on)?\s*([^.\n]+?\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}|[^.\n]*?\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[^.\n]*?\d{2,4})/i,
    /proposals? must be received (?:by|no later than|before)?\s*([^.\n]+?\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}|[^.\n]*?\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[^.\n]*?\d{2,4})/i
  ];
  
  // Try to find deadline
  for (const pattern of deadlinePatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  return null;
};

/**
 * Extract contract duration
 */
export const extractDuration = (content: string): string | null => {
  if (!content) return null;
  
  // Common duration patterns
  const durationPatterns = [
    /(?:period of performance|contract (?:period|duration|term)|performance period)\s*(?::|is|will be|shall be)?\s*([^.\n]*?(?:\d+\s+(?:month|day|year|week)s?|one\s+(?:month|day|year|week)|two\s+(?:month|day|year|week)s?|three\s+(?:month|day|year|week)s?|four\s+(?:month|day|year|week)s?|five\s+(?:month|day|year|week)s?|six\s+(?:month|day|year|week)s?|seven\s+(?:month|day|year|week)s?|eight\s+(?:month|day|year|week)s?|nine\s+(?:month|day|year|week)s?|ten\s+(?:month|day|year|week)s?|eleven\s+(?:month|day|year|week)s?|twelve\s+(?:month|day|year|week)s?))/i
  ];
  
  // Try to find duration
  for (const pattern of durationPatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  return null;
};
