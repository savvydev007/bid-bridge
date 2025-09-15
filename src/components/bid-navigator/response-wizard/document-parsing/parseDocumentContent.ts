
/**
 * Parse document content based on file type 
 * This is a simplified version for the Response Wizard that works with content directly
 * rather than requiring file upload
 */
export const parseDocumentContent = (content: string): DocumentData => {
  try {
    // Basic extraction of document data from content
    const title = extractTitle(content);
    const agency = extractAgency(content);
    const requirements = extractRequirements(content);
    const deadline = extractDeadline(content);
    const scope = extractScope(content);
    const evaluationCriteria = extractEvaluationCriteria(content);
    
    return {
      title,
      agency,
      requirements,
      deadline,
      scope,
      evaluationCriteria
    };
  } catch (error) {
    console.error('Error parsing document content:', error);
    return {}; // Return empty data on error
  }
};

// Basic content extraction functions
const extractTitle = (content: string): string => {
  // Look for common title patterns
  const titleMatch = content.match(/title:\s*([^\n]+)/i) || 
                    content.match(/subject:\s*([^\n]+)/i) ||
                    content.match(/solicitation\s+(?:for|to)?\s*:?\s*([^\n]+)/i);
  return titleMatch ? titleMatch[1].trim() : 'Untitled Document';
};

const extractAgency = (content: string): string => {
  const agencyMatch = content.match(/agency:\s*([^\n]+)/i) ||
                     content.match(/department:\s*([^\n]+)/i) ||
                     content.match(/issued by:\s*([^\n]+)/i);
  return agencyMatch ? agencyMatch[1].trim() : '';
};

const extractRequirements = (content: string): string[] => {
  const reqSection = content.match(/requirements?:(.+?)(?:section|part|evaluation)/is);
  if (!reqSection) return [];
  
  // Split by bullet points, numbers, or line breaks
  const reqText = reqSection[1];
  const reqItems = reqText.split(/(?:\r?\n|•|\d+\.)\s*/).filter(item => 
    item.trim().length > 10 // Only keep non-empty items
  );
  
  return reqItems.map(item => item.trim()).slice(0, 5); // Return max 5 requirements
};

const extractDeadline = (content: string): string => {
  const deadlineMatch = content.match(/due\s+date:\s*([^\n]+)/i) ||
                       content.match(/deadline:\s*([^\n]+)/i) ||
                       content.match(/submission\s+(?:date|deadline):\s*([^\n]+)/i);
  return deadlineMatch ? deadlineMatch[1].trim() : '';
};

const extractScope = (content: string): string => {
  const scopeMatch = content.match(/scope\s+of\s+work:(.+?)(?:section|part|requirements|evaluation)/is);
  return scopeMatch ? scopeMatch[1].trim().substring(0, 300) : '';
};

const extractEvaluationCriteria = (content: string): string[] => {
  const evalSection = content.match(/evaluation\s+criteria:(.+?)(?:section|part|submission|deadline)/is);
  if (!evalSection) return [];
  
  const evalText = evalSection[1];
  const evalItems = evalText.split(/(?:\r?\n|•|\d+\.)\s*/).filter(item => 
    item.trim().length > 10
  );
  
  return evalItems.map(item => item.trim()).slice(0, 5); // Return max 5 criteria
};

// Export the DocumentData type
import { DocumentData } from '../types';
export type { DocumentData };
