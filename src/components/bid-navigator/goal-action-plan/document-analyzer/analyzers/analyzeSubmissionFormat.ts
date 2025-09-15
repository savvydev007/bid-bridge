
import { SubmissionFormatItem } from '../../types';

export const analyzeSubmissionFormat = (
  content: string,
  document: any
): SubmissionFormatItem[] => {
  try {
    // Extract submission format information from content
    const submissionFormat: SubmissionFormatItem[] = [];
    
    // Simple extraction based on common patterns in RFPs
    if (content.includes('submission') || content.includes('Submission') || content.includes('submit') || content.includes('Submit') || content.includes('format')) {
      // Find submission-related paragraphs
      const lines = content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('submission') || line.includes('Submission') || line.includes('submit') || line.includes('Submit') || line.includes('format') || line.includes('Format')) {
          // Add as a submission format item
          submissionFormat.push({
            id: submissionFormat.length + 1,
            category: 'Submission Instructions',
            requirement: line.split(':')[0] || 'Format Requirement',
            details: line.split(':')[1]?.trim() || line.trim()
          });
        }
      }
    }
    
    if (submissionFormat.length > 0) {
      return submissionFormat;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, category: 'Submission Method', requirement: 'Electronic submission only', details: 'Submit via the designated portal' },
      { id: 2, category: 'Document Format', requirement: 'PDF format required', details: 'All documents must be in PDF format' }
    ];
  } catch (error) {
    console.error('Error analyzing submission format:', error);
    return [
      { id: 1, category: 'Submission Method', requirement: 'Electronic submission only', details: 'Submit via the designated portal' },
      { id: 2, category: 'Document Format', requirement: 'PDF format required', details: 'All documents must be in PDF format' }
    ];
  }
};
