
import { RequirementItem, TimelineItem, ActionItem } from '../../types';

export const generateActionItems = (
  requirements: RequirementItem[],
  timeline: TimelineItem[],
  existingActionItems: ActionItem[]
): ActionItem[] => {
  try {
    const actionItems: ActionItem[] = [];
    
    // Generate action items from requirements
    if (requirements && requirements.length > 0) {
      requirements.forEach((req, index) => {
        actionItems.push({
          id: index + 1,
          task: req.title || `Address requirement: ${req.requirement}`,
          dueDate: req.deadline || 'Before submission deadline',
          action: 'Complete requirement',
          title: req.title || `Requirement ${index + 1}`,
          description: req.description || req.requirement,
          priority: 'high' as 'high',
          status: 'not_started',
          assignedTo: 'Proposal Team',
          deadline: req.deadline
        });
      });
    }
    
    // Generate action items from timeline
    if (timeline && timeline.length > 0) {
      timeline.forEach((item, index) => {
        if (['deadline', 'due', 'submission', 'proposal'].some(keyword => 
          item.event.toLowerCase().includes(keyword))) {
          actionItems.push({
            id: requirements.length + index + 1,
            task: `Prepare for: ${item.event}`,
            dueDate: item.date,
            action: 'Meet deadline',
            title: item.event,
            description: item.description || `Complete tasks for ${item.event}`,
            priority: 'medium' as 'medium',
            status: 'not_started',
            assignedTo: 'Proposal Team',
            deadline: item.date
          });
        }
      });
    }
    
    // If we generated action items, return them
    if (actionItems.length > 0) {
      return actionItems;
    }
    
    // If no action items were generated, provide default ones
    const defaultActionItems: ActionItem[] = [
      {
        id: 1,
        task: 'Initial proposal review',
        dueDate: 'Within 3 days of RFP receipt',
        action: 'Review RFP',
        title: 'Initial Proposal Review',
        description: 'Complete initial review of all RFP requirements',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Proposal Team',
        deadline: 'Within 3 days'
      },
      {
        id: 2,
        task: 'Team assignment',
        dueDate: 'Within 5 days of RFP receipt',
        action: 'Assign team',
        title: 'Proposal Team Assignment',
        description: 'Assign team members to specific proposal sections',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Proposal Manager',
        deadline: 'Within 5 days'
      },
      {
        id: 3,
        task: 'Technical approach development',
        dueDate: '2 weeks before deadline',
        action: 'Develop approach',
        title: 'Technical Approach',
        description: 'Develop comprehensive technical approach',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Technical Team',
        deadline: '2 weeks before'
      },
      {
        id: 4,
        task: 'Pricing development',
        dueDate: '1 week before deadline',
        action: 'Develop pricing',
        title: 'Pricing Proposal',
        description: 'Develop detailed pricing proposal',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Pricing Team',
        deadline: '1 week before'
      },
      {
        id: 5,
        task: 'Final review and submission',
        dueDate: '1 day before deadline',
        action: 'Final review',
        title: 'Final Review',
        description: 'Complete final review and ensure timely submission',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Full Team',
        deadline: '1 day before'
      }
    ];
    
    return defaultActionItems;
  } catch (error) {
    console.error('Error generating action items:', error);
    return [
      {
        id: 1,
        task: 'Initial proposal review',
        dueDate: 'Within 3 days of RFP receipt',
        action: 'Review RFP',
        title: 'Initial Proposal Review',
        description: 'Complete initial review of all RFP requirements',
        priority: 'high',
        status: 'not_started',
        assignedTo: 'Proposal Team',
        deadline: 'Within 3 days'
      }
    ];
  }
};
