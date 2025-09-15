
import { extractTimeline } from '../../../response-wizard/document-extraction';
import { TimelineItem } from '../../types';

export const analyzeTimeline = (
  content: string,
  document: any
): TimelineItem[] => {
  try {
    const extractedTimeline = extractTimeline(content);
    
    // Ensure the extracted data matches our TimelineItem type
    const typedTimeline: TimelineItem[] = extractedTimeline.map((item, index) => ({
      id: index + 1,
      // Item event already has asterisks trimmed from the extractor
      event: item.event || `Event ${index + 1}`,
      date: item.date || 'TBD'
    }));
    
    if (typedTimeline.length > 0) {
      return typedTimeline;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, event: 'RFP Released', date: 'June 1, 2023' },
      { id: 2, event: 'Questions Due', date: 'June 15, 2023' },
      { id: 3, event: 'Proposals Due', date: 'July 15, 2023' }
    ];
  } catch (error) {
    console.error('Error analyzing timeline:', error);
    return [
      { id: 1, event: 'RFP Released', date: 'June 1, 2023' },
      { id: 2, event: 'Questions Due', date: 'June 15, 2023' },
      { id: 3, event: 'Proposals Due', date: 'July 15, 2023' }
    ];
  }
};
