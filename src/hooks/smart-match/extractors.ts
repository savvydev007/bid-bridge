
/**
 * Extracts key information from document text
 * @param text Document text
 * @returns Key information extracted from the document
 */
export const extractKeyInformation = (text: string): Record<string, string> => {
  if (!text) return {};
  
  const info: Record<string, string> = {};
  
  // Extract potential agency name
  const agencyMatch = text.match(/(DOD|NASA|GSA|DHS|DOE|DOL|EPA|FCC|FDA|FEMA|HHS|HUD|NIH|SBA|USDA|VA)/i);
  if (agencyMatch) {
    info.agency = agencyMatch[0].toUpperCase();
  }
  
  // Extract potential solicitation number
  const solicitationMatch = text.match(/[A-Z]+-\d+|RFP-\d+|SOL-\d+|RFQ-\d+|\d{4}-\d+/i);
  if (solicitationMatch) {
    info.solicitationNumber = solicitationMatch[0];
  }
  
  // Extract potential deadline
  const deadlineMatch = text.match(/due\s+by\s+([A-Za-z]+\s+\d+,\s+\d{4})/i);
  if (deadlineMatch) {
    info.deadline = deadlineMatch[1];
  }
  
  return info;
};

/**
 * Extracts NAICS codes from document text
 * @param text Document text
 * @returns Array of extracted NAICS codes
 */
export const extractNaicsCodes = (text: string): string[] => {
  if (!text) return [];
  
  // Look for NAICS code patterns (6 digits)
  const naicsPattern = /NAICS\s+(?:code\s+)?(\d{6})/gi;
  const matches = [];
  let match;
  
  while ((match = naicsPattern.exec(text)) !== null) {
    matches.push(match[1]);
  }
  
  return [...new Set(matches)]; // Remove duplicates
};
