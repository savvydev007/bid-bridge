
import { RequirementItem } from '../../types';

export const analyzeRequirements = (
  content: string,
  document: any
): RequirementItem[] => {
  try {
    // Extract requirements from content
    const requirements: RequirementItem[] = [];
    
    // Simple extraction based on common patterns in RFPs
    if (content.includes('requirement') || content.includes('Requirement') || content.includes('requirement:') || content.includes('Requirement:') || content.includes('requires') || content.includes('Required')) {
      // Find requirement-related paragraphs
      const lines = content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('requirement') || line.includes('Requirement') || line.includes('requires') || line.includes('Required') || line.match(/must|shall|should|need to/i)) {
          // Add as a requirement
          requirements.push({
            id: requirements.length + 1,
            title: line.split(':')[0] || `Requirement ${requirements.length + 1}`,
            description: line.split(':')[1]?.trim() || line.trim(),
            category: 'General',
            requirement: line.trim(),
            priority: line.match(/critical|essential|important/i) ? 'high' : 'medium',
            type: 'technical'
          });
        }
      }
    }
    
    if (requirements.length > 0) {
      return requirements;
    }
    
    // Return fallback data if extraction failed
    return [
      { 
        id: 1, 
        title: 'Technical Solution',
        description: 'Provide a comprehensive technical solution addressing all requirements',
        requirement: 'Vendor must provide a comprehensive technical solution',
        priority: 'high',
        category: 'technical',
        type: 'solution'
      },
      { 
        id: 2, 
        title: 'Past Performance',
        description: 'Include at least 3 relevant past performances',
        requirement: 'Vendor must include at least 3 relevant past performances',
        priority: 'medium',
        category: 'qualifications',
        type: 'experience'
      },
      { 
        id: 3, 
        title: 'Project Timeline',
        description: 'Submit a detailed project timeline with milestones',
        requirement: 'Vendor must submit a detailed project timeline with milestones',
        priority: 'medium',
        category: 'management',
        type: 'planning'
      }
    ];
  } catch (error) {
    console.error('Error analyzing requirements:', error);
    return [
      { 
        id: 1, 
        title: 'Technical Solution',
        description: 'Provide a comprehensive technical solution addressing all requirements',
        requirement: 'Vendor must provide a comprehensive technical solution',
        priority: 'high',
        category: 'technical',
        type: 'solution'
      },
      { 
        id: 2, 
        title: 'Past Performance',
        description: 'Include at least 3 relevant past performances',
        requirement: 'Vendor must include at least 3 relevant past performances',
        priority: 'medium',
        category: 'qualifications',
        type: 'experience'
      },
      { 
        id: 3, 
        title: 'Project Timeline',
        description: 'Submit a detailed project timeline with milestones',
        requirement: 'Vendor must submit a detailed project timeline with milestones',
        priority: 'medium',
        category: 'management',
        type: 'planning'
      }
    ];
  }
};
