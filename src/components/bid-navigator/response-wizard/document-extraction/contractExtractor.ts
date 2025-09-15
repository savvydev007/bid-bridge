
/**
 * Extract contract type information from document content
 */
export const extractContractType = (content: string): string | null => {
  if (!content) return null;
  
  // Common contract type patterns
  const contractTypePatterns = [
    /contract type\s*(?::|is)\s*([^.\n]*)/i,
    /this is a\s+([^.\n]*?)\s+(?:contract|agreement)/i,
    /type of contract(?::|is)\s*([^.\n]*)/i,
    /(firm[ -]fixed[ -]price|time[ -]and[ -]materials|cost[ -]plus|indefinite[ -]delivery)/i
  ];
  
  // Try to find contract type
  for (const pattern of contractTypePatterns) {
    const match = content.match(pattern);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  
  // Check for specific contract type mentions
  if (/firm[ -]fixed[ -]price/i.test(content)) {
    return 'Firm Fixed Price';
  } else if (/time[ -]and[ -]materials/i.test(content)) {
    return 'Time and Materials';
  } else if (/cost[ -]plus/i.test(content)) {
    return 'Cost Plus';
  } else if (/indefinite[ -]delivery/i.test(content)) {
    return 'Indefinite Delivery';
  }
  
  return null;
};
