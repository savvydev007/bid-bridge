
import { ProjectInfo, TimelineItem, RequirementItem } from '../../types';

/**
 * Generate a comprehensive insight summary based on extracted data
 */
export function generateInsightSummary(
  projectInfo: ProjectInfo, 
  timeline: TimelineItem[], 
  requirements: RequirementItem[]
): string {
  const title = projectInfo.title || 'this solicitation';
  const agency = projectInfo.agency || 'the issuing agency';
  const deadline = projectInfo.deadline || (timeline.length > 0 ? 
    timeline.find(t => t.event.toLowerCase().includes('due') || t.event.toLowerCase().includes('deadline'))?.date : 
    'the specified deadline');
  
  let daysUntilDeadline = '';
  if (deadline && deadline !== 'Unknown Deadline' && deadline !== 'the specified deadline') {
    try {
      const deadlineDate = new Date(deadline);
      if (!isNaN(deadlineDate.getTime())) {
        const today = new Date();
        const diffTime = deadlineDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        daysUntilDeadline = diffDays > 0 ? 
          ` with approximately ${diffDays} days remaining until the submission deadline` : 
          ` with the submission deadline already passed`;
      }
    } catch (e) {
      console.error('Error calculating days until deadline:', e);
    }
  }
  
  const requirementCount = requirements.length;
  const requirementText = requirementCount > 0 ? 
    `We've identified ${requirementCount} key requirements that need to be addressed in your response.` : 
    `You'll need to carefully review the requirements section to ensure complete compliance.`;
  
  return `This Goal Action Plan provides a comprehensive overview of ${title} issued by ${agency}${daysUntilDeadline}. ${requirementText} The document has been analyzed to extract actionable insights, critical deadlines, and submission requirements to help you develop a winning response strategy. Review the detailed sections below and follow the recommended next steps to keep your proposal on track.`;
}
