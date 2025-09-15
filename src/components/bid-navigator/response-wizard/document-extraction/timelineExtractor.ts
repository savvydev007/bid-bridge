
/**
 * Extract timeline information from document content
 */
export const extractTimeline = (content: string): any[] => {
  if (!content) return [];
  
  const results: any[] = [];
  
  // Detect timeline sections in the document
  const timelinePatterns = [
    /schedule of events/i,
    /key dates/i,
    /procurement schedule/i,
    /timeline/i,
    /important dates/i,
    /milestones/i
  ];
  
  // Try to find timeline sections
  for (const pattern of timelinePatterns) {
    const match = content.match(new RegExp(`(${pattern.source}[\\s\\S]*?)(\\n\\n|$)`, 'i'));
    if (match && match[1]) {
      results.push({
        category: 'Timeline',
        text: match[1].trim()
      });
    }
  }
  
  return results;
};
