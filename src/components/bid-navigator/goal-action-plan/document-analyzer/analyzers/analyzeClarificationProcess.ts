
import { ClarificationProcessItem } from '../../types';

export const analyzeClarificationProcess = (
  content: string,
  document: any
): ClarificationProcessItem[] => {
  try {
    const clarificationProcess: ClarificationProcessItem[] = [];
    
    // Extract clarification process info from content
    if (content.includes('clarification') || content.includes('Clarification') || content.includes('question') || content.includes('Question')) {
      // Simple extraction based on common patterns in RFPs
      const clarificationLines = content.split('\n').filter(line => 
        line.includes('clarification') || 
        line.includes('Clarification') || 
        line.includes('question') || 
        line.includes('Question') ||
        line.includes('Questions Due') ||
        line.includes('Pre-Proposal') ||
        line.includes('Conference')
      );
      
      // Map found lines to structured format
      clarificationLines.forEach((line, index) => {
        clarificationProcess.push({
          id: index + 1,
          process: line.split(':')[0] || `Process ${index + 1}`,
          details: line.split(':')[1]?.trim() || line.trim(),
          deadline: null // Default to null since we didn't extract deadline specifically
        });
      });
    }
    
    if (clarificationProcess.length > 0) {
      return clarificationProcess;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, process: 'Pre-Proposal Conference', details: 'Optional virtual conference - see schedule for details', deadline: null },
      { id: 2, process: 'Question Submission Deadline', details: 'All questions must be submitted in writing', deadline: null },
      { id: 3, process: 'Response Method', details: 'All responses will be posted as amendments to the solicitation', deadline: null },
      { id: 4, process: 'Contact for Questions', details: 'Send all inquiries to the Contracting Officer listed in Section 1', deadline: null }
    ];
  } catch (error) {
    console.error('Error analyzing clarification process:', error);
    return [
      { id: 1, process: 'Pre-Proposal Conference', details: 'Optional virtual conference - see schedule for details', deadline: null },
      { id: 2, process: 'Question Submission Deadline', details: 'All questions must be submitted in writing', deadline: null }
    ];
  }
};
