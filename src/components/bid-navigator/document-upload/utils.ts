
import { ExtractedData } from './types';
import { safeAccess } from '../goal-action-plan/utils/safeAccess';
import { generateDocumentMetadata } from '../file-upload/document-processor';

/**
 * Extract key findings from the analyzed data
 */
export function getKeyFindings(data: ExtractedData): string[] {
  // Try multiple possible paths for key findings
  const keyFindings = 
    safeAccess<string[]>(data, 'keyFindings', []) || 
    safeAccess<string[]>(data, 'insights.keyFindings', []);
  
  if (keyFindings && keyFindings.length > 0) {
    return keyFindings;
  }
  
  // Generate default key findings if none are found
  return [
    'Review all submission requirements carefully',
    'Note all important deadlines in your calendar',
    'Check for any specific formatting requirements',
    'Identify evaluation criteria and address each point',
    'Prepare all required attachments and forms'
  ];
}

/**
 * Extract next steps from the analyzed data
 */
export function getNextSteps(data: ExtractedData): string[] {
  // Try multiple possible paths for next steps
  const nextSteps = 
    safeAccess<string[]>(data, 'nextSteps', []) || 
    safeAccess<string[]>(data, 'insights.nextSteps', []);
  
  if (nextSteps && nextSteps.length > 0) {
    return nextSteps;
  }
  
  // Generate default next steps if none are found
  return [
    'Create a response schedule with internal deadlines',
    'Assign team members to specific sections',
    'Schedule a bid/no-bid decision meeting',
    'Gather required certifications and documentation',
    'Prepare a compliance matrix for requirements',
    'Review evaluation criteria and scoring methodology'
  ];
}

/**
 * Generate or extract an insight summary from the data
 */
export function getInsightSummary(data: ExtractedData): string {
  // Try different paths where the summary might be located
  const summary = 
    safeAccess<string>(data, 'insightSummary', '') || 
    safeAccess<string>(data, 'insights.summary', '') || 
    safeAccess<string>(data, 'executiveSummary', '');
  
  if (summary) {
    return summary;
  }
  
  // Generate a basic fallback summary if none is found
  const title = safeAccess<string>(data, 'basicInfo.title', '') || 
                safeAccess<string>(data, 'basicInformation.title', '') || 
                'This solicitation';
                
  const agency = safeAccess<string>(data, 'basicInfo.agency', '') || 
                 safeAccess<string>(data, 'basicInformation.agency', '') || 
                 'The issuing agency';
                 
  const deadline = safeAccess<string>(data, 'basicInfo.deadline', '') || 
                  safeAccess<string>(data, 'basicInformation.dueDate', '') || 
                  safeAccess<string>(data, 'importantDates.submissionDeadline', '') || 
                  'the specified deadline';
  
  return `${title} has been issued by ${agency} with responses due by ${deadline}. Review all sections carefully to ensure full compliance with requirements and submission guidelines. Pay close attention to evaluation criteria, required forms, and any unique provisions that may impact your response strategy.`;
}

// Instead of re-exporting from different files, let's create specific exports
// for the document-related utilities that might be needed from this file
export { 
  validateFileSize, 
  validateFileType, 
  validateFile, 
  MAX_FILE_SIZE, 
  ALLOWED_FILE_TYPES 
} from '../file-upload/file-validation';

export { 
  getDocumentType, 
  getDocumentLabel, 
  DOCUMENT_TYPE_OPTIONS, 
  COMMON_KEYWORDS 
} from '../file-upload/document-types';

// Custom document processing functions that would usually be imported
export const processDocumentStructure = (content: string) => {
  // Basic implementation that extracts document sections
  const sections = [];
  
  if (!content) {
    return sections;
  }
  
  // Look for section headers (all caps, numbered sections, etc.)
  const lines = content.split('\n');
  let currentSection = null;
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    // Look for section headers (all caps, numbered sections, etc.)
    if (/^[IVX]+\.\s+[A-Z]/.test(trimmedLine) || // Roman numerals
        /^\d+(?:\.\d+)?\s+[A-Z]/.test(trimmedLine) || // Numbered sections
        /^[A-Z][A-Z\s\-]+[A-Z]$/.test(trimmedLine)) { // ALL CAPS lines
      
      if (currentSection) {
        sections.push(currentSection);
      }
      
      currentSection = {
        title: trimmedLine,
        content: ''
      };
    } else if (currentSection) {
      currentSection.content += line + '\n';
    }
  }
  
  if (currentSection) {
    sections.push(currentSection);
  }
  
  return sections;
};

export const extractKeyPhrases = (content: string) => {
  // Basic implementation to extract key phrases
  return {
    deadlines: [],
    requirements: [],
    contacts: []
  };
};
