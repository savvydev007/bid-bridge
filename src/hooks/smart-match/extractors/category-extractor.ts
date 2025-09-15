
/**
 * Utility for extracting and matching categories from document content
 * This helps with the SMARTMatch functionality to identify relevant sections
 */

/**
 * Extracts specific categories from document content based on known terms
 * 
 * @param content The document content to analyze
 * @returns Object containing matched categories
 */
export const extractCategories = (content: string): Record<string, string[]> => {
  if (!content || content.length < 50) {
    return {};
  }

  const normalizedContent = content.toLowerCase();
  const categories: Record<string, string[]> = {};

  // Basic solicitation information terms
  const basicInfoTerms = [
    'issued by', 'mail to', 'set aside', 'receiving office', 
    'due date', 'comprehensive overview', 'contracted work needed',
    'vendor questions', 'pre-bid details', 'submit bid', 'contact person',
    'notices for bidder', 'question deadline', 'award timeline'
  ];

  // Location & service area terms
  const locationTerms = [
    'delivery location', 'service address', 'service location details',
    'remote vs. in-person', 'on-site requirements', 'geographic region'
  ];

  // Eligibility & qualification terms
  const eligibilityTerms = [
    'experience requirements', 'past performance', 'financial capability',
    'certification requirements', 'licensing requirements', 'special tools',
    'equipment required', 'eligibility requirements', 'insurance requirements',
    'bonding requirements', 'certifications required'
  ];

  // Financial & pricing terms
  const financialTerms = [
    'contract budget', 'payment schedule', 'payment terms',
    'invoice submission', 'reimbursable expenses', 'reimbursable materials',
    'pricing range', 'allowable costs', 'unallowable costs', 'upfront purchase'
  ];

  // Evaluation & award criteria
  const evaluationTerms = [
    'key factors for awarding', 'lpta', 'best value selection',
    'debriefing process', 'how to protest', 'protest deadlines',
    'protest expectations', 'evaluation criteria'
  ];

  // Scope, performance & deliverables
  const scopeTerms = [
    'scope of work', 'key objectives', 'deliverables',
    'performance standards', 'key performance indicators', 'kpi',
    'service levels', 'non-compliance penalties', 'maintenance obligations',
    'support obligations', 'proposal types', 'capability statement'
  ];

  // Match categories in content
  categories.basicInfo = matchTermsInContent(normalizedContent, basicInfoTerms);
  categories.location = matchTermsInContent(normalizedContent, locationTerms);
  categories.eligibility = matchTermsInContent(normalizedContent, eligibilityTerms);
  categories.financial = matchTermsInContent(normalizedContent, financialTerms);
  categories.evaluation = matchTermsInContent(normalizedContent, evaluationTerms);
  categories.scope = matchTermsInContent(normalizedContent, scopeTerms);

  // Clean up categories with no matches
  Object.keys(categories).forEach(key => {
    if (categories[key].length === 0) {
      delete categories[key];
    }
  });

  return categories;
};

/**
 * Helper function to find matching terms in content
 */
const matchTermsInContent = (normalizedContent: string, terms: string[]): string[] => {
  return terms.filter(term => normalizedContent.includes(term.toLowerCase()));
};

/**
 * Summarizes category matches to provide an overview
 * 
 * @param categories The extracted categories
 * @returns Summary overview of matches
 */
export const summarizeCategoryMatches = (
  categories: Record<string, string[]>
): { category: string; matchCount: number; matches: string[] }[] => {
  return Object.entries(categories)
    .map(([category, matches]) => ({
      category,
      matchCount: matches.length,
      matches
    }))
    .sort((a, b) => b.matchCount - a.matchCount);
};
