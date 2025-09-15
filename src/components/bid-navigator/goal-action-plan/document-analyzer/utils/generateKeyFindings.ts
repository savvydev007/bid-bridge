
import { TimelineItem, RequirementItem, EvaluationCriteriaItem, SubmissionFormatItem } from '../../types';

/**
 * Generate key findings based on analyzed document data
 */
export function generateKeyFindings(
  timeline: TimelineItem[],
  requirements: RequirementItem[],
  evaluationCriteria: EvaluationCriteriaItem[],
  submissionFormat: SubmissionFormatItem[]
): string[] {
  const findings: string[] = [];
  
  // Add timeline-based findings
  if (timeline && timeline.length > 0) {
    const submissionDeadline = timeline.find(t => 
      t.event.toLowerCase().includes('due') || 
      t.event.toLowerCase().includes('deadline') ||
      t.event.toLowerCase().includes('submission')
    );
    
    if (submissionDeadline) {
      findings.push(`Submission deadline: ${submissionDeadline.date} - ${submissionDeadline.event}`);
    }
    
    const preSubmissionEvents = timeline.filter(t => 
      t.event.toLowerCase().includes('conference') || 
      t.event.toLowerCase().includes('question') ||
      t.event.toLowerCase().includes('meeting')
    );
    
    if (preSubmissionEvents.length > 0) {
      findings.push(`There are ${preSubmissionEvents.length} pre-submission events that require attention`);
    }
    
    // Check for contract start date
    const contractStart = timeline.find(t => 
      t.event.toLowerCase().includes('start') || 
      t.event.toLowerCase().includes('commencement') ||
      t.event.toLowerCase().includes('begin')
    );
    
    if (contractStart) {
      findings.push(`Contract start date: ${contractStart.date}`);
    }
  }
  
  // Add requirements-based findings
  if (requirements && requirements.length > 0) {
    const technicalReqs = requirements.filter(r => 
      r.category?.toLowerCase().includes('technical') ||
      r.category?.toLowerCase().includes('technology')
    );
    
    if (technicalReqs.length > 0) {
      findings.push(`${technicalReqs.length} technical requirements identified that must be addressed`);
    }
    
    const teamReqs = requirements.filter(r => 
      r.category?.toLowerCase().includes('team') ||
      r.category?.toLowerCase().includes('personnel') ||
      r.category?.toLowerCase().includes('staff')
    );
    
    if (teamReqs.length > 0) {
      findings.push(`Team qualifications include ${teamReqs.length} specific personnel requirements`);
    }
    
    // Check for location-specific requirements
    const locationReqs = requirements.filter(r => 
      r.description?.toLowerCase().includes('location') ||
      r.description?.toLowerCase().includes('site') ||
      r.description?.toLowerCase().includes('facility')
    );
    
    if (locationReqs.length > 0) {
      findings.push(`Performance location requirements specified that may impact delivery approach`);
    }
  }
  
  // Add evaluation criteria findings
  if (evaluationCriteria && evaluationCriteria.length > 0) {
    // Convert potential string weights to numbers for comparison, defaulting to 0 if conversion fails
    const weights = evaluationCriteria.map(e => {
      const weightStr = String(e.weight || '0');
      return parseInt(weightStr.replace(/\D/g, '') || '0', 10);
    });
    
    const maxWeight = Math.max(...weights);
    const primaryCriteriaIndex = weights.indexOf(maxWeight);
    
    if (primaryCriteriaIndex !== -1) {
      const primaryCriteria = evaluationCriteria[primaryCriteriaIndex];
      const weightStr = String(primaryCriteria.weight || '0');
      
      findings.push(`Primary evaluation factor is "${primaryCriteria.criteria}" at ${weightStr} of total score`);
    }
    
    // Add finding about price/technical balance
    const priceEval = evaluationCriteria.find(e => 
      e.criteria.toLowerCase().includes('price') || 
      e.criteria.toLowerCase().includes('cost') ||
      e.criteria.toLowerCase().includes('financial')
    );
    
    if (priceEval) {
      const priceWeightStr = String(priceEval.weight || '0');
      const priceWeight = parseInt(priceWeightStr.replace(/\D/g, '') || '0', 10);
      
      if (priceWeight > 30) {
        findings.push(`Price is a significant factor (${priceWeightStr}) in evaluation criteria - competitive pricing strategy recommended`);
      }
    }
  }
  
  // Add submission format findings
  if (submissionFormat && submissionFormat.length > 0) {
    const formatDetails = submissionFormat.map(f => f.requirement).join(', ');
    if (formatDetails) {
      findings.push(`Submission format requirements: ${formatDetails}`);
    }
    
    // Check for electronic submission requirements
    const electronicSubmission = submissionFormat.some(f => 
      f.details?.toLowerCase().includes('electronic') || 
      f.details?.toLowerCase().includes('email') ||
      f.details?.toLowerCase().includes('online')
    );
    
    if (electronicSubmission) {
      findings.push('Electronic submission is required - ensure all documents are properly formatted for digital delivery');
    }
  }
  
  // If we couldn't generate enough findings, add some generic ones
  if (findings.length < 3) {
    findings.push(
      "Review all requirements closely to ensure complete compliance",
      "Identify any gaps in your team's capabilities compared to requirements",
      "Note all deadlines and build your response plan working backward from submission date"
    );
  }
  
  return findings;
}
