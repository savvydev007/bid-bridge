
/**
 * Extract requirements list from document content
 */
export const extractRequirements = (content: string): string[] => {
  const requirementsSection = content.match(/(?:REQUIREMENTS|Requirements|requirements):([\s\S]*?)(?:\n\n|\n#|\n\[|$)/i);
  let requirements: string[] = [];
  
  if (requirementsSection) {
    requirements = requirementsSection[1]
      .split(/\n-|\n•|\n\*|\n\d+\./)
      .filter(item => item.trim().length > 0)
      .map(item => item.trim());
  }
  
  return requirements;
};

/**
 * Extract key points from document content
 */
export const extractKeyPoints = (content: string): string[] => {
  const keyPointsSection = content.match(/(?:KEY POINTS|Key Points|key points|HIGHLIGHTS|Highlights):([\s\S]*?)(?:\n\n|\n#|\n\[|$)/i);
  let keyPoints: string[] = [];
  
  if (keyPointsSection) {
    keyPoints = keyPointsSection[1]
      .split(/\n-|\n•|\n\*|\n\d+\./)
      .filter(item => item.trim().length > 0)
      .map(item => item.trim());
  }
  
  return keyPoints;
};
