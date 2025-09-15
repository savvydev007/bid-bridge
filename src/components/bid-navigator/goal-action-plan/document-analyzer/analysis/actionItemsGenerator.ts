
/**
 * Generate action items based on the analyzed document
 */
export const generateActionItems = (rfpData: any) => {
  const actionItems = [];
  
  // Add standard action items based on submission deadline
  const submissionDeadline = rfpData["Timeline & Key Dates"]["Proposal Submission Deadline"];
  if (submissionDeadline) {
    actionItems.push({
      id: '1',
      task: 'Review Submission Deadline',
      description: `Ensure proposal is submitted before ${submissionDeadline}`,
      priority: 'high',
      status: 'not_started',
      dueDate: submissionDeadline,
      assignedTo: '',
      notes: 'Important to meet all deadlines'
    });
  } else {
    actionItems.push({
      id: '1',
      task: 'Identify Submission Deadline',
      description: 'Find and document the proposal submission deadline',
      priority: 'high',
      status: 'not_started',
      dueDate: null,
      assignedTo: '',
      notes: 'Critical first step'
    });
  }
  
  // Add action item for required forms if mentioned
  const requiredForms = rfpData["Other Information"]["Required Business Forms"] || 
                       rfpData["Other Information"]["Exhibits, Supplements, or Forms to Complete"];
  
  if (requiredForms && requiredForms.length > 10) {
    actionItems.push({
      id: '2',
      task: 'Complete Required Forms',
      description: 'Fill out all required business forms and attachments',
      priority: 'high',
      status: 'not_started',
      dueDate: null,
      assignedTo: '',
      notes: 'Forms identified: ' + requiredForms.substring(0, 100) + '...'
    });
  }
  
  // Add action item for reviewing evaluation criteria
  const evaluationCriteria = rfpData["Evaluation & Award Criteria"]["Key Factors for Awarding"];
  if (evaluationCriteria) {
    actionItems.push({
      id: '3',
      task: 'Review Evaluation Criteria',
      description: 'Analyze how proposals will be scored',
      priority: 'high',
      status: 'not_started',
      dueDate: null,
      assignedTo: '',
      notes: 'Focus on highest weighted criteria'
    });
  }
  
  // Add action item for pre-bid meeting if required
  const preBidRequired = rfpData["Pre-Bid Activities"]["Pre-Bid Meeting Required"];
  const preBidDetails = rfpData["Pre-Bid Activities"]["Meeting Date & Location"];
  
  if (preBidRequired === 'Yes' && preBidDetails) {
    actionItems.push({
      id: '4',
      task: 'Attend Pre-Bid Meeting',
      description: `Mandatory pre-bid meeting: ${preBidDetails}`,
      priority: 'high',
      status: 'not_started',
      dueDate: null, // Would extract date from preBidDetails in a more advanced implementation
      assignedTo: '',
      notes: 'Required for bid eligibility'
    });
  }
  
  // Add action item for questions if there's a question deadline
  const questionDeadline = rfpData["Timeline & Key Dates"]["Vendor Question Deadline"];
  if (questionDeadline) {
    actionItems.push({
      id: '5',
      task: 'Submit Questions by Deadline',
      description: `Prepare and submit questions by ${questionDeadline}`,
      priority: 'medium',
      status: 'not_started',
      dueDate: questionDeadline,
      assignedTo: '',
      notes: 'Important for clarification'
    });
  }
  
  return actionItems;
};
