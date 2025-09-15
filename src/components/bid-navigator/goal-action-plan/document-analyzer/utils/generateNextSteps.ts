
import { TimelineItem, RequirementItem, RequiredFormItem } from '../../types';

/**
 * Generate recommended next steps based on the analyzed data
 */
export function generateNextSteps(
  timeline: TimelineItem[],
  requirements: RequirementItem[],
  requiredForms: RequiredFormItem[],
  additionalSteps: string[] = []
): string[] {
  const steps: string[] = [];
  
  // Add timeline-based steps
  if (timeline && timeline.length > 0) {
    const upcomingEvents = timeline
      .filter(t => {
        try {
          const eventDate = new Date(t.date);
          const now = new Date();
          return eventDate > now;
        } catch (e) {
          return false;
        }
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    if (upcomingEvents.length > 0) {
      const nextEvent = upcomingEvents[0];
      steps.push(`Prepare for the next event: ${nextEvent.event} on ${nextEvent.date}`);
    }
  }
  
  // Add requirement-based steps
  if (requirements && requirements.length > 0) {
    steps.push(`Create a compliance matrix for all ${requirements.length} identified requirements`);
    
    const complexReqs = requirements.filter(r => 
      r.description && r.description.length > 100
    );
    
    if (complexReqs.length > 0) {
      steps.push(`Assign owners to address the ${complexReqs.length} complex requirements`);
    }
  }
  
  // Add form-based steps
  if (requiredForms && requiredForms.length > 0) {
    steps.push(`Gather all ${requiredForms.length} required forms and supporting documentation`);
  }
  
  // Add any additional steps that were passed in
  if (additionalSteps && additionalSteps.length > 0) {
    additionalSteps.forEach(step => {
      // Only add the step if it's not already in the list
      if (!steps.includes(step)) {
        steps.push(step);
      }
    });
  }
  
  // Add generic steps if we don't have enough specific ones
  if (steps.length < 4) {
    const genericSteps = [
      "Create a response outline that aligns with the RFP structure",
      "Establish a timeline with internal deadlines for draft completion",
      "Assign section owners for each major response component",
      "Schedule regular status meetings for the proposal team",
      "Identify any potential partners or subcontractors needed",
      "Begin gathering past performance references"
    ];
    
    for (const step of genericSteps) {
      if (!steps.includes(step) && steps.length < 6) {
        steps.push(step);
      }
    }
  }
  
  return steps;
}
