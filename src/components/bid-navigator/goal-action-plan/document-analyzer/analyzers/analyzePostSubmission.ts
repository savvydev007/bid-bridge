
import { extractPostSubmissionInfo } from '../../../response-wizard/document-extraction';
import { PostSubmissionItem } from '../../types';

export const analyzePostSubmission = (
  content: string,
  document: any
): PostSubmissionItem[] => {
  try {
    const extractedPostSubmission = extractPostSubmissionInfo(content);
    
    // Ensure the extracted data matches our PostSubmissionItem type
    const typedPostSubmission: PostSubmissionItem[] = extractedPostSubmission.map((item, index) => ({
      id: index + 1,
      stage: item.phase || `Stage ${index + 1}`,
      description: item.details || 'No description provided',
      timeline: 'As specified in RFP',
      phase: item.phase // Keep for backward compatibility
    }));
    
    if (typedPostSubmission.length > 0) {
      return typedPostSubmission;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, stage: 'Award Notification', description: 'Official notice of contract award', timeline: '45 days after submission' },
      { id: 2, stage: 'Debriefings', description: 'Opportunity to receive feedback', timeline: 'Upon request after award' }
    ];
  } catch (error) {
    console.error('Error analyzing post submission:', error);
    return [
      { id: 1, stage: 'Award Notification', description: 'Official notice of contract award', timeline: '45 days after submission' },
      { id: 2, stage: 'Debriefings', description: 'Opportunity to receive feedback', timeline: 'Upon request after award' }
    ];
  }
};
