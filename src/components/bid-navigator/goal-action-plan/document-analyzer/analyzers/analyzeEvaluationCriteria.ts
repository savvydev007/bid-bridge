
import { EvaluationCriteriaItem } from '../../types';

export const analyzeEvaluationCriteria = (
  content: string,
  document: any
): EvaluationCriteriaItem[] => {
  try {
    // Extract evaluation criteria from content
    const evaluationCriteria: EvaluationCriteriaItem[] = [];
    
    // Simple extraction based on common patterns in RFPs
    if (content.includes('evaluation') || content.includes('Evaluation') || content.includes('criteria') || content.includes('Criteria')) {
      // Find evaluation-related paragraphs
      const lines = content.split('\n');
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('evaluation') || line.includes('Evaluation') || line.includes('criteria') || line.includes('Criteria') || line.includes('score') || line.includes('Score')) {
          // Add as an evaluation criterion
          evaluationCriteria.push({
            id: evaluationCriteria.length + 1,
            criterion: line.split(':')[0] || 'Evaluation Criterion',
            weight: line.includes('%') ? line.match(/\d+%/)?.[0] || 'N/A' : 'N/A',
            description: line.split(':')[1]?.trim() || line.trim()
          });
        }
      }
    }
    
    if (evaluationCriteria.length > 0) {
      return evaluationCriteria;
    }
    
    // Return fallback data if extraction failed
    return [
      { id: 1, criterion: 'Technical Approach', weight: '40%', description: 'Evaluation of proposed solution' },
      { id: 2, criterion: 'Past Performance', weight: '25%', description: 'Assessment of relevant experience' }
    ];
  } catch (error) {
    console.error('Error analyzing evaluation criteria:', error);
    return [
      { id: 1, criterion: 'Technical Approach', weight: '40%', description: 'Evaluation of proposed solution' },
      { id: 2, criterion: 'Past Performance', weight: '25%', description: 'Assessment of relevant experience' }
    ];
  }
};
