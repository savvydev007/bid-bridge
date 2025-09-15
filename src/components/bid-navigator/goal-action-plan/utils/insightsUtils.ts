
import { AnalyzedRfpData } from '../types';

/**
 * Sets the insight data from the analyzed document
 */
export const setInsightData = (
  analyzedDocument: any,
  setInsightSummary: (value: string) => void,
  setKeyFindings: (value: string[]) => void,
  setNextSteps: (value: string[]) => void
) => {
  // Set insight summary
  if (analyzedDocument.insightSummary) {
    setInsightSummary(analyzedDocument.insightSummary);
  } else {
    // Generate a basic summary if not available
    const title = analyzedDocument.basicInfo?.title || 'this solicitation';
    const agency = analyzedDocument.basicInfo?.agency || 'the issuing agency';
    const deadline = analyzedDocument.basicInfo?.deadline || 'specified deadline';
    
    setInsightSummary(
      `${title} from ${agency} requires careful attention to the ${deadline} and all compliance requirements.`
    );
  }
  
  // Set key findings
  if (analyzedDocument.keyFindings && analyzedDocument.keyFindings.length > 0) {
    setKeyFindings(analyzedDocument.keyFindings);
  } else {
    setKeyFindings([
      'Review the complete RFP document to identify all requirements',
      'Pay attention to submission deadlines and formats',
      'Create a compliance matrix to ensure all requirements are addressed'
    ]);
  }
  
  // Set next steps
  if (analyzedDocument.nextSteps && analyzedDocument.nextSteps.length > 0) {
    setNextSteps(analyzedDocument.nextSteps);
  } else {
    setNextSteps([
      'Create a detailed response plan and timeline',
      'Assign team members to specific response sections',
      'Schedule regular status meetings to track progress',
      'Conduct final review before submission'
    ]);
  }
};
