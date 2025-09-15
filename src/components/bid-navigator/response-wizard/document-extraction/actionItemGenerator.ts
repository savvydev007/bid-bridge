
/**
 * Utilities for generating action items based on document data
 */

/**
 * Generate action items based on requirements and timeline
 */
export const generateActionItems = (
  requirements: Array<{id: number; title: string; description: string; deadline: string}>,
  timeline: Array<{id: number; event: string; date: string}>,
  requiredForms: Array<{formType: string; location: string; details: string}> = []
): Array<{id: number; title: string; status: string}> => {
  const actionItems: Array<{id: number; title: string; status: string}> = [];
  let id = 1;
  
  // Add initial action items
  actionItems.push({
    id: id++,
    title: "Review RFP thoroughly",
    status: "completed"
  });
  
  actionItems.push({
    id: id++,
    title: "Assess bid/no-bid decision factors",
    status: "completed"
  });
  
  actionItems.push({
    id: id++,
    title: "Assign team members to proposal sections",
    status: "completed"
  });
  
  // Add pre-submission meeting items if in timeline
  const preBidMeeting = timeline.find(t => 
    t.event.toLowerCase().includes('pre-bid') || 
    t.event.toLowerCase().includes('pre-proposal')
  );
  
  if (preBidMeeting) {
    actionItems.push({
      id: id++,
      title: `Attend ${preBidMeeting.event} on ${preBidMeeting.date}`,
      status: "in-progress"
    });
  }
  
  // Add question submission deadline if in timeline
  const questionDeadline = timeline.find(t => 
    t.event.toLowerCase().includes('question') || 
    t.event.toLowerCase().includes('inquir')
  );
  
  if (questionDeadline) {
    actionItems.push({
      id: id++,
      title: `Submit questions by ${questionDeadline.date}`,
      status: "in-progress"
    });
  }
  
  // Add items based on requirements
  requirements.forEach(req => {
    actionItems.push({
      id: id++,
      title: `Prepare ${req.title}`,
      status: "in-progress"
    });
  });
  
  // Add items based on required forms
  requiredForms.forEach(form => {
    actionItems.push({
      id: id++,
      title: `Complete ${form.formType}`,
      status: "not-started"
    });
  });
  
  // Add review and submission items
  actionItems.push({
    id: id++,
    title: "Internal review of draft proposal",
    status: "not-started"
  });
  
  actionItems.push({
    id: id++,
    title: "Final proposal assembly",
    status: "not-started"
  });
  
  actionItems.push({
    id: id++,
    title: "Submit proposal",
    status: "not-started"
  });
  
  return actionItems;
};
