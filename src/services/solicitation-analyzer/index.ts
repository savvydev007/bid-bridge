
import { SolicitationDetailsData, FieldDetail } from './types';

// Safely access a value that might be structured as { value: X } or just X
export const getSolicitationValue = (data: any, key: string, defaultValue: any = null) => {
  if (!data) return defaultValue;
  if (data[key]?.value !== undefined) return data[key].value;
  if (data[key] !== undefined) return data[key];
  return defaultValue;
};

// Create a default/empty solicitation details structure
export const createEmptySolicitationDetails = (): SolicitationDetailsData => {
  return {
    // New structure
    contactCommunication: {},
    preBidActivities: {},
    financialPricingInformation: {},
    timelineKeyDates: {},
    locationServiceArea: {},
    evaluationAwardCriteria: {},
    otherInformation: {},
    scopePerformanceDeliverables: {},
    proposalSubmissionInstructions: {},
    contractTermsAndLegalClauses: {},
    bondingAndRiskManagement: {},
    disputes: {},
    complianceAndReporting: {},
    referenceAndHistoricalContext: {},
    researchObjectivesAndTechnicalFocus: {},
    principalInvestigatorAndTeamRequirements: {},
    workPlanAndMilestones: {},
    commercializationPlanRequirements: {},
    sbirSpecificCertificationsAndClauses: {},
    agencySpecificFormsAndSystems: {},
    humanSubjectsAnimalUseCompliance: {},
    technicalAssistanceAndSupportPrograms: {},
    requiredAttachmentsAndSupplementalDocuments: {},
    priorAwardsAndSubmissionHistory: {},
    registrationAndSubmissionSystems: {},
    budgetConstraintsAndIndirectCostLimits: {},
    dualUseAndNationalSecurityRelevance: {},
    phaseIIICommercializationExpectations: {},
    resubmissionOrRevisionPolicies: {},
    reviewerScoringCriteriaBreakdown: {},
    reportingAndPostAwardObligations: {},
    
    // Legacy structure for backward compatibility
    basic: {
      title: { value: null },
      agency: { value: null },
      solicitationNumber: { value: null },
      solicitationType: { value: null },
      issuingDate: { value: null },
      contractType: { value: null },
      summary: { value: null },
      typeOfWork: { value: null },
      reasonForSolicitation: { value: null },
      reasonForRecompete: { value: null },
      agencyName: { value: null },
      documentType: { value: null },
      projectName: { value: null },
      solicitation: { value: null },
      issueDate: { value: null }
    },
    timeline: {
      submissionDeadline: { value: null },
      preBidMeetingDate: { value: null },
      vendorQuestionDeadline: { value: null },
      agencyResponseDate: { value: null },
      awardDecisionDate: { value: null },
      contractStartDate: { value: null },
      contractEndDate: { value: null },
      contractTimeline: { value: null },
      initialContractLength: { value: null },
      finalQuestionsDeadline: { value: null },
      agencyResponseDeadline: { value: null },
      evaluationTimeline: { value: null },
      estimatedAwardTimeline: { value: null },
      closingDate: { value: null },
      releaseDate: { value: null },
      questionDeadline: { value: null },
      questionResponseDate: { value: null },
      proposalDueDate: { value: null },
      contractStart: { value: null }
    },
    eligibility: {},
    contact: {},
    scope: {},
    submission: {}
  };
};

// Re-export the types
export type { SolicitationDetailsData, FieldDetail };
