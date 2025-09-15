
import { v4 as uuidv4 } from 'uuid';
import { COMMON_KEYWORDS } from './document-types';
import { DocumentKeyword } from './types';

// Extract potential keywords from document content
export const extractKeywordsFromContent = (content: string): string[] => {
  if (!content || content.length < 50) {
    return getDefaultKeywords();
  }

  const contentLower = content.toLowerCase();
  const potentialKeywords: string[] = [];
  
  // Check for specific bid-related terms
  const bidTerms = [
    'rfp', 'solicitation', 'proposal', 'bid', 'contract', 
    'federal', 'state', 'compliance', 'scope', 'requirement',
    'security', 'technical', 'pricing', 'cost', 'deadline',
    'submission', 'qualification', 'evaluation', 'criteria',
    'naics', 'psc', 'certification', 'small business', '8(a)',
    'veteran', 'woman', 'minority', 'disadvantaged'
  ];
  
  // Add any bid terms that appear in the content
  bidTerms.forEach(term => {
    if (contentLower.includes(term)) {
      potentialKeywords.push(term);
    }
  });
  
  // Look for NAICS codes
  const naicsMatch = content.match(/NAICS(?:\s+Code)?:?\s*(\d{6})/i);
  if (naicsMatch && naicsMatch[1]) {
    potentialKeywords.push(`naics-${naicsMatch[1]}`);
  }
  
  // Check contract amount if available
  const amountMatches = content.match(/(?:contract|award|obligation).{1,30}(?:\$|dollar|usd).{1,20}([0-9,]+)/i);
  if (amountMatches && amountMatches[1]) {
    potentialKeywords.push('contract-amount');
  }
  
  // Detect document type
  if (contentLower.includes('request for proposal') || contentLower.includes('rfp')) {
    potentialKeywords.push('rfp');
  } else if (contentLower.includes('request for quotation') || contentLower.includes('rfq')) {
    potentialKeywords.push('rfq');
  } else if (contentLower.includes('request for information') || contentLower.includes('rfi')) {
    potentialKeywords.push('rfi');
  }
  
  // If we don't have enough keywords, add some defaults
  if (potentialKeywords.length < 3) {
    return [...potentialKeywords, ...getDefaultKeywords()].slice(0, 5);
  }
  
  return potentialKeywords.slice(0, 5); // Limit to 5 keywords
};

// Generate keyword objects from strings
export const generateKeywordObjects = (keywords: string[]): DocumentKeyword[] => {
  return keywords.map(name => ({
    id: uuidv4(),
    name
  }));
};

// Get default keywords
const getDefaultKeywords = (): string[] => {
  const defaultKeywords = COMMON_KEYWORDS.map(k => k.name);
  // Randomly select a few keywords
  return defaultKeywords
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
};

// Find duplicate keywords (case-insensitive)
export const findDuplicateKeyword = (
  newKeyword: string,
  existingKeywords: DocumentKeyword[]
): DocumentKeyword | undefined => {
  if (!newKeyword) return undefined;
  
  return existingKeywords.find(
    kw => kw.name.toLowerCase() === newKeyword.toLowerCase()
  );
};
