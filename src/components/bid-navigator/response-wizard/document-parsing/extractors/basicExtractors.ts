
/**
 * Extract title from document content
 */
export const extractTitle = (content: string): string | null => {
  const titleMatch = content.match(/(?:TITLE|Title|title):\s*([^\n]+)/);
  return titleMatch ? titleMatch[1].trim() : null;
};

/**
 * Extract issuing agency from document content
 */
export const extractAgency = (content: string): string | null => {
  const agencyMatch = content.match(/(?:AGENCY|Agency|agency|ISSUER|Issuer|issuer):\s*([^\n]+)/);
  return agencyMatch ? agencyMatch[1].trim() : null;
};
