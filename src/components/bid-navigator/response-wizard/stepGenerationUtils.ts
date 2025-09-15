
import { WizardStep, DocumentData } from './types';

/**
 * Generates the wizard steps based on document data
 */
export const generateWizardSteps = (documentData: DocumentData): WizardStep[] => {
  // Generate more relevant steps based on document data
  const steps: WizardStep[] = [
    {
      id: 'basics',
      title: 'Basic Information',
      description: 'Let\'s start with some basic information about your response',
      questions: [
        {
          id: 'title',
          label: 'Response Title',
          placeholder: 'E.g., Response to [Client] RFP for [Project]',
          type: 'text'
        },
        {
          id: 'objective',
          label: 'Executive Summary',
          placeholder: 'Briefly describe your understanding of the client\'s needs and your approach',
          type: 'textarea'
        }
      ],
      completed: false,
      type: 'questions'
    },
    {
      id: 'requirements',
      title: 'Requirements Analysis',
      description: 'Identify key requirements and your approach to meeting them',
      questions: [
        {
          id: 'keyRequirements',
          label: 'Key Requirements',
          placeholder: 'List the most important requirements from the RFP',
          type: 'textarea'
        },
        {
          id: 'approachSummary',
          label: 'Approach Summary',
          placeholder: 'Describe your general approach to meeting the requirements',
          type: 'textarea'
        }
      ],
      completed: false,
      type: 'questions'
    },
    {
      id: 'qualifications',
      title: 'Qualifications & Experience',
      description: 'Highlight relevant experience and qualifications',
      questions: [
        {
          id: 'experience',
          label: 'Relevant Experience',
          placeholder: 'Describe your experience with similar projects',
          type: 'textarea'
        },
        {
          id: 'differentiators',
          label: 'Key Differentiators',
          placeholder: 'What makes your company uniquely qualified for this project?',
          type: 'textarea'
        }
      ],
      completed: false,
      type: 'questions'
    }
  ];

  // Generate any document-specific steps
  if (documentData.evaluationCriteria && documentData.evaluationCriteria.length > 0) {
    steps.push({
      id: 'evaluation-criteria',
      title: 'Evaluation Criteria Response',
      description: 'Address each evaluation criterion specifically',
      questions: [
        {
          id: 'criteriaResponse',
          label: 'Response to Evaluation Criteria',
          placeholder: 'Detail how you meet each of the evaluation criteria',
          type: 'textarea'
        }
      ],
      completed: false,
      type: 'questions'
    });
  }

  return steps;
};

/**
 * Marks a step as completed
 */
export const markStepAsCompleted = (steps: WizardStep[], stepIndex: number): WizardStep[] => {
  return steps.map((step, index) => {
    if (index === stepIndex) {
      return { ...step, completed: true };
    }
    return step;
  });
};
